import Status from "@/components/ui/status";
import TextLink from "@/components/ui/text-link";
import type { Project } from "@/data/portofolio";

type ProjectRowProps = {
  project: Project;
};

export default function ProjectRow({ project }: ProjectRowProps) {
  return (
    <li className="grid gap-5 border-t border-line py-7 md:grid-cols-[5fr_4fr_auto] md:gap-10">
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-center gap-4 font-display text-2xl font-bold tracking-tight text-foreground">
          {project.title}
          <Status live={Boolean(project.liveUrl)} />
        </h3>
        <p className="mt-2.5 max-w-lg text-[15px] text-muted">
          {project.description}
        </p>
      </div>

      <p className="min-w-0 font-mono text-sm leading-7 text-muted">
        {project.tech.join(", ")}
      </p>

      <div className="flex flex-col items-start">
        {project.liveUrl && <TextLink href={project.liveUrl}>Live demo</TextLink>}
        {project.githubUrl && <TextLink href={project.githubUrl}>Source</TextLink>}
        <TextLink href={`/portofolio/${project.id}`}>Case study</TextLink>
      </div>
    </li>
  );
}
