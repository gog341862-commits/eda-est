import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Еда Есть — кафе и доставка",
  description: "Меню, доставка и самовывоз в Фурманове.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}