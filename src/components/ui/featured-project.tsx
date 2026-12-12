import Link from "next/link";
import LinkRow from "@/components/ui/link-row";
import Status from "@/components/ui/status";
import { getCaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/portofolio";

type FeaturedProjectProps = {
  project: Project;
};

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  const caseStudy = getCaseStudy(project.id);
  // Tiga tautan pertama (demo, API docs, skema) sudah ada di hero, jadi di sini sisanya saja.
  const moreLinks = caseStudy?.links.slice(3) ?? [];

  return (
    <article className="mt-8 grid gap-10 rounded-lg border border-line bg-card p-6 md:p-11 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-center gap-4 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          {project.title}
          <Status live={Boolean(project.liveUrl)} />
        </h3>
        <p className="mt-3 max-w-xl text-muted">
          {caseStudy?.excerpt ?? project.description}
        </p>

        {project.problem && project.solution && (
          <dl className="mt-8 max-w-xl">
            <dt className="font-medium text-foreground">The problem</dt>
            <dd className="mt-1 text-muted">{project.problem}</dd>
            <dt className="mt-6 font-medium text-foreground">What I built</dt>
            <dd className="mt-1 text-muted">{project.solution}</dd>
          </dl>
        )}

        <p className="mt-6 font-mono text-sm leading-7 text-muted">
          {project.tech.join(", ")}
        </p>
      </div>

      <div className="min-w-0 self-end">
        <ul className="border-b border-line">
          {moreLinks.map((link) => (
            <LinkRow key={link.url} href={link.url} label={link.label} />
          ))}
        </ul>
        <Link
          href={`/portofolio/${project.id}`}
          className="mt-3 inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          Read the full case study
        </Link>
      </div>
    </article>
  );
}
