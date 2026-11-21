"use client";

import { type ReactNode, type CSSProperties } from "react";
import { motion } from "framer-motion";

interface WindowChromeProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  toolbarActions?: ReactNode;
  children: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onFocus?: () => void;
  dragHandleProps?: Record<string, unknown>;
  sidebar?: ReactNode;
  className?: string;
  dark?: boolean;
  style?: CSSProperties;
}

function TrafficLights({
  title,
  onClose,
  onMinimize,
  onMaximize,
}: {
  title: string;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
}) {
  return (
    <div className="mac-traffic-lights" onPointerDown={(e) => e.stopPropagation()}>
      <button
        type="button"
        aria-label={`Close ${title}`}
        onClick={onClose}
        className="bg-[#ff5f57]"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="m3 3 6 6m0-6-6 6" stroke="#6b1310" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={`Minimize ${title}`}
        onClick={onMinimize}
        className="bg-[#febc2e]"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 6h7" stroke="#825309" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={`Toggle fullscreen ${title}`}
        onClick={onMaximize}
        className="bg-[#28c840]"
      >
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="M2.5 5V2.5H5m4.5 4.5v2.5H7M2.5 2.5 5 5m4.5 4.5L7 7"
            stroke="#0b6220"
            fill="none"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}

/** Shared macOS Tahoe Liquid Glass frame; window movement and visibility are owned by Desktop. */
export function WindowChrome({
  title,
  subtitle,
  icon,
  toolbarActions,
  children,
  isOpen = true,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  dragHandleProps,
  sidebar,
  className = "",
  dark = false,
  style,
}: WindowChromeProps) {
  if (!isOpen) return null;

  if (sidebar) {
    return (
      <motion.div
        data-window
        role="region"
        aria-label={title}
        style={style}
        className={`mac-window mac-window-with-sidebar ${dark ? "mac-window-dark" : ""} ${className}`}
        onPointerDown={onFocus}
      >
        <aside className="mac-tahoe-sidebar-shell">
          <div className="mac-tahoe-sidebar-top" {...dragHandleProps}>
            <TrafficLights
              title={title}
              onClose={onClose}
              onMinimize={onMinimize}
              onMaximize={onMaximize}
            />
          </div>
          {sidebar}
        </aside>

        <div className="mac-tahoe-main-shell">
          <div className="mac-tahoe-toolbar" {...dragHandleProps}>
            <div className="mac-tahoe-path-pill">
              {icon}
              <span className="truncate">{title}</span>
              {subtitle && (
                <>
                  <span className="text-white/30" aria-hidden="true">/</span>
                  <span className="truncate font-normal text-white/65">{subtitle}</span>
                </>
              )}
            </div>
            {toolbarActions && (
              <div
                className="mac-tahoe-toolbar-actions"
                onPointerDown={(e) => e.stopPropagation()}
              >
                {toolbarActions}
              </div>
            )}
          </div>
          <div className="mac-window-content">{children}</div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      data-window
      role="region"
      aria-label={title}
      style={style}
      className={`mac-window ${dark ? "mac-window-dark" : ""} ${className}`}
      onPointerDown={onFocus}
    >
      <div className="mac-titlebar" {...dragHandleProps}>
        <TrafficLights
          title={title}
          onClose={onClose}
          onMinimize={onMinimize}
          onMaximize={onMaximize}
        />
        <div className="mac-title">
          {icon}
          <span>{title}</span>
        </div>
        <div className="mac-titlebar-spacer">{toolbarActions}</div>
      </div>
      <div className="mac-window-body">
        <div className="mac-window-content">{children}</div>
      </div>
    </motion.div>
  );
}
