import Link from "next/link";
import { motion } from "motion/react";

const SUPPORT = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP ?? "";

export function StepDone({ code }: { code: string }) {
  return (
    <div className="space-y-6 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="text-7xl"
      >
        🎉
      </motion.div>
      <h1 className="text-3xl font-extrabold">Спасибо! Заказ {code} принят</h1>
      <p className="text-muted">
        Проверяем оплату и в течение 15 минут напишем вам в WhatsApp. Затем
        пришлём сценарий, а готовый мультфильм — в течение 24 часов.
      </p>
      <div className="card rounded-3xl p-5 text-left text-sm text-muted">
        <p className="font-bold">Что дальше:</p>
        <p className="mt-2">1. ✅ Подтверждение оплаты — до 15 минут</p>
        <p>2. 📝 Сценарий на утверждение — пара часов</p>
        <p>3. 🎬 Готовый фильм — до 24 часов после утверждения</p>
      </div>
      {SUPPORT && (
        <a
          href={`https://wa.me/${SUPPORT.replace(/\D/g, "")}?text=${encodeURIComponent(`Здравствуйте! Мой заказ ${code}`)}`}
          className="block rounded-2xl bg-[#25D366] px-6 py-4 font-extrabold text-night"
        >
          Написать нам в WhatsApp
        </a>
      )}
      <Link href="/" className="block text-sm text-muted underline">
        На главную
      </Link>
    </div>
  );
}
