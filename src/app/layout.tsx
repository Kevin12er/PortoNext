import type { Metadata, Viewport } from "next";
import "./polyfills";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Kevin Langga | Junior Fullstack Engineer",
  description:
    "Portfolio of Kevin Langga, a junior fullstack engineer building web apps with Next.js, NestJS, Prisma and PostgreSQL.",
  openGraph: {
    title: "Kevin Langga | Junior Fullstack Engineer",
    description: "Portfolio of Kevin Langga as a junior fullstack engineer",
    images: [""],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfb" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>
        <div
          id="top"
          className="mx-auto w-full max-w-5xl px-5 pb-12 pt-6 sm:px-8 sm:pt-12"
        >
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
