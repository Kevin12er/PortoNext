import Link from "next/link";
import ThemeToggle from "@/components/ui/theme-toggle";
import { profile } from "@/data/profile";

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#resume", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="flex flex-wrap items-baseline gap-x-8 gap-y-1">
      <Link href="/" className="mr-auto text-[1.15rem] font-medium">
        {profile.name}
      </Link>

      <nav aria-label="Main" className="flex flex-wrap gap-x-7">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 items-center text-[1rem] text-muted transition-colors hover:text-foreground"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <ThemeToggle />
    </header>
  );
}
