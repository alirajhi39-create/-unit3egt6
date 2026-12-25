import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "الوحدة الثالثة: الدولة السعودية الثانية | الدراسات الاجتماعية — الصف السادس",
  description:
    "مراجعة تفاعلية للوحدة الثالثة «الدولة السعودية الثانية» من الدراسات الاجتماعية للصف السادس الابتدائي (ص 56–73) — رحلة من 12 شريحة تشمل تأسيس الدولة عام 1240هـ، العاصمة الجديدة الرياض، أبيات الإمام تركي، أئمة الدولة الأربعة، معركة الحلوة، أسر فيصل، عبدالرحمن، الجوانب الحضارية للدولتين، ونهاية الدولة الثانية، مع لوحة متابعة للمعلم وشهادة بطل تاريخ الدولة السعودية الثانية.",
};

export const viewport: Viewport = {
  themeColor: "#1e4a6b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-cairo text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
