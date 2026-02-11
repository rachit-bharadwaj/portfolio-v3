"use client";

import { DSAProblem } from "@/types/dsa";
import { cn } from "@/lib/utils";

interface ProblemListProps {
  problems: DSAProblem[];
  selectedProblemId: string | null;
  onSelectProblem: (problem: DSAProblem) => void;
}

export default function ProblemList({
  problems,
  selectedProblemId,
  onSelectProblem,
}: ProblemListProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "text-green-400 bg-green-400/10";
      case "Medium":
        return "text-yellow-400 bg-yellow-400/10";
      case "Hard":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-gray-400 bg-gray-400/10";
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {problems.map((problem) => (
        <button
          key={problem.id}
          onClick={() => onSelectProblem(problem)}
          className={cn(
            "text-left p-4 rounded-lg border transition-all duration-200",
            selectedProblemId === problem.id
              ? "border-purplish bg-purplish/10"
              : "border-gray-700 bg-primary hover:border-gray-600"
          )}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-lg">{problem.title}</h3>
            <span
              className={cn(
                "px-2 py-1 rounded text-xs font-medium",
                getDifficultyColor(problem.difficulty)
              )}
            >
              {problem.difficulty}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mb-2">
            {problem.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-dark-100 rounded text-xs text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
          {problem.platform && (
            <p className="text-xs text-gray-500">{problem.platform}</p>
          )}
        </button>
      ))}
    </div>
  );
}
