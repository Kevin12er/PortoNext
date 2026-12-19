import ProjectItem from "@/components/ui/project-item";
import { projects } from "@/data/portofolio";

export default function Portofolio() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-6 border-t border-line py-16 sm:py-24"
    >
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h2
          id="projects-title"
          className="text-[length:clamp(1.9rem,4vw,2.8rem)] leading-[1.1] tracking-[-0.02em]"
        >
          Selected work
        </h2>
        <span className="font-mono text-[13.5px] text-muted">
          Tap a project to open
        </span>
      </div>

      <div>
        {projects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            index={index}
            defaultOpen={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
