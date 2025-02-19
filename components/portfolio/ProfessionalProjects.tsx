import { professionalProjects } from "@/constants/portfolio";
import { SectionTitle } from "@/partials";
import ProjectCard from "@/partials/ProjectCard";

export default function ProfessionalProjects() {
  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Professional Projects" />

        <div className="flex flex-wrap justify-evenly gap-5">
          {professionalProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
