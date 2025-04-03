"use client";

import { useExperienceContext } from "@/contexts/ExperienceContext";
import { SectionTitle } from "@/partials";
import ExperienceCard from "@/partials/ExperienceCard";

export default function IndustryExperience() {
  const { filteredIndustryExperience } = useExperienceContext();

  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Industry Experience" />

        <div className="flex flex-wrap gap-5">
          {filteredIndustryExperience.map((experience) => (
            <ExperienceCard key={experience.title} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
} 