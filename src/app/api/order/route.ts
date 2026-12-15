import { buildOrder, orderInputSchema } from "@/lib/order";
import { orderMessage } from "@/lib/messages";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";
import { fail, ok } from "@/lib/server/respond";
import { sendMessage, sendPhotos } from "@/lib/server/telegram";
import { orderSecret, signPayment } from "@/lib/server/token";
import { readPhotos } from "@/lib/server/uploads";

const allow = createRateLimiter({ limit: 6, windowMs: 10 * 60_000 });

async function sendPhotosWithRetry(
  photos: File[],
  caption: string,
): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await sendPhotos(photos, caption);
      return true;
    } catch (error) {
      console.error(`Order photos failed (attempt ${attempt + 1}):`, error);
    }
  }
  return false;
}

export async function POST(request: Request) {
  if (!allow(clientIp(request)))
    return fail("Слишком много заказов подряд. Попробуйте чуть позже.", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Не удалось прочитать заказ. Возможно, фото слишком большие.");
  }

  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("data") ?? "{}"));
  } catch {
    return fail("Некорректные данные заказа");
  }
  const parsed = orderInputSchema.safeParse(raw);
  if (!parsed.success)
    return fail(parsed.error.issues[0]?.message ?? "Проверьте данные заказа");

  let photos: File[];
  try {
    photos = await readPhotos(form);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Ошибка с фото");
  }
  if (photos.length === 0) return fail("Добавьте хотя бы одно фото");

  const order = buildOrder(parsed.data);

  // The order lives only in Telegram, so never show the QR unless the owner actually got it.
  try {
    await sendMessage(orderMessage(order));
  } catch (error) {
    console.error("Order message failed:", error);
    return fail(
      "Не получилось оформить заказ. Попробуйте ещё раз через минуту.",
      502,
    );
  }
  if (!(await sendPhotosWithRetry(photos, `Фото к заказу ${order.code}`))) {
    await sendMessage(
      `⚠️ Фото к заказу ${order.code} не дошли — запроси их у клиента в WhatsApp`,
    ).catch((error) => console.error("Photo warning failed:", error));
  }

  const issuedAt = Date.now();
  return ok({
    code: order.code,
    amount: order.amount,
    basePrice: order.basePrice,
    token: signPayment(
      { code: order.code, amount: order.amount, phone: order.whatsapp },
      issuedAt,
      orderSecret(),
    ),
  });
}
