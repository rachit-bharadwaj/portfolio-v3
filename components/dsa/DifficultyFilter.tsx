"use client";

import { useDSAContext } from "@/contexts/DSAContext";
import { Gauge } from "lucide-react";
import { cn } from "@/lib/utils";

const difficulties = ["Easy", "Medium", "Hard"];

export default function DifficultyFilter() {
  const { selectedDifficulty, setSelectedDifficulty } = useDSAContext();

  const getDifficultyStyles = (diff: string, isSelected: boolean) => {
    if (isSelected) {
      switch (diff) {
        case "Easy":
          return "bg-gradient-to-r from-green-500 to-green-600 text-white border-green-500 shadow-lg shadow-green-500/30";
        case "Medium":
          return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-yellow-500 shadow-lg shadow-yellow-500/30";
        case "Hard":
          return "bg-gradient-to-r from-red-500 to-red-600 text-white border-red-500 shadow-lg shadow-red-500/30";
        default:
          return "bg-purplish text-white border-purplish shadow-lg shadow-purplish/30";
      }
    } else {
      switch (diff) {
        case "Easy":
          return "bg-green-500/10 text-green-400 border-green-500/30 hover:bg-green-500/20";
        case "Medium":
          return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/20";
        case "Hard":
          return "bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20";
        default:
          return "bg-dark-100/50 text-gray-300 border-gray-700/50 hover:bg-dark-100";
      }
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Gauge className="w-5 h-5 text-purplish" />
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          Difficulty
        </h3>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedDifficulty(null)}
          className={cn(
            "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
            "border backdrop-blur-sm",
            selectedDifficulty === null
              ? "bg-gradient-to-r from-purplish to-purplish/80 text-white border-purplish shadow-lg shadow-purplish/30 scale-105"
              : "bg-dark-100/50 text-gray-300 border-gray-700/50 hover:bg-dark-100 hover:border-gray-600 hover:scale-105"
          )}
        >
          All Difficulties
        </button>

        {difficulties.map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => setSelectedDifficulty(difficulty)}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
              "border backdrop-blur-sm",
              getDifficultyStyles(difficulty, selectedDifficulty === difficulty),
              selectedDifficulty === difficulty && "scale-105"
            )}
          >
            {difficulty}
          </button>
        ))}
      </div>
    </div>
  );
}
