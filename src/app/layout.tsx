import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evently - מרכז תמיכה",
  description: "מרכז תמיכה מקצועי עבור אפליקציית Evently - מערכת ניהול אירועים מתקדמת",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
