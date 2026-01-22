import "./globals.css";

export const metadata = {
  title: "CampusSwap",
  description: "Ultra-modern student marketplace inside Telegram"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-app text-white">{children}</body>
    </html>
  );
}
