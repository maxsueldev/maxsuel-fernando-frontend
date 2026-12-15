import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import { useReducedMotion } from "motion/react";
import { editorContext } from "../data/editorContext";
import { editorApp } from "../data/editorApp";
import { editorStack } from "../data/editorStack";
import type { Token } from "../interface/ITokenCodeEditor";

type Tab = "app" | "context" | "stack";

const tabs: { id: Tab; label: string }[] = [
  { id: "app", label: "App.tsx" },
  { id: "context", label: "ThemeContext.tsx" },
  { id: "stack", label: "Stack.ts" },
];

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
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches,
  );

  const [position, setPosition] = useState({
    line: 0,
    char: 0,
  });

  const codeLines = codeFiles[activeTab];

  // Detecta se o editor está em uma resolução desktop.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };

    setIsDesktop(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Efeito de digitação progressiva.
  useEffect(() => {
    if (shouldReduceMotion || !isDesktop) {
      return;
    }

    const currentLine = codeLines[position.line];

    // Reinicia a digitação após terminar o arquivo.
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
      position.char === lineLength ? 150 : 25,
    );

    return () => window.clearTimeout(timeout);
  }, [position, codeLines, shouldReduceMotion, isDesktop]);

  const selectTab = (tab: Tab) => {
    setActiveTab(tab);
    setPosition({ line: 0, char: 0 });
  };

  // Navegação por teclado entre as abas.
  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);

    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else {
      return;
    }

    event.preventDefault();

    const nextTab = tabs[nextIndex];

    selectTab(nextTab.id);

    document.getElementById(`editor-tab-${nextTab.id}`)?.focus();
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

  const showFullCode = shouldReduceMotion || !isDesktop;

  return (
    <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-bg shadow-2xl">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-surface px-4 py-3">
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
        onKeyDown={handleTabKeyDown}
        className="flex border-b border-white/10 bg-[#10182a]"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`editor-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`editor-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => selectTab(tab.id)}
            className={`flex cursor-pointer items-center gap-2 border-r border-white/10 border-t-2 px-3 py-2 transition-colors sm:px-4 ${
              activeTab === tab.id
                ? "border-t-accent bg-bg"
                : "border-t-transparent hover:bg-white/5"
            }`}
          >
            <span className="text-xs text-sky-400">TS</span>

            <span className="font-mono text-[10px] text-slate-300 sm:text-xs">
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Editor */}
      <div
        id={`editor-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`editor-tab-${activeTab}`}
        tabIndex={0}
        className="overflow-x-auto px-3 py-5 lg:h-[min(54dvh,30rem)] lg:overflow-y-auto"
      >
        <pre className="font-mono text-[10px] leading-3 sm:text-xs sm:leading-4">
          <code>
            {codeLines.map((tokens, index) => {
              const isCurrentLine = index === position.line;

              const isVisible =
                showFullCode || index < position.line || isCurrentLine;

              const visibleChars =
                showFullCode || index < position.line
                  ? getLineLength(tokens)
                  : isCurrentLine
                    ? position.char
                    : 0;

              return (
                <span
                  key={`${activeTab}-${index}`}
                  className="flex min-h-5 sm:min-h-4"
                >
                  <span className="mr-5 w-5 shrink-0 select-none text-right text-slate-600">
                    {index + 1}
                  </span>

                  <span className="whitespace-pre">
                    {isVisible && renderLine(tokens, visibleChars)}

                    {isCurrentLine && !showFullCode && (
                      <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-accent align-middle" />
                    )}
                  </span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between bg-surface px-4 py-2 font-mono text-[10px] text-muted">
        <div className="flex gap-4">
          <span>TSX</span>
          <span>UTF-8</span>
        </div>

        <span>React · TypeScript</span>
      </div>
    </div>
  );
}
