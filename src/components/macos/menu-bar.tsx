"use client";

import { useState, useEffect } from "react";
import { Command, ArrowUpRight, Search, Wifi } from "lucide-react";
import { personalInfo } from "@/lib/resume-data";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time className="mac-menu-clock" suppressHydrationWarning>
      {time}
    </time>
  );
}

function ControlCenterIcon() {
  return (
    <svg width="15" height="14" viewBox="0 0 16 14" fill="none" aria-hidden="true">
      <rect x="0.75" y="1" width="14.5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.2" opacity="0.88" />
      <circle cx="12.5" cy="3.5" r="1.7" fill="currentColor" />
      <rect x="0.75" y="8" width="14.5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.2" opacity="0.88" />
      <circle cx="3.5" cy="10.5" r="1.7" fill="currentColor" />
    </svg>
  );
}

function BatteryGlyph() {
  return (
    <svg width="22" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
      <rect x="0.75" y="1" width="19.5" height="10" rx="2.8" stroke="currentColor" strokeWidth="1.15" opacity="0.82" />
      <rect x="2.6" y="2.8" width="14.6" height="6.4" rx="1.4" fill="currentColor" />
      <path d="M21.8 4.2v3.6c.7-.25 1.2-.95 1.2-1.8s-.5-1.55-1.2-1.8Z" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

interface MenuBarProps {
  onOpenPortfolio: () => void;
  onOpenTerminal: () => void;
  onOpenChat: () => void;
}

/** Transparent macOS Tahoe menu bar with Liquid Glass pill controls. */
export function MenuBar({
  onOpenPortfolio,
  onOpenTerminal,
  onOpenChat,
}: MenuBarProps) {
  return (
    <header className="mac-menu-bar">
      <nav className="mac-menu-group" aria-label="Desktop applications">
        <button
          type="button"
          aria-label="Portfolio desktop home"
          onClick={onOpenPortfolio}
          className="px-2"
        >
          <Command size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="font-semibold"
          onClick={onOpenPortfolio}
        >
          Portfolio
        </button>
        <button type="button" onClick={onOpenTerminal}>
          Terminal
        </button>
        <button type="button" onClick={onOpenChat}>
          AI Assistant
        </button>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight size={11} />
        </a>
      </nav>
      <div className="mac-menu-group">
        <button
          type="button"
          aria-label="Ask AI Assistant"
          onClick={onOpenChat}
          title="Ask AI Assistant"
        >
          <Search size={13} aria-hidden="true" />
        </button>
        <span className="mac-menu-status" aria-hidden="true">
          <Wifi size={13.5} />
          <BatteryGlyph />
          <ControlCenterIcon />
        </span>
        <Clock />
      </div>
    </header>
  );
}
