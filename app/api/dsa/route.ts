import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GITHUB_REPO = "rachit-bharadwaj/DSA";
const GITHUB_API_BASE = "https://api.github.com";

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
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour (increased to reduce API calls)

async function fetchFromGitHub(path: string = ""): Promise<GitHubContent[]> {
  const url = `${GITHUB_API_BASE}/repos/${GITHUB_REPO}/contents/${path}?ref=main`;
  
  // Optional: Use GitHub token from environment variable for higher rate limits
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
  }
  
  const response = await fetch(url, {
    headers,
    next: { revalidate: 3600 }, // Revalidate every hour (reduces API calls)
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
      const decoded = Buffer.from(file.content, "base64").toString("utf-8");
      // Debug: Log first few characters to verify decoding
      if (decoded.length > 0) {
        console.log(`[DSA API] Successfully decoded ${file.name}, length: ${decoded.length}, first 100 chars:`, decoded.substring(0, 100));
      }
      return decoded;
    } catch (error) {
      console.error(`Error decoding base64 for ${file.name}:`, error);
    }
  }
  
  // Fallback to download_url if content is not available
  if (file.download_url) {
    const headers: HeadersInit = {};
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }
    
    const response = await fetch(file.download_url, {
      headers,
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (response.ok) {
      const text = await response.text();
      console.log(`[DSA API] Fetched ${file.name} from download_url, length: ${text.length}`);
      return text;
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
  if (!code || code.length === 0) {
    console.log(`[DSA API] Empty code in ${filename || "file"}, defaulting to Easy`);
    return "Easy";
  }

  // Extract difficulty from code comments
  // Supports patterns like:
  // - // Difficulty: Medium
  // - //Difficulty: Medium
  // - /* Difficulty: Hard */
  // - # Difficulty: Easy
  // - // Difficulty:Medium (no space after colon)
  // - // difficulty: medium (case insensitive)
  const commentPatterns = [
    /\/\/\s*difficulty\s*:\s*(easy|medium|hard)\b/i,
    /\/\/difficulty\s*:\s*(easy|medium|hard)\b/i,
    /\/\*\s*difficulty\s*:\s*(easy|medium|hard)\s*\*\//i,
    /#\s*difficulty\s*:\s*(easy|medium|hard)\b/i,
  ];
  
  // Search in first 30 lines where comments usually are
  const lines = code.split('\n');
  const searchLines = lines.slice(0, 30).join('\n');
  
  for (const pattern of commentPatterns) {
    const match = searchLines.match(pattern);
    if (match && match[1]) {
      const difficulty = match[1].toLowerCase().trim();
      console.log(`[DSA API] ✓ Found difficulty "${difficulty}" in ${filename || "file"}`);
      if (difficulty === "easy") return "Easy";
      if (difficulty === "medium") return "Medium";
      if (difficulty === "hard") return "Hard";
    }
  }
  
  // Debug: Log what we're searching in
  const firstFewLines = lines.slice(0, 5).join('\n');
  console.log(`[DSA API] ✗ No difficulty found in ${filename || "file"}. First 5 lines:`, firstFewLines);
  
  // Default to Easy if no difficulty comment found
  return "Easy";
}

function extractProblemUrl(code: string): string | null {
  // Extract problem URL from code comments
  // Supports patterns like:
  // - // Question: https://...
  // - // Problem: https://...
  // - /* Question: https://... */
  // - # Question: https://...
  const urlPatterns = [
    /\/\/\s*(?:question|problem)\s*:\s*(https?:\/\/[^\s\n]+)/i,
    /\/\*\s*(?:question|problem)\s*:\s*(https?:\/\/[^\s\n]+)\s*\*\//i,
    /#\s*(?:question|problem)\s*:\s*(https?:\/\/[^\s\n]+)/i,
  ];
  
  for (const pattern of urlPatterns) {
    const match = code.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  return null;
}

function identifyPlatform(url: string): string {
  const urlLower = url.toLowerCase();
  if (urlLower.includes("leetcode.com")) return "LeetCode";
  if (urlLower.includes("geeksforgeeks.org") || urlLower.includes("geeksforgeeks")) return "GeeksforGeeks";
  if (urlLower.includes("codingninjas.com") || urlLower.includes("codingninjas")) return "Coding Ninjas";
  if (urlLower.includes("hackerrank.com")) return "HackerRank";
  if (urlLower.includes("codechef.com")) return "CodeChef";
  if (urlLower.includes("codeforces.com")) return "Codeforces";
  return "Other";
}

function extractTagsFromCode(code: string, category: string): string[] {
  // Normalize category to lowercase for comparison
  const normalizedCategory = category.toLowerCase();
  const tags: string[] = [];
  const lowerCode = code.toLowerCase();
  
  // Add category if it's a valid tag (normalized)
  if (normalizedCategory && normalizedCategory.trim()) {
    tags.push(normalizedCategory);
  }
  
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

  // Check if code contains any of these tags (case-insensitive duplicate check)
  commonTags.forEach((tag) => {
    const tagLower = tag.toLowerCase();
    // Check if tag is already in the list (case-insensitive)
    const alreadyExists = tags.some(existingTag => existingTag.toLowerCase() === tagLower);
    if (lowerCode.includes(tag) && !alreadyExists) {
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
            
            // Debug: Log first few lines to check if code is being read
            const firstLines = code.split('\n').slice(0, 5).join('\n');
            console.log(`[DSA API] Processing ${file.name}, first lines:`, firstLines);
            
            const title = parseProblemName(file.name);
            const language = file.name.split(".").pop()?.toLowerCase() || "cpp";
            const difficulty = extractDifficulty(code, file.name);
            const tags = extractTagsFromCode(code, category.name);
            const problemUrl = extractProblemUrl(code);
            const platform = problemUrl ? identifyPlatform(problemUrl) : "GitHub";

            problems.push({
              id: problemId.toString(),
              title,
              difficulty,
              category: category.name,
              tags,
              description: `**Problem:** ${title}\n\n**Category:** ${category.name}\n\n**Solution:**\n\nThis solution is implemented in ${language.toUpperCase()}.\n\n**Approach:**\n\nCheck the code below for the implementation details.`,
              code: code,
              language: language === "cpp" ? "cpp" : language === "py" ? "python" : language === "java" ? "java" : "javascript",
              platform: platform,
              link: file.html_url,
              problemUrl: problemUrl || undefined,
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
    
    // If rate limited and we have cache, return cached data
    if (error instanceof Error && error.message.includes("rate limit")) {
      if (problemsCache && problemsCache.length > 0) {
        console.log("[DSA API] Rate limited, returning cached data");
        return problemsCache;
      }
      throw new Error("GitHub API rate limit exceeded. Please add GITHUB_TOKEN to your environment variables for higher limits, or wait an hour.");
    }
    
    // Return cached data if available, otherwise empty array
    return problemsCache || [];
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const forceRefresh = searchParams.get("refresh") === "true";
    const streamMode = searchParams.get("stream") === "true";

    if (forceRefresh) {
      problemsCache = null;
      cacheTimestamp = 0;
    }

    // If cache is valid, return cached results directly
    if (problemsCache && Date.now() - cacheTimestamp < CACHE_DURATION) {
      if (streamMode) {
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          start(controller) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "batch",
                  problems: problemsCache,
                })}\n\n`
              )
            );
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "done",
                  total: problemsCache?.length ?? 0,
                })}\n\n`
              )
            );
            controller.close();
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
          },
        });
      }

      return NextResponse.json(problemsCache, {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      });
    }

    // Stream mode for real-time progressive loading
    if (streamMode) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          try {
            const accumulatedProblems: any[] = [];
            let problemId = 1;

            const rootContents = await fetchFromGitHub();
            const categories = rootContents.filter((item) => item.type === "dir");

            for (const category of categories) {
              if (category.name === ".git" || category.name === ".github") continue;

              try {
                const categoryFiles = await fetchFromGitHub(category.path);
                const codeFiles = categoryFiles.filter(
                  (file) =>
                    file.type === "file" &&
                    /\.(cpp|java|py|js|ts)$/i.test(file.name)
                );

                const categoryProblems: any[] = [];
                for (const file of codeFiles) {
                  try {
                    const code = await fetchFileContent(file);
                    const firstLines = code.split("\n").slice(0, 5).join("\n");
                    console.log(
                      `[DSA API] Processing ${file.name}, first lines:`,
                      firstLines
                    );

                    const title = parseProblemName(file.name);
                    const language =
                      file.name.split(".").pop()?.toLowerCase() || "cpp";
                    const difficulty = extractDifficulty(code, file.name);
                    const tags = extractTagsFromCode(code, category.name);
                    const problemUrl = extractProblemUrl(code);
                    const platform = problemUrl
                      ? identifyPlatform(problemUrl)
                      : "GitHub";

                    const problem = {
                      id: problemId.toString(),
                      title,
                      difficulty,
                      category: category.name,
                      tags,
                      description: `**Problem:** ${title}\n\n**Category:** ${category.name}\n\n**Solution:**\n\nThis solution is implemented in ${language.toUpperCase()}.\n\n**Approach:**\n\nCheck the code below for the implementation details.`,
                      code: code,
                      language:
                        language === "cpp"
                          ? "cpp"
                          : language === "py"
                            ? "python"
                            : language === "java"
                              ? "java"
                              : "javascript",
                      platform: platform,
                      link: file.html_url,
                      problemUrl: problemUrl || undefined,
                    };

                    problemId++;
                    categoryProblems.push(problem);
                    accumulatedProblems.push(problem);
                  } catch (error) {
                    console.error(`Error processing file ${file.name}:`, error);
                  }
                }

                if (categoryProblems.length > 0) {
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({
                        type: "batch",
                        problems: categoryProblems,
                      })}\n\n`
                    )
                  );
                }
              } catch (error) {
                console.error(`Error fetching category ${category.name}:`, error);
              }
            }

            problemsCache = accumulatedProblems;
            cacheTimestamp = Date.now();

            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "done",
                  total: accumulatedProblems.length,
                })}\n\n`
              )
            );
            controller.close();
          } catch (streamError) {
            console.error("Stream processing error:", streamError);
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "error",
                  message:
                    streamError instanceof Error
                      ? streamError.message
                      : "Failed to fetch problems",
                })}\n\n`
              )
            );
            controller.close();
          }
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        },
      });
    }

    const problems = await fetchProblems();
    return NextResponse.json(problems, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    });
  } catch (error) {
    console.error("API Error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Failed to fetch DSA problems";

    return NextResponse.json(
      {
        error: errorMessage,
        message: errorMessage.includes("rate limit")
          ? "GitHub API rate limit exceeded. Please add GITHUB_TOKEN environment variable or wait before retrying."
          : "Failed to fetch DSA problems",
      },
      { status: 500 }
    );
  }
}
