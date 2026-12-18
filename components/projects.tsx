import { ProjectCard } from "@/components/project-card";
import { SectionShell } from "@/components/section-shell";
import { projects } from "@/lib/constants";

export function Projects() {
  return (
    <SectionShell
      id="projects"
      eyebrow="Selected Work"
      title="Delivered client projects with real screenshots."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </SectionShell>
  );
}
