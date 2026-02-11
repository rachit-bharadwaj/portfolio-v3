"use client";

import { PrismAsync as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useEffect, useState } from "react";

interface CodeEditorProps {
  code: string;
  language: string;
}

export default function CodeEditor({ code, language }: CodeEditorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Normalize language for Prism
  const getLanguage = () => {
    const lang = language.toLowerCase();
    if (lang === "cpp" || lang === "c++") return "cpp";
    if (lang === "typescript" || lang === "ts") return "typescript";
    if (lang === "javascript" || lang === "js") return "javascript";
    if (lang === "python" || lang === "py") return "python";
    if (lang === "java") return "java";
    return "cpp"; // Default to cpp
  };

  const normalizedLanguage = getLanguage();

  if (!mounted) {
    return (
      <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-700/50 bg-[#282c34] shadow-2xl shadow-black/50 animate-pulse">
        <div className="h-full flex items-center justify-center">
          <div className="text-gray-500">Loading code...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-700/50 bg-[#282c34] shadow-2xl shadow-black/50">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-[#21252b] to-[#282c34] border-b border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm"></div>
          </div>
          <div className="h-4 w-px bg-gray-700 mx-2"></div>
          <span className="text-xs text-gray-300 font-medium capitalize tracking-wide">
            {language.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Code Content */}
      <div className="overflow-auto max-h-full">
        <SyntaxHighlighter
          language={normalizedLanguage}
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: "1.5rem",
            background: "#282c34",
            fontSize: "0.875rem",
            lineHeight: "1.75",
          }}
          showLineNumbers
          lineNumberStyle={{
            minWidth: "3em",
            paddingRight: "1.5em",
            color: "#5c6370",
            userSelect: "none",
            fontSize: "0.8125rem",
          }}
          codeTagProps={{
            style: {
              fontFamily: "'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",
            },
          }}
          PreTag="div"
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
