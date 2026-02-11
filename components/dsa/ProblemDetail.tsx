"use client";

import { DSAProblem } from "@/types/dsa";
import CodeEditor from "./CodeEditor";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface ProblemDetailProps {
  problem: DSAProblem | null;
}

export default function ProblemDetail({ problem }: ProblemDetailProps) {
  if (!problem) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <p>Select a problem to view details</p>
      </div>
    );
  }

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
    <div className="flex flex-col h-full gap-6">
      {/* Problem Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{problem.title}</h1>
            <span
              className={`px-3 py-1 rounded text-sm font-medium ${getDifficultyColor(
                problem.difficulty
              )}`}
            >
              {problem.difficulty}
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mb-2">
            {problem.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-dark-100 rounded text-xs text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
          {problem.platform && (
            <p className="text-sm text-gray-500">{problem.platform}</p>
          )}
        </div>
        {problem.link && (
          <Link
            href={problem.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-purplish/10 hover:bg-purplish/20 text-purplish rounded-lg transition-colors"
          >
            <span className="text-sm">View Problem</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Split View */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Left: Problem Description */}
        <div className="overflow-auto pr-2">
          <div className="text-gray-300 space-y-4">
            {problem.description.split(/\n\n+/).map((paragraph, idx) => {
              // Handle code blocks
              if (paragraph.trim().startsWith("```")) {
                const codeContent = paragraph.replace(/```/g, "").trim();
                return (
                  <pre
                    key={idx}
                    className="bg-dark-100 p-4 rounded-lg overflow-x-auto my-3 border border-gray-700"
                  >
                    <code className="text-sm text-gray-200 font-mono whitespace-pre">
                      {codeContent}
                    </code>
                  </pre>
                );
              }

              // Handle bold headers (like "**Example 1:**")
              if (paragraph.trim().match(/^\*\*.*\*\*$/)) {
                return (
                  <h3
                    key={idx}
                    className="font-semibold text-white text-lg mb-2"
                    dangerouslySetInnerHTML={{
                      __html: paragraph.replace(/\*\*(.*?)\*\*/g, "$1"),
                    }}
                  />
                );
              }

              // Handle regular paragraphs with inline formatting
              return (
                <div
                  key={idx}
                  className="leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: paragraph
                      .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-semibold'>$1</strong>")
                      .replace(/`([^`]+)`/g, "<code class='bg-dark-100 px-1.5 py-0.5 rounded text-purplish text-sm font-mono'>$1</code>")
                      .replace(/\n/g, "<br />"),
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Code Editor */}
        <div className="h-full min-h-[400px] lg:min-h-0">
          <CodeEditor code={problem.code} language={problem.language} />
        </div>
      </div>
    </div>
  );
}
