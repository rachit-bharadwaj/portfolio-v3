"use client";

import { ProjectsProps } from "@/types/portfolio";
import { SectionTitle } from "@/partials";
import ProjectCard from "@/partials/ProjectCard";

type PersonalProjectsProps = {
  projects: ProjectsProps[];
};

export default function PersonalProjects({ projects }: PersonalProjectsProps) {
  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Personal Projects" />

        <div className="flex flex-wrap justify-evenly gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
