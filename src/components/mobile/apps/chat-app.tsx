"use client";

import { ChevronLeft } from "lucide-react";
import { ChatContent } from "@/components/chat/chat-content";

interface ChatAppProps {
  onClose?: () => void;
}

export function ChatApp({ onClose }: ChatAppProps) {
  return (
    <div
      className="h-full w-full flex flex-col"
      style={{
        paddingTop: "calc(env(safe-area-inset-top) + 52px)",
        paddingBottom: "calc(env(safe-area-inset-bottom) + 34px)",
      }}
    >
      <div className="mobile-app-title shrink-0">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="ios-back-pill"
            aria-label="Back to Home Screen"
          >
            <ChevronLeft size={15} />
            Home
          </button>
        ) : (
          <span className="w-16" />
        )}
        <span>AI Assistant</span>
        <span className="w-16" />
      </div>
      <div className="flex-1 min-h-0">
        <ChatContent autoFocus />
      </div>
    </div>
  );
}
