"use client";

import { ChevronLeft } from "lucide-react";
import { TerminalContent } from "@/components/macos/terminal-content";

interface TerminalAppProps {
  onClose: () => void;
}

export function TerminalApp({ onClose }: TerminalAppProps) {
  return (
    <div
      className="h-full w-full flex flex-col"
      style={{
        paddingTop: "calc(env(safe-area-inset-top) + 52px)",
        paddingBottom: "calc(env(safe-area-inset-bottom) + 34px)",
      }}
    >
      <div className="mobile-app-title shrink-0">
        <button
          type="button"
          onClick={onClose}
          className="ios-back-pill"
          aria-label="Back to Home Screen"
        >
          <ChevronLeft size={15} />
          Home
        </button>
        <span className="font-mono text-xs">israel@portfolio: ~</span>
        <span className="w-16" />
      </div>
      <TerminalContent onExit={onClose} className="flex-1 px-2" />
    </div>
  );
}
