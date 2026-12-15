import { STORIES } from "@/lib/catalog";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";
import { fail, ok } from "@/lib/server/respond";
import { geminiConfigured, generatePoster } from "@/lib/server/gemini";
import { readPhotos } from "@/lib/server/uploads";

export const maxDuration = 60;

const allow = createRateLimiter({ limit: 3, windowMs: 10 * 60_000 });

/** Per-instance daily ceiling on paid generations. Also set a budget alert/quota on the Gemini key. */
const DAILY_CAP = Number(process.env.POSTER_DAILY_CAP) || 300;
let day = "";
let usedToday = 0;

function takeDailySlot(): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    usedToday = 0;
  }
  if (usedToday >= DAILY_CAP) return false;
  usedToday += 1;
  return true;
}

export async function POST(request: Request) {
  // Every "no poster" outcome returns image: null — the client then shows the photo-based poster.
  if (!geminiConfigured() || !allow(clientIp(request)))
    return ok({ image: null });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Не удалось прочитать фото");
  }

  const story = String(form.get("story") ?? "");
  if (!STORIES.some((s) => s.id === story)) return fail("Неизвестный сюжет");

  let photos: File[];
  try {
    photos = await readPhotos(form, "photos", 4);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Ошибка с фото");
  }
  if (photos.length === 0) return fail("Добавьте фото");
  if (!takeDailySlot()) return ok({ image: null });

  try {
    return ok({ image: await generatePoster(photos, story) });
  } catch (error) {
    console.error("Poster generation failed:", error);
    return ok({ image: null });
  }
}
