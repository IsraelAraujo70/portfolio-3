"use client";

import { ChevronLeft } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { FinderHero } from "@/components/macos/sections/finder-hero";
import { FinderAbout } from "@/components/macos/sections/finder-about";
import { FinderExperience } from "@/components/macos/sections/finder-experience";
import { FinderProjects } from "@/components/macos/sections/finder-projects";
import { FinderOpenSource } from "@/components/macos/sections/finder-opensource";
import { FinderContact } from "@/components/macos/sections/finder-contact";

interface PortfolioAppProps {
  onOpenChat: () => void;
  onClose?: () => void;
}

/** Mobile portfolio shares the desktop content inside an iOS 26 Liquid Glass app frame. */
export function PortfolioApp({ onOpenChat, onClose }: PortfolioAppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        className="portfolio-surface h-full w-full overflow-y-auto"
        style={{
          paddingTop: "calc(env(safe-area-inset-top) + 52px)",
          paddingBottom: "calc(env(safe-area-inset-bottom) + 34px)",
        }}
      >
        <div className="mobile-app-title">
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
          <span>Portfolio</span>
          <span className="w-16" />
        </div>
        <div id="finder-hero">
          <FinderHero onOpenChat={onOpenChat} />
        </div>
        <div id="finder-projects">
          <FinderProjects />
        </div>
        <div id="finder-about">
          <FinderAbout />
        </div>
        <div id="finder-experience">
          <FinderExperience />
        </div>
        <div id="finder-opensource">
          <FinderOpenSource />
        </div>
        <div id="finder-contact">
          <FinderContact />
        </div>
      </div>
    </MotionConfig>
  );
}
