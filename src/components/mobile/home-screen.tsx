"use client";

import Image from "next/image";
import {
  FolderOpen,
  Terminal,
  MessageCircle,
  StickyNote,
  Mail,
  Search,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import {
  GitHubIcon,
  WhatsAppIcon,
  XIcon,
  LinkedInIcon,
} from "@/components/ui/icons";
import { personalInfo } from "@/lib/resume-data";
import { AppIcon, type AppIconConfig } from "./app-icon";

export type AppId = "portfolio" | "terminal" | "chat" | "notes";
export type AppSource = "grid" | "dock";
export interface AppLaunch {
  id: AppId;
  source: AppSource;
}

interface HomeScreenProps {
  onLaunch: (target: AppLaunch) => void;
}

const ACTIONABLE: {
  id: AppId;
  label: string;
  gradient: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "portfolio",
    label: "Portfolio",
    gradient: "from-[#49b8ff] via-[#1d89fa] to-[#0b5cd6]",
    icon: <FolderOpen size={29} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
  },
  {
    id: "terminal",
    label: "Terminal",
    gradient: "from-[#334155] via-[#1b2433] to-[#0b111d]",
    icon: <Terminal size={29} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
  },
  {
    id: "chat",
    label: "AI Chat",
    gradient: "from-[#52e58e] via-[#1fc769] to-[#0f9852]",
    icon: <MessageCircle size={29} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
  },
  {
    id: "notes",
    label: "Notes",
    gradient: "from-[#ffd452] via-[#f6b11e] to-[#df8b08]",
    icon: <StickyNote size={29} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
  },
];

/** Authentic iPhone iOS 26 Liquid Glass Home Screen with profile widget, app grid, Search pill, and Dock. */
export function HomeScreen({ onLaunch }: HomeScreenProps) {
  const rowTwoLinks: AppIconConfig[] = [
    {
      id: "github",
      label: "GitHub",
      gradient: "from-[#39414f] via-[#212731] to-[#11151d]",
      icon: (
        <GitHubIcon
          width={32}
          height={32}
          className="text-white drop-shadow-sm"
        />
      ),
      href: personalInfo.github,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      gradient: "from-[#1d92d6] via-[#0a74b8] to-[#06528a]",
      icon: (
        <LinkedInIcon
          width={30}
          height={30}
          className="text-white drop-shadow-sm"
        />
      ),
      href: personalInfo.linkedin,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      gradient: "from-[#44e57f] via-[#25c460] to-[#128f4e]",
      icon: (
        <WhatsAppIcon
          width={29}
          height={29}
          className="text-white drop-shadow-sm"
        />
      ),
      href: personalInfo.whatsapp,
    },
    {
      id: "mail",
      label: "Mail",
      gradient: "from-[#5cc8ff] via-[#238df7] to-[#1164db]",
      icon: <Mail size={29} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      href: `mailto:${personalInfo.email}`,
    },
  ];

  const xLink: AppIconConfig = {
    id: "x",
    label: "X",
    gradient: "from-[#2d323b] via-[#16191f] to-[#07090d]",
    icon: <XIcon width={25} height={25} className="text-white drop-shadow-sm" />,
    href: personalInfo.x,
  };

  return (
    <div
      className="absolute inset-0 z-10 flex flex-col justify-between"
      style={{ paddingTop: "calc(env(safe-area-inset-top) + 58px)" }}
    >
      <div className="flex-1 flex flex-col gap-5 px-5 pt-2 overflow-y-auto">
        {/* 4x2 iOS 26 Liquid Glass Profile Widget */}
        <button
          type="button"
          onClick={() => onLaunch({ id: "portfolio", source: "grid" })}
          className="ios-glass-widget w-full p-4 text-left touch-manipulation active:scale-[0.98] transition-transform cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <Image
              src="/profile-picture.jpeg"
              alt={personalInfo.fullName}
              width={56}
              height={56}
              priority
              className="w-14 h-14 rounded-[16px] object-cover border border-white/30 shadow-md shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(74,222,128,0.9)]" />
                Open to remote · Brazil
              </div>
              <p className="text-[17px] font-semibold text-white tracking-[-0.025em] leading-tight mt-0.5 truncate">
                {personalInfo.name}
              </p>
              <p className="text-[12px] text-sky-100/80 truncate mt-0.5">
                {personalInfo.title}
              </p>
            </div>
            <ChevronRight size={18} className="text-white/60 shrink-0" aria-hidden="true" />
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between gap-2 text-[10.5px] text-white/80">
            <span className="truncate">{personalInfo.subtitle}</span>
            <span className="shrink-0 font-medium text-sky-200">Open Portfolio</span>
          </div>
        </button>

        {/* 4-column iOS App Icon Grid */}
        <div className="grid grid-cols-4 gap-x-4 gap-y-4">
          {ACTIONABLE.map((app) => (
            <AppIcon
              key={`grid-${app.id}`}
              id={`grid-${app.id}`}
              label={app.label}
              gradient={app.gradient}
              icon={app.icon}
              morphLayoutId={`grid-${app.id}`}
              onTap={() => onLaunch({ id: app.id, source: "grid" })}
            />
          ))}

          {rowTwoLinks.map((cfg) => (
            <AppIcon key={cfg.id} {...cfg} />
          ))}

          <AppIcon {...xLink} />

          {/* 3x1 iOS 26 Liquid Glass AI Prompt Widget balancing Row 3 */}
          <button
            type="button"
            onClick={() => onLaunch({ id: "chat", source: "grid" })}
            className="col-span-3 ios-glass-widget !rounded-[22px] px-3.5 py-2.5 self-start h-[74px] flex items-center gap-3 text-left touch-manipulation active:scale-[0.97] transition-transform cursor-pointer"
          >
            <span className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-[#38a3ff] via-[#6d74ff] to-[#a878ff] border border-white/35 flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles size={17} className="text-white" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12px] font-semibold text-white leading-tight truncate">
                Ask Israel&apos;s AI
              </span>
              <span className="block text-[10.5px] text-white/70 truncate mt-0.5">
                Projects, AWS stack &amp; experience
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* iOS 26 Spotlight Search Pill + Floating Liquid Glass Dock */}
      <div
        className="flex flex-col items-center gap-3 px-4 pt-2"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 24px)" }}
      >
        <button
          type="button"
          onClick={() => onLaunch({ id: "chat", source: "grid" })}
          className="ios-glass-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11.5px] font-medium text-white/90 touch-manipulation active:scale-95 transition-transform cursor-pointer"
        >
          <Search size={12} aria-hidden="true" />
          <span>Search</span>
        </button>

        <div className="ios-glass-dock w-full grid grid-cols-4 gap-3.5">
          {ACTIONABLE.map((app) => (
            <div key={`dock-${app.id}`} className="w-full max-w-[60px] mx-auto">
              <AppIcon
                id={`dock-${app.id}`}
                label=""
                accessibleLabel={app.label}
                gradient={app.gradient}
                icon={app.icon}
                morphLayoutId={`dock-${app.id}`}
                onTap={() => onLaunch({ id: app.id, source: "dock" })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
