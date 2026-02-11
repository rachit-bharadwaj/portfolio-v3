"use client";

import { useEffect, useState } from "react";
import { ProblemDetail } from "@/components/dsa";
import { DSAProblem } from "@/types/dsa";
import { Loader2, Code2 } from "lucide-react";
import Link from "next/link";

interface ProblemPageProps {
  params: Promise<{ id: string }>;
}

export default function ProblemPage({ params }: ProblemPageProps) {
  const [problem, setProblem] = useState<DSAProblem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [problemId, setProblemId] = useState<string | null>(null);

  useEffect(() => {
    async function getParams() {
      const resolvedParams = await params;
      setProblemId(resolvedParams.id);
    }
    getParams();
  }, [params]);

  useEffect(() => {
    if (!problemId) return;

    async function fetchProblem() {
      try {
        const response = await fetch(`/api/dsa?t=${Date.now()}`);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || errorData.error || "Failed to fetch problems");
        }
        const problems: DSAProblem[] = await response.json();
        
        // Check if response has error
        if (Array.isArray(problems) && problems.length === 0) {
          console.warn("No problems found in API response");
        }
        
        const foundProblem = problems.find((p) => p.id === problemId);
        if (!foundProblem) {
          console.error(`Problem with id ${problemId} not found. Available IDs:`, problems.map(p => p.id));
        }
        setProblem(foundProblem || null);
      } catch (error) {
        console.error("Error fetching problem:", error);
        setProblem(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProblem();
  }, [problemId]);

  if (isLoading) {
    return (
      <div className="page flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-purplish animate-spin" />
          <p className="text-gray-400">Loading problem...</p>
        </div>
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="py-6 flex flex-col gap-6">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Code2 className="w-16 h-16 text-gray-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Problem Not Found</h2>
          <p className="text-gray-400 mb-4">
            The problem you&apos;re looking for doesn&apos;t exist or couldn&apos;t be loaded.
          </p>
          <Link
            href="/dsa"
            className="text-purplish hover:text-purplish/80 transition-colors"
          >
            ← Back to Problems
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 flex flex-col gap-6">
      <ProblemDetail problem={problem} />
    </div>
  );
}
