import { Faq, FinalCta, StickyCta } from "@/components/landing/Faq";
import { Films } from "@/components/landing/Films";
import { FromPhoto } from "@/components/landing/FromPhoto";
import { Gallery } from "@/components/landing/Gallery";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";
import { ForWhom, HowItWorks } from "@/components/landing/Sections";
import { PriceBar } from "@/components/PriceTimer";

export default function Home() {
  return (
    <>
      <PriceBar />
      <main className="bg-paper">
        <Hero />
        <Gallery />
        <Films />
        <HowItWorks />
        <FromPhoto />
        <ForWhom />
        <Pricing />
        <Faq />
        <FinalCta />
        <footer className="px-5 pb-24 pt-8 text-center text-xs text-muted md:pb-8">
          © 2026 Наш новогодний фильм · Бишкек · Фото удаляются через 30 дней
          после доставки
        </footer>
        <StickyCta />
      </main>
    </>
  );
}
