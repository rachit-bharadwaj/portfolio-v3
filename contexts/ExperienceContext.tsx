"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { ExperienceProps } from "@/types/experience";
import { 
  industryExperience, 
  freelancingExperience, 
  responsibilityPositions 
} from "@/constants/experience";

type ExperienceContextType = {
  filteredIndustryExperience: ExperienceProps[];
  filteredFreelancingExperience: ExperienceProps[];
  filteredResponsibilityPositions: ExperienceProps[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

const ExperienceContext = createContext<ExperienceContextType | undefined>(undefined);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredIndustryExperience, setFilteredIndustryExperience] = useState(industryExperience);
  const [filteredFreelancingExperience, setFilteredFreelancingExperience] = useState(freelancingExperience);
  const [filteredResponsibilityPositions, setFilteredResponsibilityPositions] = useState(responsibilityPositions);

  // Update filtered experiences when search query changes
  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setFilteredIndustryExperience(industryExperience);
      setFilteredFreelancingExperience(freelancingExperience);
      setFilteredResponsibilityPositions(responsibilityPositions);
      return;
    }

    const lowercaseQuery = query.toLowerCase().trim();
    
    // Filter industry experience
    const filteredIndustry = industryExperience.filter((experience) => {
      // Check if experience title, company, or description matches
      const titleMatch = experience.title.toLowerCase().includes(lowercaseQuery);
      const companyMatch = experience.company.toLowerCase().includes(lowercaseQuery);
      const descriptionMatch = experience.description.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(experience.technologies) && experience.technologies.length > 0;
      
      // Check for technology matches
      let techMatch = false;
      if (hasTechnologies) {
        techMatch = experience.technologies?.some((tech) => {
          if (!tech || typeof tech.name !== 'string') {
            return false;
          }
          
          const techName = tech.name.toLowerCase();
          
          // Direct match with the technology name
          if (techName.includes(lowercaseQuery)) {
            return true;
          }
          
          // Special case for common technology terms
          if (lowercaseQuery === "next" && techName.includes("next.js")) {
            return true;
          }
          
          if (lowercaseQuery === "react" && 
             (techName.includes("react.js") || techName.includes("react native"))) {
            return true;
          }
          
          return false;
        }) ?? false;
      }
      
      // Return true if any of the conditions match
      return titleMatch || companyMatch || descriptionMatch || techMatch;
    });
    
    setFilteredIndustryExperience(filteredIndustry);
    
    // Filter freelancing experience
    const filteredFreelancing = freelancingExperience.filter((experience) => {
      // Check if experience title, company, or description matches
      const titleMatch = experience.title.toLowerCase().includes(lowercaseQuery);
      const companyMatch = experience.company.toLowerCase().includes(lowercaseQuery);
      const descriptionMatch = experience.description.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(experience.technologies) && experience.technologies.length > 0;
      
      // Check for technology matches
      let techMatch = false;
      if (hasTechnologies) {
        techMatch = experience.technologies?.some((tech) => {
          if (!tech || typeof tech.name !== 'string') {
            return false;
          }
          
          const techName = tech.name.toLowerCase();
          
          // Direct match with the technology name
          if (techName.includes(lowercaseQuery)) {
            return true;
          }
          
          // Special case for common technology terms
          if (lowercaseQuery === "next" && techName.includes("next.js")) {
            return true;
          }
          
          if (lowercaseQuery === "react" && 
             (techName.includes("react.js") || techName.includes("react native"))) {
            return true;
          }
          
          return false;
        }) ?? false;
      }
      
      // Return true if any of the conditions match
      return titleMatch || companyMatch || descriptionMatch || techMatch;
    });
    
    setFilteredFreelancingExperience(filteredFreelancing);
    
    // Filter responsibility positions
    const filteredPositions = responsibilityPositions.filter((experience) => {
      // Check if experience title, company, or description matches
      const titleMatch = experience.title.toLowerCase().includes(lowercaseQuery);
      const companyMatch = experience.company.toLowerCase().includes(lowercaseQuery);
      const descriptionMatch = experience.description.toLowerCase().includes(lowercaseQuery);
      
      // Return true if any of the conditions match
      return titleMatch || companyMatch || descriptionMatch;
    });
    
    setFilteredResponsibilityPositions(filteredPositions);
  };

  return (
    <ExperienceContext.Provider 
      value={{ 
        filteredIndustryExperience,
        filteredFreelancingExperience,
        filteredResponsibilityPositions,
        searchQuery,
        setSearchQuery: handleSearchQueryChange
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperienceContext() {
  const context = useContext(ExperienceContext);
  
  if (context === undefined) {
    throw new Error("useExperienceContext must be used within an ExperienceProvider");
  }
  
  return context;
} 