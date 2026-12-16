import ProjectItem from "@/components/ui/project-item";
import Section from "@/components/ui/section";
import { projects } from "@/data/portofolio";

export default function Portofolio() {
  return (
    <Section id="projects" title="Projects, tap to open">
      <div className="border-b border-line">
        {projects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            defaultOpen={index === 0}
          />
        ))}
      </div>
    </Section>
  );
}
