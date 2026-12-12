import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

export default function Section({
  id,
  labelledBy,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`mx-auto w-full max-w-[1120px] scroll-mt-20 px-5 sm:px-10 ${className}`}
    >
      {children}
    </section>
  );
}
