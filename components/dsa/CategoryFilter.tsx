"use client";

import { useDSAContext } from "@/contexts/DSAContext";
import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CategoryFilter() {
  const { selectedCategory, setSelectedCategory, allProblems } = useDSAContext();

  // Get unique categories
  const categories = Array.from(
    new Set(allProblems.map((problem) => problem.category))
  ).sort();

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Layers className="w-5 h-5 text-purplish" />
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          Categories
        </h3>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
            "border backdrop-blur-sm",
            selectedCategory === null
              ? "bg-gradient-to-r from-purplish to-purplish/80 text-white border-purplish shadow-lg shadow-purplish/30 scale-105"
              : "bg-dark-100/50 text-gray-300 border-gray-700/50 hover:bg-dark-100 hover:border-gray-600 hover:scale-105"
          )}
        >
          All Categories
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
              "border backdrop-blur-sm",
              selectedCategory === category
                ? "bg-gradient-to-r from-purplish to-purplish/80 text-white border-purplish shadow-lg shadow-purplish/30 scale-105"
                : "bg-dark-100/50 text-gray-300 border-gray-700/50 hover:bg-dark-100 hover:border-gray-600 hover:scale-105"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
