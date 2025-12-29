import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "無料相談60分 | NextOne Lab - AIを使ってWeb集客と業務を同時にラクにする",
  description:
    "Webサイト/LP/問い合わせ自動化まで。「何からやるべきか」を一緒に整理します。個人事業主・1人社長向けの無料相談を実施中。",
  openGraph: {
    title: "無料相談60分 | NextOne Lab",
    description:
      "AIを使って、Web集客と業務を同時にラクにする。Webサイト/LP/問い合わせ自動化まで、「何からやるべきか」を一緒に整理します。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body
        className={`${notoSansJP.variable} font-sans antialiased bg-white text-gray-800`}
      >
        {children}
      </body>
    </html>
  );
}
