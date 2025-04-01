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

    const lowercaseQuery = query.toLowerCase().trim();
    
    // Filter personal projects
    const filteredPersonal = personalProjects.filter((project) => {
      // Check if project title matches
      const titleMatch = project.title.toLowerCase().includes(lowercaseQuery);
      
      // Check if project description matches
      const descriptionMatch = project.description.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(project.technologies) && project.technologies.length > 0;
      
      // Check for technology matches with smarter detection
      let techMatch = false;
      if (hasTechnologies) {
        techMatch = project.technologies.some((tech) => {
          if (!tech || typeof tech.name !== 'string') {
            return false;
          }
          
          const techName = tech.name.toLowerCase();
          
          // Direct match with the technology name (e.g., "react" matches "React.js")
          if (techName.includes(lowercaseQuery)) {
            console.log(`Tech match (direct) found in "${project.title}": "${techName}" contains "${lowercaseQuery}"`);
            return true;
          }
          
          // Special case for common technology terms
          if (lowercaseQuery === "next" && techName.includes("next.js")) {
            console.log(`Tech match (special case) found in "${project.title}": "${techName}" matches search for "next"`);
            return true;
          }
          
          if (lowercaseQuery === "react" && 
             (techName.includes("react.js") || techName.includes("react native"))) {
            console.log(`Tech match (special case) found in "${project.title}": "${techName}" matches search for "react"`);
            return true;
          }
          
          return false;
        });
      }
      
      // Return true if any of the conditions match
      return titleMatch || descriptionMatch || techMatch;
    });
    
    setFilteredPersonalProjects(filteredPersonal);
    
    // Filter professional projects
    const filteredProfessional = professionalProjects.filter((project) => {
      // Check if project title matches
      const titleMatch = project.title.toLowerCase().includes(lowercaseQuery);
      
      // Check if project description matches
      const descriptionMatch = project.description.toLowerCase().includes(lowercaseQuery);
      
      // Check if technologies array exists and has items with name property
      const hasTechnologies = Array.isArray(project.technologies) && project.technologies.length > 0;
      
      // Check for technology matches with smarter detection
      let techMatch = false;
      if (hasTechnologies) {
        techMatch = project.technologies.some((tech) => {
          if (!tech || typeof tech.name !== 'string') {
            return false;
          }
          
          const techName = tech.name.toLowerCase();
          
          // Direct match with the technology name (e.g., "react" matches "React.js")
          if (techName.includes(lowercaseQuery)) {
            console.log(`Tech match (direct) found in "${project.title}": "${techName}" contains "${lowercaseQuery}"`);
            return true;
          }
          
          // Special case for common technology terms
          if (lowercaseQuery === "next" && techName.includes("next.js")) {
            console.log(`Tech match (special case) found in "${project.title}": "${techName}" matches search for "next"`);
            return true;
          }
          
          if (lowercaseQuery === "react" && 
             (techName.includes("react.js") || techName.includes("react native"))) {
            console.log(`Tech match (special case) found in "${project.title}": "${techName}" matches search for "react"`);
            return true;
          }
          
          return false;
        });
      }
      
      // Return true if any of the conditions match
      return titleMatch || descriptionMatch || techMatch;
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