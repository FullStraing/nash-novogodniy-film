// Minimal Gemini REST client for the demo generator (images via generateContent, video via Interactions API).

const API = "https://generativelanguage.googleapis.com";

function key() {
  const k = process.env.GEMINI_API_KEY;
  if (!k) throw new Error("GEMINI_API_KEY is missing — add it to .env.local");
  return k;
}

async function call(url, init = {}, timeoutMs = 120_000) {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": key(),
      ...(init.headers ?? {}),
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `${init.method ?? "GET"} ${url} → ${res.status}: ${detail.slice(0, 500)}`,
    );
  }
  return res;
}

/** Returns image bytes (Buffer) for a prompt, optionally guided by a reference image. */
export async function generateImage({ prompt, aspectRatio, reference }) {
  const model = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
  const parts = [{ text: prompt }];
  if (reference)
    parts.push({
      inline_data: {
        mime_type: reference.mime,
        data: reference.bytes.toString("base64"),
      },
    });
  const res = await call(`${API}/v1beta/models/${model}:generateContent`, {
    method: "POST",
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        responseModalities: ["IMAGE"],
        imageConfig: { aspectRatio },
      },
    }),
  });
  const json = await res.json();
  for (const p of json.candidates?.[0]?.content?.parts ?? []) {
    const data = p.inlineData?.data ?? p.inline_data?.data;
    if (data) return Buffer.from(data, "base64");
  }
  throw new Error(
    `No image in response: ${JSON.stringify(json).slice(0, 300)}`,
  );
}

/** Depth-first search for the first {type:"video"} item with data or uri anywhere in the response. */
function findVideo(node) {
  if (!node || typeof node !== "object") return null;
  if (node.type === "video" && (node.data || node.uri)) return node;
  for (const v of Object.values(node)) {
    const hit = findVideo(v);
    if (hit) return hit;
  }
  return null;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function downloadFile(uri) {
  // Wait until the Files API marks the file ACTIVE, then fetch its bytes.
  const meta = uri.split(":download")[0].split("?")[0];
  for (let i = 0; i < 60; i++) {
    const info = await (await call(meta)).json().catch(() => ({}));
    if (!info.state || info.state === "ACTIVE") break;
    if (info.state === "FAILED") throw new Error(`Video file failed: ${meta}`);
    await sleep(5000);
  }
  const candidates = uri.includes(":download")
    ? [uri]
    : [
        `${meta.replace(`${API}/v1beta/`, `${API}/download/v1beta/`)}:download?alt=media`,
        `${meta}?alt=media`,
      ];
  let lastError;
  for (const url of candidates) {
    try {
      return Buffer.from(await (await call(url, {}, 300_000)).arrayBuffer());
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

/** Generates a vertical clip with native audio from a start image + prompt. Returns MP4 bytes. */
export async function generateVideo({ image, prompt, duration = "10s" }) {
  const model = process.env.GEMINI_VIDEO_MODEL || "gemini-omni-1.2-flash";
  const res = await call(
    `${API}/v1beta/interactions`,
    {
      method: "POST",
      body: JSON.stringify({
        model,
        background: true,
        input: [
          {
            type: "image",
            data: image.toString("base64"),
            mime_type: "image/jpeg",
          },
          { type: "text", text: prompt },
        ],
        response_format: {
          type: "video",
          duration,
          aspect_ratio: "9:16",
          resolution: "720p",
          delivery: "uri",
        },
      }),
    },
    300_000,
  );
  let json = await res.json();

  // Background interactions are polled until they finish.
  for (let i = 0; !findVideo(json) && i < 120; i++) {
    if (/fail|cancel/i.test(json.status ?? ""))
      throw new Error(`Video failed: ${JSON.stringify(json).slice(0, 500)}`);
    if (!json.id) break;
    await sleep(10_000);
    json = await (await call(`${API}/v1beta/interactions/${json.id}`)).json();
  }
  const video = findVideo(json);
  if (!video)
    throw new Error(
      `No video in response: ${JSON.stringify(json).slice(0, 500)}`,
    );
  return video.data
    ? Buffer.from(video.data, "base64")
    : downloadFile(video.uri);
}
