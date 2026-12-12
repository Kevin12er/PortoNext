import Link from "next/link";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#resume", label: "Resume" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background">
      <div className="mx-auto flex min-h-[4.5rem] w-full max-w-[1120px] flex-wrap items-center gap-x-6 px-5 py-2 sm:px-10">
        <Link href="/" className="mr-auto font-display text-xl font-bold">
          {profile.name}
        </Link>

        <nav aria-label="Main" className="flex gap-6 overflow-x-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center whitespace-nowrap text-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/Kevin_ATS_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center whitespace-nowrap text-muted hover:text-foreground"
          >
            CV (PDF)
          </a>
        </nav>
      </div>
    </header>
  );
}
