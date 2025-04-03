"use client";

import {
  IndustryExperience,
  FreelancingExperience,
  ResponsibilityPositions,
  SearchExperience
} from "@/components/experience";
import { useExperienceContext } from "@/contexts/ExperienceContext";

export default function ExperiencePage() {
  const { 
    filteredIndustryExperience, 
    filteredFreelancingExperience, 
    filteredResponsibilityPositions 
  } = useExperienceContext();

  return (
    <div className="page">
      <SearchExperience />

      {filteredIndustryExperience.length > 0 && (
        <IndustryExperience />
      )}

      {filteredFreelancingExperience.length > 0 && (
        <FreelancingExperience />
      )}

      {filteredResponsibilityPositions.length > 0 && (
        <ResponsibilityPositions />
      )}
      
      {filteredIndustryExperience.length === 0 && 
       filteredFreelancingExperience.length === 0 && 
       filteredResponsibilityPositions.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-400">No experiences found matching your search.</p>
        </div>
      )}
    </div>
  );
} 