import { NextResponse } from "next/server";

const GITHUB_REPO = "rachit-bharadwaj/DSA";
const GITHUB_API_BASE = "https://api.github.com";

interface GitHubFile {
  name: string;
  path: string;
  type: "file" | "dir";
  download_url?: string;
  sha: string;
}

interface GitHubContent {
  name: string;
  path: string;
  sha: string;
  size: number;
  url: string;
  html_url: string;
  git_url: string;
  download_url: string | null;
  type: "file" | "dir";
  content?: string;
  encoding?: string;
}

// Cache for problems
let problemsCache: any[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes (reduced for faster updates)

async function fetchFromGitHub(path: string = ""): Promise<GitHubContent[]> {
  const url = `${GITHUB_API_BASE}/repos/${GITHUB_REPO}/contents/${path}?ref=main`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github.v3+json",
    },
    next: { revalidate: 300 }, // Revalidate every 5 minutes
    cache: "no-store", // Always fetch fresh data from GitHub
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GitHub API error: ${response.statusText} - ${errorText}`);
  }

  return response.json();
}

async function fetchFileContent(file: GitHubContent): Promise<string> {
  // GitHub API returns content as base64 encoded string
  if (file.content && file.encoding === "base64") {
    try {
      return Buffer.from(file.content, "base64").toString("utf-8");
    } catch (error) {
      console.error("Error decoding base64:", error);
    }
  }
  
  // Fallback to download_url if content is not available
  if (file.download_url) {
    const response = await fetch(file.download_url, {
      next: { revalidate: 300 },
      cache: "no-store", // Always fetch fresh data
    });
    if (response.ok) {
      return response.text();
    }
  }
  
  throw new Error("Unable to fetch file content");
}

function parseProblemName(filename: string): string {
  // Remove file extension and format name
  return filename
    .replace(/\.(cpp|java|py|js|ts)$/i, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

function extractDifficulty(code: string, filename?: string): "Easy" | "Medium" | "Hard" {
  // Extract difficulty from code comments
  // Supports patterns like:
  // - // Difficulty: Medium
  // - /* Difficulty: Hard */
  // - # Difficulty: Easy
  // - // Difficulty:Medium (no space after colon)
  // - // difficulty: medium (case insensitive)
  const commentPatterns = [
    /\/\/\s*difficulty\s*:\s*(easy|medium|hard)/i,
    /\/\*\s*difficulty\s*:\s*(easy|medium|hard)\s*\*\//i,
    /#\s*difficulty\s*:\s*(easy|medium|hard)/i,
  ];
  
  for (const pattern of commentPatterns) {
    const match = code.match(pattern);
    if (match) {
      const difficulty = match[1]?.toLowerCase();
      console.log(`[DSA API] Found difficulty "${difficulty}" in ${filename || "file"}`);
      if (difficulty === "easy") return "Easy";
      if (difficulty === "medium") return "Medium";
      if (difficulty === "hard") return "Hard";
    }
  }
  
  // Default to Easy if no difficulty comment found
  console.log(`[DSA API] No difficulty comment found in ${filename || "file"}, defaulting to Easy`);
  return "Easy";
}

function extractTagsFromCode(code: string, category: string): string[] {
  const tags = [category];
  const lowerCode = code.toLowerCase();
  
  // Common DSA tags
  const commonTags = [
    "array",
    "hash",
    "map",
    "set",
    "linked list",
    "tree",
    "graph",
    "dynamic programming",
    "dp",
    "binary search",
    "two pointers",
    "sliding window",
    "backtracking",
    "recursion",
    "stack",
    "queue",
    "heap",
    "greedy",
    "sort",
  ];

  commonTags.forEach((tag) => {
    if (lowerCode.includes(tag) && !tags.includes(tag)) {
      tags.push(tag);
    }
  });

  return tags.slice(0, 5); // Limit to 5 tags
}

async function fetchProblems(): Promise<any[]> {
  // Check cache
  if (problemsCache && Date.now() - cacheTimestamp < CACHE_DURATION) {
    return problemsCache;
  }

  try {
    const problems: any[] = [];
    
    // Fetch root directory to get categories (folders)
    const rootContents = await fetchFromGitHub();
    const categories = rootContents.filter((item) => item.type === "dir");

    let problemId = 1;

    // Process each category
    for (const category of categories) {
      if (category.name === ".git" || category.name === ".github") continue;

      try {
        // Fetch files in this category
        const categoryFiles = await fetchFromGitHub(category.path);
        const codeFiles = categoryFiles.filter(
          (file) =>
            file.type === "file" &&
            /\.(cpp|java|py|js|ts)$/i.test(file.name)
        );

        // Process each file
        for (const file of codeFiles) {
          try {
            const code = await fetchFileContent(file);
            const title = parseProblemName(file.name);
            const language = file.name.split(".").pop()?.toLowerCase() || "cpp";
            const difficulty = extractDifficulty(code, file.name);
            const tags = extractTagsFromCode(code, category.name);

            problems.push({
              id: problemId.toString(),
              title,
              difficulty,
              category: category.name,
              tags,
              description: `**Problem:** ${title}\n\n**Category:** ${category.name}\n\n**Solution:**\n\nThis solution is implemented in ${language.toUpperCase()}.\n\n**Approach:**\n\nCheck the code below for the implementation details.`,
              code: code,
              language: language === "cpp" ? "cpp" : language === "py" ? "python" : language === "java" ? "java" : "javascript",
              platform: "GitHub",
              link: file.html_url,
            });

            problemId++;
          } catch (error) {
            console.error(`Error processing file ${file.name}:`, error);
            // Continue with next file
          }
        }
      } catch (error) {
        console.error(`Error fetching category ${category.name}:`, error);
        // Continue with next category
      }
    }

    // Update cache
    problemsCache = problems;
    cacheTimestamp = Date.now();

    return problems;
  } catch (error) {
    console.error("Error fetching problems from GitHub:", error);
    // Return cached data if available, otherwise empty array
    return problemsCache || [];
  }
}

export async function GET(request: Request) {
  try {
    // Check for cache-busting query parameter
    const { searchParams } = new URL(request.url);
    const forceRefresh = searchParams.get("refresh") === "true";
    
    if (forceRefresh) {
      // Clear cache and force refresh
      problemsCache = null;
      cacheTimestamp = 0;
    }
    
    const problems = await fetchProblems();
    return NextResponse.json(problems, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600", // 5 min cache
      },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch DSA problems" },
      { status: 500 }
    );
  }
}
