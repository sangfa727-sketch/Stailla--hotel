import type { Metadata } from "next";
import { Inter, Noto_Sans_Myanmar } from "next/font/google";
import type { ReactNode } from "react";
import AppShell from "@/components/AppShell";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  variable: "--font-noto-myanmar",
});

export const metadata: Metadata = {
  title: "Stailla Hotel",
  description: "Hotel management system — Slice 0 frontend shell",
};

const themeInit = `try{var t=localStorage.getItem("stailla-hotel-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";var l=localStorage.getItem("stailla-hotel-lang");if(l)document.documentElement.lang=l==="my"?"my":"en";}catch(e){document.documentElement.dataset.theme="dark";}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="my"
      data-theme="dark"
      className={`${inter.variable} ${notoMyanmar.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
