import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-6 text-[15px] text-muted">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-10">
        {profile.name}, 2026
      </div>
    </footer>
  );
}
