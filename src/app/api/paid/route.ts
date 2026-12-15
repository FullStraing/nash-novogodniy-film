import { kgPhoneSchema, paidInputSchema } from "@/lib/order";
import { paidMessage } from "@/lib/messages";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";
import { fail, ok } from "@/lib/server/respond";
import { sendMessage, sendPhotos } from "@/lib/server/telegram";
import { orderSecret, verifyPayment } from "@/lib/server/token";
import { readPhotos } from "@/lib/server/uploads";

const allow = createRateLimiter({ limit: 10, windowMs: 10 * 60_000 });

export async function POST(request: Request) {
  if (!allow(clientIp(request)))
    return fail("Слишком много запросов. Попробуйте чуть позже.", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Не удалось прочитать данные");
  }

  const parsed = paidInputSchema.safeParse({
    code: String(form.get("code") ?? ""),
    amount: Number(form.get("amount")),
  });
  const phone = kgPhoneSchema.safeParse(String(form.get("whatsapp") ?? ""));
  if (!parsed.success || !phone.success)
    return fail("Некорректные данные оплаты");

  const payment = { ...parsed.data, phone: phone.data };
  if (
    !verifyPayment(
      payment,
      String(form.get("token") ?? ""),
      Date.now(),
      orderSecret(),
    )
  ) {
    return fail(
      "Заказ не найден или устарел. Оформите его заново или напишите нам в WhatsApp.",
      403,
    );
  }

  let receipt: File[];
  try {
    receipt = await readPhotos(form, "receipt", 1);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Ошибка с чеком");
  }

  try {
    await sendMessage(paidMessage({ ...parsed.data, whatsapp: phone.data }));
  } catch (error) {
    console.error("Paid notification failed:", error);
    return fail(
      "Не удалось отправить подтверждение. Напишите нам в WhatsApp.",
      502,
    );
  }
  // The key message is out; a failed receipt upload must not make the customer retry.
  await sendPhotos(receipt, `Чек к заказу ${parsed.data.code}`).catch((error) =>
    console.error("Receipt upload failed:", error),
  );

  return ok({ code: parsed.data.code });
}
