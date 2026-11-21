"use client";

import { useRef } from "react";

interface HomeIndicatorProps {
  appOpen: boolean;
  lightSurface?: boolean;
  onClose: () => void;
}

export function HomeIndicator({
  appOpen,
  lightSurface = false,
  onClose,
}: HomeIndicatorProps) {
  const pointerStartY = useRef<number | null>(null);

  return (
    <div className="absolute bottom-0 left-0 right-0 z-[65] flex justify-center pointer-events-none pb-safe">
      <button
        type="button"
        aria-label="Return to home screen"
        disabled={!appOpen}
        onPointerDown={(event) => {
          pointerStartY.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          const startY = pointerStartY.current;
          pointerStartY.current = null;
          if (appOpen && startY !== null && event.clientY - startY < -40) {
            onClose();
          }
        }}
        onClick={() => appOpen && onClose()}
        className="pointer-events-auto px-12 pt-3 pb-2 touch-none cursor-pointer active:-translate-y-1 transition-transform"
      >
        <div
          className={`w-32 h-[5px] rounded-full shadow-sm ${
            lightSurface ? "bg-neutral-900/75" : "bg-white/95"
          }`}
        />
      </button>
    </div>
  );
}
