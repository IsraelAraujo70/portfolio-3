"use client";

import { useState, type ReactNode } from "react";
import { DesktopWallpaper } from "@/components/macos/desktop-wallpaper";
import { StatusBar } from "./status-bar";
import { HomeScreen, type AppId, type AppLaunch } from "./home-screen";
import { HomeIndicator } from "./home-indicator";
import { AppFrame } from "./app-frame";

const GRADIENTS: Record<AppId, string> = {
  portfolio: "from-[#0c1626] to-[#08101c]",
  terminal: "from-[#0a101b] to-[#050810]",
  chat: "from-[#0c1626] to-[#08101c]",
  notes: "from-[#fdf8e6] to-[#f8efc8]",
};

interface LoadedApp {
  id: AppId;
  render: () => ReactNode;
}

export function IOS() {
  const [open, setOpen] = useState<AppLaunch | null>(null);
  const [loadedApp, setLoadedApp] = useState<LoadedApp | null>(null);

  const close = () => setOpen(null);

  const launch = async (target: AppLaunch) => {
    setOpen(target);
    setLoadedApp(null);

    if (target.id === "portfolio") {
      const { PortfolioApp } = await import("./apps/portfolio-app");
      setLoadedApp({
        id: target.id,
        render: () => (
          <PortfolioApp
            onClose={close}
            onOpenChat={() => void launch({ id: "chat", source: "grid" })}
          />
        ),
      });
      return;
    }

    if (target.id === "terminal") {
      const { TerminalApp } = await import("./apps/terminal-app");
      setLoadedApp({
        id: target.id,
        render: () => <TerminalApp onClose={close} />,
      });
      return;
    }

    if (target.id === "chat") {
      const { ChatApp } = await import("./apps/chat-app");
      setLoadedApp({ id: target.id, render: () => <ChatApp onClose={close} /> });
      return;
    }

    const { NotesApp } = await import("./apps/notes-app");
    setLoadedApp({ id: target.id, render: () => <NotesApp onClose={close} /> });
  };

  return (
    <div className="ios-viewport-stage ios-shell">
      <div className="ios-device-frame">
        <div className="ios-hardware-buttons" aria-hidden="true">
          <span className="ios-btn-action" />
          <span className="ios-btn-vol-up" />
          <span className="ios-btn-vol-down" />
          <span className="ios-btn-power" />
        </div>

        <div className="ios-device-shell">
          <DesktopWallpaper contained />
          <HomeScreen onLaunch={(target) => void launch(target)} />

          {open && (
            <AppFrame gradient={GRADIENTS[open.id]}>
              {loadedApp?.id === open.id ? (
                loadedApp.render()
              ) : (
                <div className="h-full w-full flex items-center justify-center text-white/75 text-sm">
                  Opening…
                </div>
              )}
            </AppFrame>
          )}

          <StatusBar appOpen={!!open} lightSurface={open?.id === "notes"} />
          <HomeIndicator
            appOpen={!!open}
            lightSurface={open?.id === "notes"}
            onClose={close}
          />
        </div>
      </div>
    </div>
  );
}
