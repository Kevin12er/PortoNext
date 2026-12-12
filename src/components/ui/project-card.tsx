import Link from "next/link";
import Status from "@/components/ui/status";
import type { Project } from "@/data/portofolio";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="mt-8 rounded-lg border border-line bg-card p-6 md:p-11">
      <div className="flex flex-col gap-6">
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-center gap-4 font-display text-3xl font-bold tracking-tight text-foreground">
            {project.title}
            <Status live={Boolean(project.liveUrl)} />
          </h3>
          <p className="mt-3 max-w-xl text-muted">
            {project.description}
          </p>
          <p className="mt-4 font-mono text-sm leading-7 text-muted">
            {project.tech.join(", ")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              className="inline-flex h-10 items-center rounded-md border border-line px-4 text-sm font-medium hover:bg-card-soft"
            >
              Live demo
            </Link>
          )}
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              className="inline-flex h-10 items-center rounded-md border border-line px-4 text-sm font-medium hover:bg-card-soft"
            >
              Source
            </Link>
          )}
          <Link
            href={`/portofolio/${project.id}`}
            className="inline-flex h-10 items-center rounded-md border border-line px-4 text-sm font-medium hover:bg-card-soft"
          >
            Case study
          </Link>
        </div>
      </div>
    </article>
  );
}
