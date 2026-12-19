import type { ReactNode } from "react";

type InfoRowProps = {
  label: string;
  children: ReactNode;
};

// Satu baris: label kecil (font mono) di kiri, isi di kanan. Dipakai di Resume, Stack, dan case study.
export default function InfoRow({ label, children }: InfoRowProps) {
  return (
    <div className="grid gap-x-8 gap-y-0.5 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[8.5rem_1fr]">
      <dt className="pt-0.5 font-mono text-[13.5px] text-muted">{label}</dt>
      <dd className="m-0">{children}</dd>
    </div>
  );
}
