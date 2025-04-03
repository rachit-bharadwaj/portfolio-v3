"use client";

import { useExperienceContext } from "@/contexts/ExperienceContext";
import { SectionTitle } from "@/partials";
import ExperienceCard from "@/partials/ExperienceCard";

export default function ResponsibilityPositions() {
  const { filteredResponsibilityPositions } = useExperienceContext();

  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Positions of Responsibility" />

        <div className="flex flex-wrap gap-5">
          {filteredResponsibilityPositions.map((experience) => (
            <ExperienceCard key={`${experience.title}-${experience.company}`} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
} 