import { Montserrat, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoSans = Noto_Sans_KR({
  variable: "--font-notosans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata = {
  title: "Hyphenthon 2026 | 성공하는 스타트업의 CTO 되기",
  description: "개인 상금 기반 24시간 MVP 제작·시장검증 프로그램 하이픈톤",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className="dark">
      <body
        className={`${notoSans.variable} ${montserrat.variable} bg-background text-foreground antialiased selection:bg-[#0055FF]/30 selection:text-white md:cursor-none`}
      >
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
