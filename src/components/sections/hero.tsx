import TextLink from "@/components/ui/text-link";
import { getContact, profile } from "@/data/profile";

export default function Hero() {
  const email = getContact("email");
  const city = getContact("location")?.split(",")[0];
  // "Junior Fullstack Engineer" -> "Junior fullstack engineer" supaya enak dibaca di tengah kalimat
  const role = profile.role.charAt(0) + profile.role.slice(1).toLowerCase();

  return (
    <section aria-label="Introduction">
      <h1 className="mt-14 text-[length:clamp(2.25rem,7vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] sm:mt-24">
        I build web apps from the endpoint to the{" "}
        <em className="italic">interface.</em>
      </h1>
      <p className="mt-6 text-muted">
        {role} in {city}. Next.js and TypeScript on the front, NestJS, Prisma
        and PostgreSQL behind it. Right now I’m building LearnBridge as part of
        the RevoU Fullstack program.
      </p>
      <p className="mt-6 flex flex-wrap gap-x-7">
        {email && <TextLink href={`mailto:${email}`}>{email}</TextLink>}
        <TextLink href="/Kevin_ATS_CV.pdf">Resume (PDF)</TextLink>
      </p>
    </section>
  );
}
