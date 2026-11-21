"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  FolderOpen,
  Terminal,
  MessageCircle,
  StickyNote,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/ui/icons";
import { personalInfo } from "@/lib/resume-data";

interface DockItemConfig {
  id: string;
  label: string;
  icon: ReactNode;
  gradient: string;
  onClick?: () => void;
  href?: string;
  separator?: boolean;
}

interface DockProps {
  onToggleTerminal: () => void;
  onToggleChat: () => void;
  onClickFinder: () => void;
  onToggleNotes: () => void;
  openWindows: string[];
}

/** macOS Tahoe Liquid Glass Dock with pure-CSS hover lift and accessible application labels. */
export function Dock({ onToggleTerminal, onToggleChat, onClickFinder, onToggleNotes, openWindows }: DockProps) {
  const items: DockItemConfig[] = [
    {
      id: "finder",
      label: "Portfolio",
      icon: <FolderOpen size={25} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      gradient: "from-[#49b8ff] via-[#1d89fa] to-[#0b5cd6]",
      onClick: onClickFinder,
    },
    {
      id: "terminal",
      label: "Terminal",
      icon: <Terminal size={25} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      gradient: "from-[#334155] via-[#1b2433] to-[#0b111d]",
      onClick: onToggleTerminal,
    },
    {
      id: "messages",
      label: "AI Assistant",
      icon: <MessageCircle size={25} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      gradient: "from-[#52e58e] via-[#1fc769] to-[#0f9852]",
      onClick: onToggleChat,
    },
    {
      id: "notes",
      label: "Sticky Notes",
      icon: <StickyNote size={25} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      gradient: "from-[#ffd452] via-[#f6b11e] to-[#df8b08]",
      onClick: onToggleNotes,
      separator: true,
    },
    {
      id: "github",
      label: "GitHub",
      icon: <GitHubIcon width={26} height={26} className="text-white drop-shadow-sm" />,
      gradient: "from-[#39414f] via-[#212731] to-[#11151d]",
      href: personalInfo.github,
    },
    {
      id: "mail",
      label: "Mail",
      icon: <Mail size={25} strokeWidth={1.9} className="text-white drop-shadow-sm" />,
      gradient: "from-[#5cc8ff] via-[#238df7] to-[#1164db]",
      href: `mailto:${personalInfo.email}`,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: <LinkedInIcon width={26} height={26} className="text-white drop-shadow-sm" />,
      gradient: "from-[#1d92d6] via-[#0a74b8] to-[#06528a]",
      href: personalInfo.linkedin,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: <WhatsAppIcon width={26} height={26} className="text-white drop-shadow-sm" />,
      gradient: "from-[#44e57f] via-[#25c460] to-[#128f4e]",
      href: personalInfo.whatsapp,
    },
    {
      id: "x",
      label: "X",
      icon: <XIcon width={23} height={23} className="text-white drop-shadow-sm" />,
      gradient: "from-[#2d323b] via-[#16191f] to-[#07090d]",
      href: personalInfo.x,
    },
  ];

  const windowIdMap: Record<string, string> = {
    finder: "finder",
    terminal: "terminal",
    messages: "chat",
  };

  return (
    <nav aria-label="Dock" className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[90]">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.24, ease: "easeOut" }}
        className="mac-dock"
      >
        {items.map((item, index) => (
          <DockItem
            key={item.id}
            item={item}
            index={index}
            isOpen={openWindows.includes(windowIdMap[item.id] ?? "")}
          />
        ))}
      </motion.div>
    </nav>
  );
}

function DockItem({
  item,
  index,
  isOpen,
}: {
  item: DockItemConfig;
  index: number;
  isOpen: boolean;
}) {
  const Wrapper = item.href ? "a" : "button";
  const wrapperProps = item.href
    ? { href: item.href, target: "_blank", rel: "noopener noreferrer" }
    : { onClick: item.onClick, type: "button" };

  return (
    <>
      {item.separator && index > 0 && (
        <div className="w-px h-8 bg-white/22 mx-1 self-center rounded-full" />
      )}
      <div className="relative flex flex-col items-center group">
        <div
          role="tooltip"
          className="mac-dock-tooltip absolute -top-10 rounded-full px-3 py-1 text-[11px] font-medium whitespace-nowrap pointer-events-none opacity-0 translate-y-1 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
        >
          {item.label}
        </div>
        <Wrapper
          {...(wrapperProps as Record<string, unknown>)}
          aria-label={item.label}
          className="block origin-bottom transition-transform duration-150 ease-out hover:scale-125 hover:-translate-y-1.5 focus-visible:scale-110 focus-visible:-translate-y-0.5 focus-visible:outline-none motion-reduce:transform-none"
        >
          <div
            className={`mac-app-icon w-12 h-12 rounded-[14px] bg-gradient-to-br ${item.gradient} flex items-center justify-center cursor-pointer`}
          >
            {item.icon}
          </div>
        </Wrapper>
        <div
          className={`w-1.5 h-1.5 rounded-full mt-1 transition-opacity duration-200 ${
            isOpen ? "bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.75)] opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </>
  );
}
