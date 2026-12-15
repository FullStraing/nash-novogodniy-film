import { motion } from "motion/react";
import { RECIPIENTS, type RecipientId } from "@/lib/catalog";
import { StepTitle } from "./ui";

export function StepWho({
  value,
  onPick,
}: {
  value: RecipientId | null;
  onPick: (id: RecipientId) => void;
}) {
  return (
    <div className="space-y-6">
      <StepTitle
        kicker="Шаг 1 из 3"
        title="Для кого фильм?"
        sub="Просто нажмите — остальное мы уже подготовили"
      />
      <div className="grid grid-cols-2 gap-3">
        {RECIPIENTS.map((r, i) => (
          <motion.button
            key={r.id}
            type="button"
            onClick={() => onPick(r.id)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.96 }}
            className={`flex flex-col items-center rounded-3xl p-5 text-center transition ${
              value === r.id
                ? "bg-brand/10 ring-2 ring-brand"
                : "card hover:bg-cream"
            } ${i === 0 ? "col-span-2" : ""}`}
          >
            <span className="text-4xl">{r.emoji}</span>
            <span className="mt-2 font-bold">{r.title}</span>
            <span className="text-xs text-muted">{r.hint}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
