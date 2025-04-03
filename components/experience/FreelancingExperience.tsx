"use client";

import { useExperienceContext } from "@/contexts/ExperienceContext";
import { SectionTitle } from "@/partials";
import ExperienceCard from "@/partials/ExperienceCard";

export default function FreelancingExperience() {
  const { filteredFreelancingExperience } = useExperienceContext();

  return (
    <section className="my-5">
      <div className="flex flex-col gap-5">
        <SectionTitle title="Freelancing Experience" />

        <div className="flex flex-wrap gap-5">
          {filteredFreelancingExperience.map((experience) => (
            <ExperienceCard
              key={`${experience.description}-${experience.duration}`}
              {...experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
