import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
};

const styles =
  "inline-flex min-h-11 items-center underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export default function TextLink({ href, children }: TextLinkProps) {
  const isWeb = href.startsWith("http");
  // File statis (PDF) dan tautan mailto/tel dibuka sebagai <a> biasa, bukan navigasi Next.
  const isPlain =
    isWeb ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.endsWith(".pdf");

  if (isPlain) {
    return (
      <a
        href={isWeb ? href.replace(/\.git$/, "") : href}
        className={styles}
        {...((isWeb || href.endsWith(".pdf")) && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}
