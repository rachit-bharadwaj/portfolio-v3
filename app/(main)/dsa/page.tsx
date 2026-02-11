"use client";

import { SearchDSA, CategoryFilter, DifficultyFilter, ProblemGrid } from "@/components/dsa";
import { DSAProvider, useDSAContext } from "@/contexts/DSAContext";
import { Loader2, AlertCircle } from "lucide-react";

function DSAContent() {
  const { filteredProblems, isLoading, error } = useDSAContext();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-purplish animate-spin mb-4" />
        <p className="text-gray-400">Loading problems from GitHub...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <AlertCircle className="w-12 h-12 text-red-400 mb-4" />
        <p className="text-gray-400 mb-2">{error}</p>
        <p className="text-sm text-gray-500">
          Make sure the GitHub repository is public and accessible.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          DSA Problems
        </h1>
        <p className="text-gray-400">
          Explore my solutions to various data structures and algorithms problems from{" "}
          <a
            href="https://github.com/rachit-bharadwaj/DSA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purplish hover:underline"
          >
            GitHub
          </a>
        </p>
      </div>

      <SearchDSA />
      <CategoryFilter />
      <DifficultyFilter />
      
      {filteredProblems.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-500">
            Showing <span className="text-purplish font-semibold">{filteredProblems.length}</span>{" "}
            {filteredProblems.length === 1 ? "problem" : "problems"}
          </p>
        </div>
      )}
      
      <ProblemGrid />
    </div>
  );
}

export default function DSAPage() {
  return (
    <DSAProvider>
      <div className="page">
        <DSAContent />
      </div>
    </DSAProvider>
  );
}
