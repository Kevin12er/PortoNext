import LinkRow from "@/components/ui/link-row";
import Section from "@/components/ui/section";
import { getCaseStudy } from "@/data/case-studies";
import { getContact, profile } from "@/data/profile";

export default function Hero() {
  // Hanya yang bisa langsung dicek: demo, API docs, dan skema database.
  const checkLinks = getCaseStudy("learnbridge")?.links.slice(0, 3) ?? [];
  const email = getContact("email");

  return (
    <Section
      labelledBy="verify-title"
      className="grid gap-12 pb-12 pt-16 md:grid-cols-[7fr_5fr] md:items-end md:gap-20 md:pb-20 md:pt-28"
    >
      <div className="min-w-0">
        <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
          {profile.role} who learns by building.
        </h1>
        <p className="mt-7 max-w-xl text-lg text-muted">
          I build web apps from the endpoint to the interface: Next.js and
          TypeScript on the front, NestJS, Prisma and PostgreSQL behind it.
          Based in {getContact("location")}.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center rounded-md bg-foreground px-5 font-medium text-background hover:bg-white"
          >
            See the work
          </a>
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              {email}
            </a>
          )}
        </div>
      </div>

      <aside className="min-w-0 rounded-lg border border-line bg-card p-6">
        <h2
          id="verify-title"
          className="font-display text-2xl font-bold tracking-tight"
        >
          Check it yourself
        </h2>
        <p className="mt-2 text-[15px] text-muted">
          LearnBridge, my main project, is open to inspect: the running app,
          its API docs and its database schema.
        </p>
        <ul className="mt-5">
          {checkLinks.map((link) => (
            <LinkRow key={link.url} href={link.url} label={link.label} />
          ))}
        </ul>
      </aside>
    </Section>
  );
}
