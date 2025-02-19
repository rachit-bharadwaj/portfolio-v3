import { personalProjects } from "@/constants/portfolio";
import { SectionTitle } from "@/partials";
import ProjectCard from "@/partials/ProjectCard";

export default function PersonalProjects() {
  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Personal Projects" />

        <div className="flex flex-wrap justify-evenly gap-5">
          {personalProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
