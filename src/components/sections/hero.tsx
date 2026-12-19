import TextLink from "@/components/ui/text-link";
import { getContact, profile } from "@/data/profile";

export default function Hero() {
  const email = getContact("email");
  const city = getContact("location")?.split(",")[0];
  // "Junior Fullstack Engineer" -> "Junior fullstack engineer" supaya enak dibaca di tengah kalimat
  const role = profile.role.charAt(0) + profile.role.slice(1).toLowerCase();

  return (
    <section
      aria-label="Introduction"
      className="pb-16 pt-14 sm:pb-24 sm:pt-28"
    >
      <h1 className="rise max-w-[16em] text-[length:clamp(2.7rem,8.4vw,6.4rem)] font-normal leading-[1.02] tracking-[-0.028em]">
        I build web apps from the endpoint to the{" "}
        <em className="italic text-accent">interface.</em>
      </h1>

      <div className="mt-12 grid items-end gap-10 md:mt-[4.5rem] md:grid-cols-[1.5fr_1fr] md:gap-16">
        <p className="rise-late max-w-[34rem] text-muted">
          {role} in <span className="text-foreground">{city}</span>. Next.js
          and TypeScript on the front, NestJS, Prisma and PostgreSQL behind it.
          Right now I’m building LearnBridge as part of the RevoU Fullstack
          program.
        </p>
        <div className="rise-late grid font-mono text-[13.5px] text-muted">
          <span className="inline-flex min-h-11 items-center">
            Open to junior fullstack roles
          </span>
          {email && <TextLink href={`mailto:${email}`}>{email}</TextLink>}
          <TextLink href="/Kevin_ATS_CV.pdf">Resume (PDF)</TextLink>
        </div>
      </div>
    </section>
  );
}
