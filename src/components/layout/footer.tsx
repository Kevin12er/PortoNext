import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mt-16 flex justify-between gap-4 text-[15px] text-muted">
      <span>{profile.name}, 2026</span>
      <a
        href="#top"
        className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        Back to top
      </a>
    </footer>
  );
}
