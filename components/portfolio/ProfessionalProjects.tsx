"use client";

import { ProjectsProps } from "@/types/portfolio";
import { SectionTitle } from "@/partials";
import ProjectCard from "@/partials/ProjectCard";

type ProfessionalProjectsProps = {
  projects: ProjectsProps[];
};

export default function ProfessionalProjects({
  projects,
}: ProfessionalProjectsProps) {
  return (
    <section>
      <div className="flex flex-col gap-5">
        <SectionTitle title="Professional Projects" />

        <div className="flex flex-wrap justify-evenly gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
