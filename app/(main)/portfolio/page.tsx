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

      {filteredPersonalProjects.length > 0 && (
        <PersonalProjects projects={filteredPersonalProjects} />
      )}

      {filteredProfessionalProjects.length > 0 && (
        <ProfessionalProjects projects={filteredProfessionalProjects} />
      )}

      {filteredPersonalProjects.length === 0 &&
        filteredProfessionalProjects.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-400">
              No projects found matching your search.
            </p>
          </div>
        )}
    </div>
  );
}
