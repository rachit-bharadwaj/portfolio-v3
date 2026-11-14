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
  isBackgroundLoading: boolean;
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
  const [isBackgroundLoading, setIsBackgroundLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch problems from API with progressive streaming
  useEffect(() => {
    let isCancelled = false;

    async function fetchProblems() {
      try {
        setIsLoading(true);
        setIsBackgroundLoading(false);
        setError(null);

        const response = await fetch(`/api/dsa?stream=true&t=${Date.now()}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data.message || data.error || "Failed to fetch problems");
        }

        const contentType = response.headers.get("content-type") || "";

        // If response is standard JSON (e.g. from cache or non-streaming endpoint)
        if (contentType.includes("application/json")) {
          const data = await response.json();
          if (data.error) throw new Error(data.message || data.error);
          if (!isCancelled) {
            setAllProblems(data);
            setFilteredProblems(data);
            setIsLoading(false);
          }
          return;
        }

        // Handle SSE streaming
        if (!response.body) {
          throw new Error("No response body available for stream");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let accumulated: DSAProblem[] = [];
        let hasShownInitial = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data: ")) continue;

            const payloadStr = trimmed.slice(6);
            try {
              const event = JSON.parse(payloadStr);

              if (event.type === "batch" && Array.isArray(event.problems)) {
                accumulated = [...accumulated, ...event.problems];

                if (!isCancelled) {
                  setAllProblems([...accumulated]);
                  // Once first batch arrives, dismiss skeleton and enable background loading flag
                  if (!hasShownInitial && accumulated.length > 0) {
                    hasShownInitial = true;
                    setIsLoading(false);
                    setIsBackgroundLoading(true);
                  }
                }
              } else if (event.type === "done") {
                if (!isCancelled) {
                  setIsBackgroundLoading(false);
                  setIsLoading(false);
                }
              } else if (event.type === "error") {
                throw new Error(event.message || "Failed during streaming");
              }
            } catch (jsonErr) {
              console.error("Error parsing stream chunk:", jsonErr);
            }
          }
        }

        if (!isCancelled) {
          setIsLoading(false);
          setIsBackgroundLoading(false);
        }
      } catch (err) {
        console.error("Error fetching DSA problems:", err);
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load problems";
        if (!isCancelled) {
          if (errorMessage.includes("rate limit")) {
            setError(
              "GitHub API rate limit exceeded. Please wait a moment and refresh, or contact the administrator to add a GitHub token."
            );
          } else {
            setError("Failed to load problems. Please try again later.");
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
          setIsBackgroundLoading(false);
        }
      }
    }

    fetchProblems();

    return () => {
      isCancelled = true;
    };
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
        isBackgroundLoading,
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
