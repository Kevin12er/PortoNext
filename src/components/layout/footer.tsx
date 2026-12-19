import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-[13.5px] text-muted">
      <span className="inline-flex min-h-11 items-center">
        {profile.name}, 2026
      </span>
      <a
        href="#top"
        className="inline-flex min-h-11 items-center underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
      >
        Back to top
      </a>
    </footer>
  );
}
