import "./globals.css";

export const metadata = {
  title: "Portfolio | الذكاء الاصطناعي والتحول الرقمي",
  description: "Portfolio عربي احترافي يعرض الأعمال، الأبحاث، التدريب، والتكريمات."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-sans">{children}</body>
    </html>
  );
}
