import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { editorContext } from "../data/editorContext";
import { editorApp } from "../data/editorApp";
import { editorStack } from "../data/editorStack";

type Token = {
  text: string;
  color: string;
};

type Tab = "app" | "context" | "stack";

const codeFiles: Record<Tab, Token[][]> = {
  app: editorApp,
  context: editorContext,
  stack: editorStack,
};

const getLineLength = (tokens: Token[]) =>
  tokens.reduce((total, token) => total + token.text.length, 0);

export default function CodeEditorHero() {
  const shouldReduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<Tab>("app");
  const [position, setPosition] = useState({
    line: 0,
    char: 0,
  });

  const codeLines = codeFiles[activeTab];

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const currentLine = codeLines[position.line];

    if (currentLine === undefined) {
      const timeout = window.setTimeout(() => {
        setPosition({ line: 0, char: 0 });
      }, 2500);

      return () => window.clearTimeout(timeout);
    }

    const lineLength = getLineLength(currentLine);

    const timeout = window.setTimeout(
      () => {
        if (position.char < lineLength) {
          setPosition((prev) => ({
            ...prev,
            char: prev.char + 1,
          }));
        } else {
          setPosition({
            line: position.line + 1,
            char: 0,
          });
        }
      },
      position.char === lineLength ? 250 : 35,
    );

    return () => window.clearTimeout(timeout);
  }, [position, codeLines, shouldReduceMotion]);

  const selectTab = (tab: Tab) => {
    setActiveTab(tab);
    setPosition({ line: 0, char: 0 });
  };

  const renderLine = (tokens: Token[], visibleChars: number) => {
    let remaining = visibleChars;

    return tokens.map((token, index) => {
      const visibleText = token.text.slice(
        0,
        Math.max(0, Math.min(token.text.length, remaining)),
      );

      remaining -= token.text.length;

      return (
        <span key={index} className={token.color}>
          {visibleText}
        </span>
      );
    });
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full overflow-hidden rounded-lg border border-white/10 bg-[#0b1020] shadow-2xl"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#151d30] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <span className="font-mono text-xs text-muted">maxsuel-portfolio</span>

        <span className="font-mono text-[10px] text-accent">React</span>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Arquivos do editor"
        className="flex border-b border-white/10 bg-[#10182a]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "app"}
          onClick={() => selectTab("app")}
          className={`cursor-pointer flex items-center gap-2 border-r border-white/10 border-t-2 px-3 py-2 transition-colors sm:px-4 ${
            activeTab === "app"
              ? "border-t-accent bg-[#0b1020]"
              : "border-t-transparent hover:bg-white/5"
          }`}
        >
          <span className="text-xs text-sky-400">TS</span>
          <span className="font-mono text-[10px] text-slate-300 sm:text-xs">
            App.tsx
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "context"}
          onClick={() => selectTab("context")}
          className={`cursor-pointer flex items-center gap-2 border-r border-white/10 border-t-2 px-3 py-2 transition-colors sm:px-4 ${
            activeTab === "context"
              ? "border-t-accent bg-[#0b1020]"
              : "border-t-transparent hover:bg-white/5"
          }`}
        >
          <span className="text-xs text-sky-400">TS</span>
          <span className="font-mono text-[10px] text-slate-300 sm:text-xs">
            ThemeContext.tsx
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "stack"}
          onClick={() => selectTab("stack")}
          className={`cursor-pointer flex items-center gap-2 border-r border-white/10 border-t-2 px-3 py-2 transition-colors sm:px-4 ${
            activeTab === "stack"
              ? "border-t-accent bg-[#0b1020]"
              : "border-t-transparent hover:bg-white/5"
          }`}
        >
          <span className="text-xs text-sky-400">TS</span>
          <span className="font-mono text-[10px] text-slate-300 sm:text-xs">
            Stack.ts
          </span>
        </button>
      </div>

      {/* Editor */}
      <div className="overflow-x-auto px-3 py-5 sm:px-5">
        <pre className="font-mono text-[10px] leading-3 sm:text-xs sm:leading-4">
          <code>
            {codeLines.map((tokens, index) => {
              const isCurrentLine = index === position.line;

              const isVisible =
                shouldReduceMotion || index < position.line || isCurrentLine;
              const visibleChars =
                shouldReduceMotion || index < position.line
                  ? getLineLength(tokens)
                  : isCurrentLine
                    ? position.char
                    : 0;

              return (
                <div
                  key={`${activeTab}-${index}`}
                  className="flex min-h-5 sm:min-h-4"
                >
                  <span className="mr-5 w-5 shrink-0 select-none text-right text-slate-600">
                    {index + 1}
                  </span>

                  <span className="whitespace-pre">
                    {isVisible && renderLine(tokens, visibleChars)}

                    {isCurrentLine && !shouldReduceMotion && (
                      <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-accent align-middle" />
                    )}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between bg-[#151d30] px-4 py-2 font-mono text-[10px] text-muted">
        <div className="flex gap-4">
          <span>TSX</span>
          <span>UTF-8</span>
        </div>

        <span>React · TypeScript</span>
      </div>
    </motion.div>
  );
}
