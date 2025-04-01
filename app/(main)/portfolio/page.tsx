"use client";

import {
  PersonalProjects,
  ProfessionalProjects,
  SearchProjects,
} from "@/components/portfolio";
import { useProjectContext } from "@/contexts/ProjectContext";

export default function PortfolioPage() {
  const { filteredPersonalProjects, filteredProfessionalProjects } =
    useProjectContext();

  return (
    <div className="page">
      <SearchProjects />

      <ProfessionalProjects projects={filteredProfessionalProjects} />

      <PersonalProjects projects={filteredPersonalProjects} />
    </div>
  );
}
