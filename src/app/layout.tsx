import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "物理初手瞬殺ドリル | ゆっくり塾",
  description:
    "力学・熱力学・波動・電磁気・原子の「最初の一手（立式方針）」をスマホで瞬時に見抜く高校物理ドリル（全100定石・SVG補助図付き）。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink font-sans antialiased overflow-x-hidden">
        <div className="max-w-[480px] mx-auto min-h-dvh flex flex-col px-4 pb-8">
          {children}
        </div>
      </body>
    </html>
  );
}
