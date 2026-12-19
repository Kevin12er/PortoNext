import type { Metadata, Viewport } from "next";
import "./polyfills";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Kevin Langga | Junior Fullstack Engineer",
  description:
    "Portfolio of Kevin Langga, a junior fullstack engineer building web apps with Next.js, NestJS, Prisma and PostgreSQL.",
  openGraph: {
    title: "Kevin Langga | Junior Fullstack Engineer",
    description: "Portfolio of Kevin Langga as a junior fullstack engineer",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#16110d" },
  ],
};

// Applies the saved theme before first paint so the page does not flash.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Root layout: the fonts apply to every page. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=DM+Mono:wght@400&display=swap"
        />
      </head>
      <body>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <div
          id="top"
          className="mx-auto w-full max-w-[1120px] px-5 pb-12 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-8"
        >
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
