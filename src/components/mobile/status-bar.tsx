"use client";

import { useState, useEffect } from "react";

function useTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function CellularBars() {
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true">
      <rect x="0.5" y="7" width="2.6" height="3.8" rx="0.9" />
      <rect x="4.5" y="5" width="2.6" height="5.8" rx="0.9" />
      <rect x="8.5" y="2.8" width="2.6" height="8" rx="0.9" />
      <rect x="12.5" y="0.5" width="2.6" height="10.3" rx="0.9" />
    </svg>
  );
}

function WifiBars() {
  return (
    <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
      <path d="M1.2 4.2C4.9 0.9 11.1 0.9 14.8 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3.8 6.9C6.1 4.8 9.9 4.8 12.2 6.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="10.1" r="1.4" fill="currentColor" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="24" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
      <rect x="0.75" y="1" width="21.5" height="10" rx="3" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <rect x="2.6" y="2.7" width="16.4" height="6.6" rx="1.6" fill="currentColor" />
      <path d="M23.8 4.1v3.8c.85-.25 1.45-.95 1.45-1.9s-.6-1.65-1.45-1.9Z" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

export function StatusBar({
  appOpen = false,
  lightSurface = false,
}: {
  appOpen?: boolean;
  lightSurface?: boolean;
}) {
  const time = useTime();
  const ink = lightSurface ? "text-neutral-900" : "text-white";

  return (
    <div className="absolute top-0 left-0 right-0 z-[70] pt-safe pl-safe pr-safe pointer-events-none select-none">
      <div className={`h-[52px] grid grid-cols-[1fr_auto_1fr] items-center px-6 ${ink}`}>
        <span
          className="text-[14.5px] font-semibold tracking-[-0.02em] tabular-nums"
          suppressHydrationWarning
        >
          {time || "9:41"}
        </span>

        <div className="ios-dynamic-island" aria-hidden="true">
          {appOpen && (
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-auto ml-3 shadow-[0_0_6px_rgba(74,222,128,0.9)]" />
          )}
          <span className="ios-dynamic-island-lens" />
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <CellularBars />
          <WifiBars />
          <BatteryIcon />
        </div>
      </div>
    </div>
  );
}
