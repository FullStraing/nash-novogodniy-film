import type { Metadata, Viewport } from "next";
import { Lobster, Onest } from "next/font/google";
import { MetaPixel } from "@/components/MetaPixel";
import "./globals.css";

const logo = Lobster({
  variable: "--font-logo",
  subsets: ["latin", "cyrillic"],
  weight: "400",
});
const body = Onest({ variable: "--font-body", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Наш новогодний фильм — мультфильм, где герои ваша семья",
  description:
    "Персональный новогодний мультфильм по вашим фото. Аяз Ата, зимний Бишкек и ваша семья в главных ролях. Готов за 24 часа.",
  openGraph: {
    title: "Мультфильм, где главные герои — ваша семья",
    description:
      "Загрузите фото — получите бесплатную афишу за минуту. Фильм готов за 24 часа.",
    locale: "ru_KG",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#b4232c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${logo.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
