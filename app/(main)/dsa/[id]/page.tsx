"use client";

import { useEffect, useState } from "react";
import { ProblemDetail } from "@/components/dsa";
import { DSAProblem } from "@/types/dsa";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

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
        const response = await fetch("/api/dsa");
        if (!response.ok) {
          throw new Error("Failed to fetch problems");
        }
        const problems: DSAProblem[] = await response.json();
        const foundProblem = problems.find((p) => p.id === problemId);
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
    notFound();
  }

  return (
    <div className="page">
      <Link
        href="/dsa"
        className="inline-flex items-center gap-2 text-purplish hover:text-purplish/80 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Problems</span>
      </Link>
      <ProblemDetail problem={problem} />
    </div>
  );
}
