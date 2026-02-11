import { DSAProblem } from "@/types/dsa";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ExternalLink, Code2, TrendingUp } from "lucide-react";

interface ProblemCardProps extends DSAProblem {}

export default function ProblemCard({
  id,
  title,
  difficulty,
  category,
  tags,
  platform,
  link,
}: ProblemCardProps) {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy":
        return {
          bg: "bg-gradient-to-br from-green-500/20 to-green-600/10",
          text: "text-green-400",
          border: "border-green-500/30",
          badge: "bg-green-500/20 text-green-400 border-green-500/40",
        };
      case "Medium":
        return {
          bg: "bg-gradient-to-br from-yellow-500/20 to-yellow-600/10",
          text: "text-yellow-400",
          border: "border-yellow-500/30",
          badge: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
        };
      case "Hard":
        return {
          bg: "bg-gradient-to-br from-red-500/20 to-red-600/10",
          text: "text-red-400",
          border: "border-red-500/30",
          badge: "bg-red-500/20 text-red-400 border-red-500/40",
        };
      default:
        return {
          bg: "bg-gradient-to-br from-gray-500/20 to-gray-600/10",
          text: "text-gray-400",
          border: "border-gray-500/30",
          badge: "bg-gray-500/20 text-gray-400 border-gray-500/40",
        };
    }
  };

  const colors = getDifficultyColor(difficulty);

  return (
    <Link href={`/dsa/${id}`}>
      <div
        className={cn(
          "group relative overflow-hidden rounded-2xl border transition-all duration-500",
          "bg-gradient-to-br from-dark-100/50 via-dark-100/30 to-transparent",
          "hover:shadow-2xl hover:shadow-purplish/20 hover:-translate-y-1",
          "hover:border-purplish/50 cursor-pointer",
          colors.border
        )}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-purplish/0 to-purplish/0 group-hover:from-purplish/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />

        {/* Content */}
        <div className="relative p-6 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <Code2 className="w-4 h-4 text-purplish flex-shrink-0" />
                <span className="text-xs font-medium text-purplish/80 uppercase tracking-wide">
                  {category}
                </span>
              </div>
              <h3 className="font-bold text-xl text-white group-hover:text-purplish transition-colors line-clamp-2">
                {title}
              </h3>
            </div>
            <span
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-semibold border flex-shrink-0",
                colors.badge
              )}
            >
              {difficulty}
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-dark-100/80 backdrop-blur-sm rounded-lg text-xs text-gray-300 border border-gray-700/50"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="px-2.5 py-1 bg-dark-100/80 backdrop-blur-sm rounded-lg text-xs text-gray-500 border border-gray-700/50">
                +{tags.length - 3}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-4 border-t border-gray-700/50 flex items-center justify-between">
            {platform && (
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>{platform}</span>
              </div>
            )}
            {link && (
              <div className="flex items-center gap-2 text-purplish group-hover:text-purplish/80 text-sm font-medium transition-colors">
                <span>View</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
