import type { ReactNode } from "react";

export interface AppIconConfig {
  id: string;
  label: string;
  gradient: string;
  icon: ReactNode;
  onTap?: () => void;
  href?: string;
}

interface AppIconProps extends AppIconConfig {
  morphLayoutId?: string;
  accessibleLabel?: string;
}

/** Renders an iOS 26 Liquid Glass launch tile with an accessible name even when its caption is hidden. */
export function AppIcon({
  label,
  accessibleLabel,
  gradient,
  icon,
  onTap,
  href,
}: AppIconProps) {
  const tile = (
    <div
      className={`ios-app-tile w-full aspect-square bg-gradient-to-br ${gradient} flex items-center justify-center`}
    >
      {icon}
    </div>
  );

  const labelEl = label ? (
    <span
      className="text-[11px] font-medium text-white/95 mt-1.5 text-center select-none leading-tight tracking-[-0.01em]"
      style={{ textShadow: "0 1px 3px rgba(0, 0, 0, 0.65)" }}
    >
      {label}
    </span>
  ) : null;

  if (href) {
    return (
      <a
        href={href}
        aria-label={accessibleLabel ?? label}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        className="flex flex-col items-center touch-manipulation w-full active:scale-[0.92] transition-transform"
      >
        {tile}
        {labelEl}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={accessibleLabel ?? label}
      onClick={onTap}
      className="flex flex-col items-center touch-manipulation w-full active:scale-[0.92] transition-transform cursor-pointer"
    >
      {tile}
      {labelEl}
    </button>
  );
}
