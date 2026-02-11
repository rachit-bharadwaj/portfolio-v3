"use client";

import { useDSAContext } from "@/contexts/DSAContext";
import ProblemCard from "@/partials/ProblemCard";
import { SearchX, Sparkles } from "lucide-react";

export default function ProblemGrid() {
  const {
    filteredProblems,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
  } = useDSAContext();

  return (
    <div>
      {filteredProblems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProblems.map((problem) => (
            <ProblemCard key={problem.id} {...problem} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-purplish/20 blur-3xl rounded-full" />
            <div className="relative bg-dark-100/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50">
              <SearchX className="w-12 h-12 text-gray-500 mx-auto" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-300 mb-2">No problems found</h3>
          <p className="text-gray-500 text-sm max-w-md">
            {searchQuery && (selectedCategory || selectedDifficulty)
              ? `No problems found matching "${searchQuery}"${
                  selectedCategory ? ` in category "${selectedCategory}"` : ""
                }${
                  selectedDifficulty ? ` with difficulty "${selectedDifficulty}"` : ""
                }`
              : searchQuery
                ? `No problems found matching "${searchQuery}"`
                : selectedCategory && selectedDifficulty
                  ? `No problems found in category "${selectedCategory}" with difficulty "${selectedDifficulty}"`
                  : selectedCategory
                    ? `No problems found in category "${selectedCategory}"`
                    : selectedDifficulty
                      ? `No problems found with difficulty "${selectedDifficulty}"`
                      : "No problems available"}
          </p>
          <div className="mt-6 flex items-center gap-2 text-purplish/60">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs">Try adjusting your filters</span>
          </div>
        </div>
      )}
    </div>
  );
}
