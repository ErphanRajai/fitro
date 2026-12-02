import type { Metadata } from "next";
import { fitroStillMark } from "./brand";
import "./globals.css";

export const metadata: Metadata = {
  title: "فیت‌رو | باشگاه مناسب خودت رو پیدا کن",
  description: "با فیت‌رو باشگاه‌ها را بر اساس شهر، رشتهٔ ورزشی و امکانات پیدا کن و دربارهٔ بسته‌های امتیاز بیشتر بدان.",
  icons: { icon: ["/images/fitro-mark.svg", { url: fitroStillMark, type: "image/webp" }] },
  ...(process.env.FITRO_STATIC_PREVIEW === "1" ? { robots: { index: false, follow: false } } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preload" href="/fonts/estedad-arabic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}

