"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DSAProblem } from "@/types/dsa";

type DSAContextType = {
  filteredProblems: DSAProblem[];
  allProblems: DSAProblem[];
  searchQuery: string;
  selectedCategory: string | null;
  selectedDifficulty: string | null;
  isLoading: boolean;
  error: string | null;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setSelectedDifficulty: (difficulty: string | null) => void;
};

const DSAContext = createContext<DSAContextType | undefined>(undefined);

export function DSAProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [allProblems, setAllProblems] = useState<DSAProblem[]>([]);
  const [filteredProblems, setFilteredProblems] = useState<DSAProblem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch problems from API
  useEffect(() => {
    async function fetchProblems() {
      try {
        setIsLoading(true);
        setError(null);
        // Add timestamp to prevent browser caching
        const response = await fetch(`/api/dsa?t=${Date.now()}`, {
          cache: "no-store",
        });
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || data.error || "Failed to fetch problems");
        }
        
        // Check if response contains error
        if (data.error) {
          throw new Error(data.message || data.error);
        }
        
        setAllProblems(data);
        setFilteredProblems(data);
      } catch (err) {
        console.error("Error fetching DSA problems:", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to load problems";
        if (errorMessage.includes("rate limit")) {
          setError("GitHub API rate limit exceeded. Please wait a moment and refresh, or contact the administrator to add a GitHub token.");
        } else {
          setError("Failed to load problems. Please try again later.");
        }
        setAllProblems([]);
        setFilteredProblems([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProblems();
  }, []);

  // Update filtered problems when search query, category, or difficulty changes
  const handleSearchQueryChange = (query: string) => {
    setSearchQuery(query);
    filterProblems(query, selectedCategory, selectedDifficulty);
  };

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    filterProblems(searchQuery, category, selectedDifficulty);
  };

  const handleDifficultyChange = (difficulty: string | null) => {
    setSelectedDifficulty(difficulty);
    filterProblems(searchQuery, selectedCategory, difficulty);
  };

  // Filter problems whenever search, category, difficulty, or allProblems change
  useEffect(() => {
    filterProblems(searchQuery, selectedCategory, selectedDifficulty);
  }, [searchQuery, selectedCategory, selectedDifficulty, allProblems]);

  const filterProblems = (
    query: string,
    category: string | null,
    difficulty: string | null
  ) => {
    if (!query.trim() && !category && !difficulty) {
      setFilteredProblems(allProblems);
      return;
    }

    const lowercaseQuery = query.toLowerCase().trim();

    const filtered = allProblems.filter((problem) => {
      // Filter by category if selected
      if (category && problem.category !== category) {
        return false;
      }

      // Filter by difficulty if selected
      if (difficulty && problem.difficulty !== difficulty) {
        return false;
      }

      // If no search query, just filter by category/difficulty
      if (!lowercaseQuery) {
        return true;
      }

      // Search by title, tags, and category
      const titleMatch = problem.title.toLowerCase().includes(lowercaseQuery);
      const tagsMatch = problem.tags.some((tag) =>
        tag.toLowerCase().includes(lowercaseQuery)
      );
      const categoryMatch = problem.category.toLowerCase().includes(lowercaseQuery);

      return titleMatch || tagsMatch || categoryMatch;
    });

    setFilteredProblems(filtered);
  };

  return (
    <DSAContext.Provider
      value={{
        filteredProblems,
        allProblems,
        searchQuery,
        selectedCategory,
        selectedDifficulty,
        isLoading,
        error,
        setSearchQuery: handleSearchQueryChange,
        setSelectedCategory: handleCategoryChange,
        setSelectedDifficulty: handleDifficultyChange,
      }}
    >
      {children}
    </DSAContext.Provider>
  );
}

export function useDSAContext() {
  const context = useContext(DSAContext);
  if (context === undefined) {
    throw new Error("useDSAContext must be used within a DSAProvider");
  }
  return context;
}
