import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "출근길 내 모습으로 알아보는 'IT 부캐' 테스트",
  description:
    "협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무 페르소나는? 8개의 질문으로 알아보는 나만의 IT 부캐.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKr.variable} min-h-dvh bg-slate-50 font-sans text-slate-900 antialiased`}
      >
        <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-gradient-to-b from-indigo-50 via-white to-cyan-50 px-5 py-8">
          {children}
        </div>
      </body>
    </html>
  );
}
