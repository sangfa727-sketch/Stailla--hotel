import type { Metadata } from "next";
import type { ReactNode } from "react";
import AppShell from "@/components/AppShell";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stailla Hotel",
  description: "Hotel management system — complete frontend, database pending",
};

const themeInit = `try{var t=localStorage.getItem("stailla-hotel-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";var l=localStorage.getItem("stailla-hotel-lang");if(l)document.documentElement.lang=l==="my"?"my":"en";}catch(e){document.documentElement.dataset.theme="dark";}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="my" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Myanmar:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
