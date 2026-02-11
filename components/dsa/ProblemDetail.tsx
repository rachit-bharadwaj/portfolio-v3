"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { DSAProblem } from "@/types/dsa";
import { Code2, FileCode, Github, Tag, ExternalLink, Loader2 } from "lucide-react";
import CodeEditor from "./CodeEditor";
import Link from "next/link";

interface ProblemDetailProps {
  problem: DSAProblem | null;
}

interface ProblemDetails {
  description: string | null;
  url: string;
  message?: string;
}

export default function ProblemDetail({ problem }: ProblemDetailProps) {
  const [problemDetails, setProblemDetails] = useState<ProblemDetails | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  useEffect(() => {
    if (problem?.problemUrl) {
      setIsLoadingDetails(true);
      setDetailsError(null);
      
      fetch(`/api/dsa/problem-details?url=${encodeURIComponent(problem.problemUrl)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.error) {
            setDetailsError(data.message || "Failed to fetch problem details");
          } else {
            setProblemDetails(data);
          }
        })
        .catch((err) => {
          console.error("Error fetching problem details:", err);
          setDetailsError("Failed to load problem description");
        })
        .finally(() => {
          setIsLoadingDetails(false);
        });
    } else {
      setProblemDetails(null);
    }
  }, [problem?.problemUrl]);
  if (!problem) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center">
          <Code2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">
            Select a problem to view details
          </p>
        </div>
      </div>
    );
  }

  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return {
          badge:
            "bg-gradient-to-r from-green-500/20 to-green-600/10 text-green-400 border-green-500/40 shadow-lg shadow-green-500/20",
          glow: "shadow-green-500/30",
        };
      case "Medium":
        return {
          badge:
            "bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 text-yellow-400 border-yellow-500/40 shadow-lg shadow-yellow-500/20",
          glow: "shadow-yellow-500/30",
        };
      case "Hard":
        return {
          badge:
            "bg-gradient-to-r from-red-500/20 to-red-600/10 text-red-400 border-red-500/40 shadow-lg shadow-red-500/20",
          glow: "shadow-red-500/30",
        };
      default:
        return {
          badge:
            "bg-gradient-to-r from-gray-500/20 to-gray-600/10 text-gray-400 border-gray-500/40",
          glow: "",
        };
    }
  };

  const difficultyStyles = getDifficultyStyles(problem.difficulty);

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Problem Header */}
      <div className="space-y-4">
        {/* Title and Difficulty */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex-1 space-y-4">
            <div className="flex items-start gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 leading-tight tracking-tight">
                  {problem.title}
                </h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <span
                    className={cn(
                      "px-4 py-1.5 rounded-xl text-sm font-bold border backdrop-blur-sm",
                      difficultyStyles.badge,
                    )}
                  >
                    {problem.difficulty}
                  </span>
                  {problem.platform && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-100/50 rounded-lg border border-gray-700/50">
                      <Github className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-300">
                        {problem.platform}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tags */}
            {problem.tags && problem.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-purplish flex-shrink-0" />
                <div className="flex flex-wrap gap-2">
                  {problem.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-dark-100/80 backdrop-blur-sm rounded-lg text-xs text-gray-300 border border-gray-700/50 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Split View */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-0">
        {/* Left: Problem Description */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileCode className="w-5 h-5 text-purplish" />
              <h2 className="text-xl font-semibold text-white">
                Problem Description
              </h2>
            </div>
            {problem.problemUrl && (
              <Link
                href={problem.problemUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-purplish hover:text-purplish/80 hover:bg-purplish/10 rounded-lg transition-colors"
              >
                <span>View on {problem.platform}</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>
          <div className="flex-1 overflow-auto pr-4">
            <div className="bg-gradient-to-br from-dark-100/50 to-dark-100/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 space-y-6">
              {isLoadingDetails ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 text-purplish animate-spin mb-3" />
                  <p className="text-gray-400 text-sm">Loading problem description...</p>
                </div>
              ) : detailsError ? (
                <div className="text-gray-400 space-y-4">
                  <p className="text-sm">{detailsError}</p>
                  {problem.problemUrl && (
                    <Link
                      href={problem.problemUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-purplish hover:text-purplish/80 text-sm"
                    >
                      <span>Visit problem page</span>
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  )}
                  <div className="pt-4 border-t border-gray-700/50">
                    <div className="text-gray-300 leading-relaxed space-y-4">
                      {problem.description.split(/\n\n+/).map((paragraph, idx) => {
                        if (paragraph.trim().startsWith("```")) {
                          const codeContent = paragraph.replace(/```/g, "").trim();
                          return (
                            <pre
                              key={idx}
                              className="bg-[#1e1e1e] p-4 rounded-xl overflow-x-auto my-4 border border-gray-700/50 shadow-inner"
                            >
                              <code className="text-sm text-gray-200 font-mono whitespace-pre">
                                {codeContent}
                              </code>
                            </pre>
                          );
                        }
                        if (paragraph.trim().match(/^\*\*.*\*\*$/)) {
                          return (
                            <h3
                              key={idx}
                              className="font-bold text-white text-xl mb-3 mt-6 first:mt-0"
                              dangerouslySetInnerHTML={{
                                __html: paragraph.replace(/\*\*(.*?)\*\*/g, "$1"),
                              }}
                            />
                          );
                        }
                        return (
                          <div
                            key={idx}
                            className="leading-relaxed text-gray-300"
                            dangerouslySetInnerHTML={{
                              __html: paragraph
                                .replace(
                                  /\*\*(.*?)\*\*/g,
                                  "<strong class='text-white font-semibold'>$1</strong>",
                                )
                                .replace(
                                  /`([^`]+)`/g,
                                  "<code class='bg-[#1e1e1e] px-2 py-1 rounded text-purplish text-sm font-mono border border-gray-700/50'>$1</code>",
                                )
                                .replace(/\n/g, "<br />"),
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : problemDetails?.description ? (
                <div
                  className="text-gray-300 leading-relaxed prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: problemDetails.description
                      .replace(/<script[\s\S]*?<\/script>/gi, "")
                      .replace(/<style[\s\S]*?<\/style>/gi, "")
                      .replace(/<a\s+href="([^"]+)"[^>]*>/gi, '<a href="$1" target="_blank" rel="noopener noreferrer" class="text-purplish hover:underline">')
                      .replace(/<h([1-6])[^>]*>/gi, '<h$1 class="text-white font-bold mb-3 mt-4">')
                      .replace(/<p[^>]*>/gi, '<p class="mb-3">')
                      .replace(/<code[^>]*>/gi, '<code class="bg-[#1e1e1e] px-2 py-1 rounded text-purplish text-sm font-mono border border-gray-700/50">')
                      .replace(/<pre[^>]*>/gi, '<pre class="bg-[#1e1e1e] p-4 rounded-xl overflow-x-auto my-4 border border-gray-700/50">'),
                  }}
                />
              ) : (
                <div className="text-gray-300 leading-relaxed space-y-4">
                  {problem.description.split(/\n\n+/).map((paragraph, idx) => {
                    if (paragraph.trim().startsWith("```")) {
                      const codeContent = paragraph.replace(/```/g, "").trim();
                      return (
                        <pre
                          key={idx}
                          className="bg-[#1e1e1e] p-4 rounded-xl overflow-x-auto my-4 border border-gray-700/50 shadow-inner"
                        >
                          <code className="text-sm text-gray-200 font-mono whitespace-pre">
                            {codeContent}
                          </code>
                        </pre>
                      );
                    }
                    if (paragraph.trim().match(/^\*\*.*\*\*$/)) {
                      return (
                        <h3
                          key={idx}
                          className="font-bold text-white text-xl mb-3 mt-6 first:mt-0"
                          dangerouslySetInnerHTML={{
                            __html: paragraph.replace(/\*\*(.*?)\*\*/g, "$1"),
                          }}
                        />
                      );
                    }
                    return (
                      <div
                        key={idx}
                        className="leading-relaxed text-gray-300"
                        dangerouslySetInnerHTML={{
                          __html: paragraph
                            .replace(
                              /\*\*(.*?)\*\*/g,
                              "<strong class='text-white font-semibold'>$1</strong>",
                            )
                            .replace(
                              /`([^`]+)`/g,
                              "<code class='bg-[#1e1e1e] px-2 py-1 rounded text-purplish text-sm font-mono border border-gray-700/50'>$1</code>",
                            )
                            .replace(/\n/g, "<br />"),
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Code Editor */}
        <div className="flex flex-col min-h-0">
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="w-5 h-5 text-purplish" />
            <h2 className="text-xl font-semibold text-white">Solution</h2>
          </div>
          <div className="flex-1 min-h-[400px] lg:min-h-0">
            <CodeEditor code={problem.code} language={problem.language} />
          </div>
        </div>
      </div>
    </div>
  );
}
