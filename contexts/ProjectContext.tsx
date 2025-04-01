"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { ProjectsProps } from "@/types/portfolio";
import { personalProjects, professionalProjects } from "@/constants/portfolio";

type ProjectContextType = {
  filteredPersonalProjects: ProjectsProps[];
  filteredProfessionalProjects: ProjectsProps[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredPersonalProjects, setFilteredPersonalProjects] = useState(personalProjects);
  const [filteredProfessionalProjects, setFilteredProfessionalProjects] = useState(professionalProjects);

  // Debug the technologies structure once on initial render
  useEffect(() => {
    // Log the first project's technologies
    console.log("Personal projects first item technologies:", personalProjects[0]?.technologies);
    console.log("Professional projects first item technologies:", professionalProjects[0]?.technologies);
    
    // Check if all projects have the expected technology structure
    const allPersonalValid = personalProjects.every(
      (project) => Array.isArray(project.technologies) && 
      project.technologies.every(tech => typeof tech.name === 'string')
    );
    
    const allProfessionalValid = professionalProjects.every(
      (project) => Array.isArray(project.technologies) && 
      project.technologies.every(tech => typeof tech.name === 'string')
    );
    
    console.log("All personal projects have valid technology structure:", allPersonalValid);
    console.log("All professional projects have valid technology structure:", allProfessionalValid);
  }, []);

  // Update filtered projects when search query changes
  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setFilteredPersonalProjects(personalProjects);
      setFilteredProfessionalProjects(professionalProjects);
      return;
    }

    const lowercaseQuery = query.toLowerCase();
    
    // Filter personal projects
    const filteredPersonal = personalProjects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(project.technologies) && project.technologies.length > 0;
      
      // Only try to match technologies if the array is valid
      const techMatch = hasTechnologies && project.technologies.some((tech) => {
        if (!tech || typeof tech.name !== 'string') {
          console.warn(`Invalid technology in project "${project.title}"`, tech);
          return false;
        }
        const match = tech.name.toLowerCase().includes(lowercaseQuery);
        if (match) {
          console.log(`Tech match found in "${project.title}" for "${lowercaseQuery}":`, tech.name);
        }
        return match;
      });
      
      return titleMatch || techMatch;
    });
    
    setFilteredPersonalProjects(filteredPersonal);
    
    // Filter professional projects
    const filteredProfessional = professionalProjects.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(project.technologies) && project.technologies.length > 0;
      
      // Only try to match technologies if the array is valid
      const techMatch = hasTechnologies && project.technologies.some((tech) => {
        if (!tech || typeof tech.name !== 'string') {
          console.warn(`Invalid technology in project "${project.title}"`, tech);
          return false;
        }
        const match = tech.name.toLowerCase().includes(lowercaseQuery);
        if (match) {
          console.log(`Tech match found in "${project.title}" for "${lowercaseQuery}":`, tech.name);
        }
        return match;
      });
      
      return titleMatch || techMatch;
    });
    
    setFilteredProfessionalProjects(filteredProfessional);
  };

  return (
    <ProjectContext.Provider 
      value={{ 
        filteredPersonalProjects,
        filteredProfessionalProjects,
        searchQuery,
        setSearchQuery: handleSearchQueryChange
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjectContext() {
  const context = useContext(ProjectContext);
  
  if (context === undefined) {
    throw new Error("useProjectContext must be used within a ProjectProvider");
  }
  
  return context;
} 