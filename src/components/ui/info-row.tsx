import type { ReactNode } from "react";

type InfoRowProps = {
  label: string;
  children: ReactNode;
};

// Satu baris: label kecil (font mono) di kiri, isi di kanan. Dipakai di Resume, Stack, dan case study.
export default function InfoRow({ label, children }: InfoRowProps) {
  return (
    <div className="grid gap-x-6 gap-y-0.5 border-t border-line py-4 sm:grid-cols-[7.5rem_1fr]">
      <dt className="pt-0.5 font-mono text-[13px] text-muted">{label}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}
