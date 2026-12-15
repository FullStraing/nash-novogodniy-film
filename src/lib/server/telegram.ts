import "server-only";

const API = "https://api.telegram.org";

function config() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  return token && chatId ? { token, chatId } : null;
}

export function telegramConfigured(): boolean {
  return config() !== null;
}

async function call(method: string, body: FormData | string): Promise<void> {
  const cfg = config();
  if (!cfg) return;
  const res = await fetch(`${API}/bot${cfg.token}/${method}`, {
    method: "POST",
    body,
    headers:
      typeof body === "string"
        ? { "Content-Type": "application/json" }
        : undefined,
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Telegram ${method} failed: ${res.status} ${detail.slice(0, 200)}`,
    );
  }
}

export async function sendMessage(html: string): Promise<void> {
  const cfg = config();
  if (!cfg) return;
  await call(
    "sendMessage",
    JSON.stringify({
      chat_id: cfg.chatId,
      text: html,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    }),
  );
}

/** Sends one photo via sendPhoto, or 2–10 photos as one album (sendMediaGroup needs ≥2 items). */
export async function sendPhotos(
  files: File[],
  caption: string,
): Promise<void> {
  const cfg = config();
  if (!cfg || files.length === 0) return;
  if (files.length === 1) {
    const single = new FormData();
    single.append("chat_id", cfg.chatId);
    single.append("caption", caption.slice(0, 1000));
    single.append("photo", files[0], "photo.jpg");
    await call("sendPhoto", single);
    return;
  }
  const form = new FormData();
  form.append("chat_id", cfg.chatId);
  const media = files.slice(0, 10).map((_, i) => ({
    type: "photo",
    media: `attach://p${i}`,
    ...(i === 0 ? { caption: caption.slice(0, 1000) } : {}),
  }));
  form.append("media", JSON.stringify(media));
  files
    .slice(0, 10)
    .forEach((file, i) => form.append(`p${i}`, file, `photo${i}.jpg`));
  await call("sendMediaGroup", form);
}
