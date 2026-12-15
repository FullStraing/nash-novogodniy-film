import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderWizard } from "@/components/order/OrderWizard";
import { PriceBar } from "@/components/PriceTimer";

export const metadata: Metadata = {
  title: "Заказать новогодний фильм — бесплатная афиша за минуту",
};

export default function OrderPage() {
  return (
    <>
      <PriceBar />
      <Suspense fallback={<main className="min-h-dvh bg-paper" />}>
        <OrderWizard />
      </Suspense>
    </>
  );
}
