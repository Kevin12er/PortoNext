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
  themeColor: "#1b1511",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
