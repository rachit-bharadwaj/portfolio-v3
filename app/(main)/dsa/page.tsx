"use client";

import {
  CategoryFilter,
  DifficultyFilter,
  DSASkeleton,
  ProblemGrid,
  SearchDSA,
} from "@/components/dsa";
import { DSAProvider, useDSAContext } from "@/contexts/DSAContext";
import { AlertCircle, Loader2 } from "lucide-react";

function DSAContent() {
  const { filteredProblems, isLoading, isBackgroundLoading, error } = useDSAContext();

  if (isLoading) {
    return <DSASkeleton />;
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
      <SearchDSA />
      <CategoryFilter />
      <DifficultyFilter />

      {filteredProblems.length > 0 && (
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="text-purplish font-semibold">
              {filteredProblems.length}
            </span>{" "}
            {filteredProblems.length === 1 ? "problem" : "problems"}
          </p>

          {isBackgroundLoading && (
            <div className="flex items-center gap-2 text-xs text-gray-400 bg-dark-100/40 border border-gray-700/50 px-3 py-1.5 rounded-full animate-pulse">
              <Loader2 className="w-3.5 h-3.5 text-purplish animate-spin" />
              <span>Fetching more problems in background...</span>
            </div>
          )}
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
