import { NextResponse } from "next/server";
import * as cheerio from "cheerio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json(
      { error: "URL parameter is required" },
      { status: 400 }
    );
  }

  try {
    // Fetch the problem page
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Extract problem description based on platform
    let description = "";
    const urlLower = url.toLowerCase();

    if (urlLower.includes("geeksforgeeks.org")) {
      // GeeksforGeeks parsing
      const problemStatement = $(".problem-statement, .problems_problem_content__tVM8t, article").first();
      if (problemStatement.length) {
        // Remove unwanted elements
        problemStatement.find("script, style, .ads, .advertisement, nav, header, footer").remove();
        description = problemStatement.html() || "";
      }
    } else if (urlLower.includes("leetcode.com")) {
      // LeetCode parsing - try to find JSON data first
      const scripts = $("script").toArray();
      for (const script of scripts) {
        const scriptContent = $(script).html() || "";
        if (scriptContent.includes("questionData") || scriptContent.includes("question")) {
          const jsonMatch = scriptContent.match(/(?:questionData|question)\s*[:=]\s*({[\s\S]*?});/);
          if (jsonMatch) {
            try {
              const data = JSON.parse(jsonMatch[1]);
              description = data.content || data.contentHtml || data.question || "";
              if (description) break;
            } catch (e) {
              // Continue to next script
            }
          }
        }
      }
      
      // Fallback: try HTML parsing
      if (!description) {
        const content = $(".question-content__JfgR, .content__u3I1, [data-cy='question-content']").first();
        if (content.length) {
          content.find("script, style").remove();
          description = content.html() || "";
        }
      }
    } else if (urlLower.includes("codingninjas.com")) {
      // Coding Ninjas parsing
      const problemContent = $(".problem-statement, .problem-content, .problem-description").first();
      if (problemContent.length) {
        problemContent.find("script, style").remove();
        description = problemContent.html() || "";
      }
    } else {
      // Generic parsing - try common content selectors
      const content = $("main article, .content, .problem-statement, .problem-description, [role='main']").first();
      if (content.length) {
        content.find("script, style, nav, header, footer, .ads").remove();
        description = content.html() || "";
      }
    }

    // Clean up HTML
    if (description) {
      // Remove script and style tags (double check)
      description = description.replace(/<script[\s\S]*?<\/script>/gi, "");
      description = description.replace(/<style[\s\S]*?<\/style>/gi, "");
      // Remove comments
      description = description.replace(/<!--[\s\S]*?-->/g, "");
      // Clean up whitespace but preserve structure
      description = description.replace(/\n\s*\n/g, "\n").trim();
    }

    // If we couldn't extract description, return a message
    if (!description || description.length < 50) {
      return NextResponse.json({
        description: null,
        message: "Could not extract problem description. Please visit the link to view the problem.",
        url: url,
      });
    }

    return NextResponse.json({
      description,
      url,
    });
  } catch (error) {
    console.error("Error fetching problem details:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch problem details",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
