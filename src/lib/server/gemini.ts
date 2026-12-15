import "server-only";
import { STORIES } from "../catalog";

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODEL = "gemini-2.5-flash-image";

export function geminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

export function posterPrompt(storyId: string, peopleCount: number): string {
  const story = STORIES.find((s) => s.id === storyId)?.text ?? STORIES[0].text;
  return [
    "Create a vertical 2:3 animated movie poster in a warm, high-quality 3D cartoon family-film style.",
    `The main characters are the ${peopleCount > 1 ? "people" : "person"} from the attached photos, turned into cartoon characters that are clearly recognisable: keep face shape, hair, skin tone, age and glasses if any.`,
    `Scene: ${story}. Setting: a snowy New Year night in Bishkek, Kyrgyzstan, with the Ala-Too mountains, warm city lights, a giant decorated fir tree and fireworks.`,
    "Include Ayaz Ata (the Kyrgyz Grandfather Frost) in a long white-and-blue embroidered coat and a tall white felt kalpak hat, smiling kindly behind the family.",
    "Cinematic lighting, magical snow sparkles, joyful emotions.",
    "Absolutely no text, letters, logos or watermarks anywhere in the image; leave calm space at the top and bottom for a title.",
  ].join(" ");
}

interface GeminiPart {
  inlineData?: { mimeType: string; data: string };
  inline_data?: { mime_type: string; data: string };
}

/** Returns a data URL with the generated poster, or throws. */
export async function generatePoster(
  photos: File[],
  storyId: string,
): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not configured");
  const model = process.env.GEMINI_IMAGE_MODEL || DEFAULT_MODEL;

  const images = await Promise.all(
    photos.map(async (f) => ({
      inline_data: {
        mime_type: f.type,
        data: Buffer.from(await f.arrayBuffer()).toString("base64"),
      },
    })),
  );

  const res = await fetch(`${ENDPOINT}/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [
        { parts: [{ text: posterPrompt(storyId, photos.length) }, ...images] },
      ],
      generationConfig: {
        responseModalities: ["IMAGE"],
        imageConfig: { aspectRatio: "2:3" },
      },
    }),
    signal: AbortSignal.timeout(45_000), // stays under the route maxDuration of 60s
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Gemini ${res.status}: ${detail.slice(0, 300)}`);
  }
  const json = (await res.json()) as {
    candidates?: { content?: { parts?: GeminiPart[] } }[];
  };
  const parts = json.candidates?.[0]?.content?.parts ?? [];
  for (const p of parts) {
    const mime = p.inlineData?.mimeType ?? p.inline_data?.mime_type;
    const data = p.inlineData?.data ?? p.inline_data?.data;
    if (mime && data) return `data:${mime};base64,${data}`;
  }
  throw new Error("Gemini returned no image");
}
