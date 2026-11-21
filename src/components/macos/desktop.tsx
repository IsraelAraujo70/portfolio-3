"use client";

import {
  useReducer,
  useEffect,
  useCallback,
  useMemo,
  useState,
  useRef,
} from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import { DesktopWallpaper } from "./desktop-wallpaper";
import { FinderWindow } from "./finder-window";
import { Dock } from "./dock";
import { MenuBar } from "./menu-bar";
import { desktopBounds, fitToDesktop } from "./desktop-geometry";
import { useDrag } from "@/hooks/use-drag";
import { useResize } from "@/hooks/use-resize";
import { personalInfo, projects } from "@/lib/resume-data";
import { navigationResult, parsePortfolioAction, type NavigatePortfolio, type NavigationRequest, type NavigationResult } from "@/lib/portfolio-navigation";
import { Sparkles, Terminal as TerminalIcon, StickyNote as StickyNoteIcon } from "lucide-react";

const TerminalWindow = dynamic(
  () => import("./terminal-window").then((module) => module.TerminalWindow),
  { ssr: false },
);
const ChatWindow = dynamic(
  () => import("./chat-window").then((module) => module.ChatWindow),
  { ssr: false },
);
const StickyNotesLayer = dynamic(
  () => import("./sticky-notes").then((module) => module.StickyNotesLayer),
  { ssr: false },
);
const StickyNoteForm = dynamic(
  () => import("./sticky-notes").then((module) => module.StickyNoteForm),
  { ssr: false },
);

type WindowId = "finder" | "terminal" | "chat";

interface WindowState {
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { w: number; h: number };
  preMaximize: {
    position: { x: number; y: number };
    size: { w: number; h: number };
  } | null;
  zIndex: number;
}

interface State {
  windows: Record<WindowId, WindowState>;
  nextZ: number;
}

type Action =
  | { type: "OPEN"; id: WindowId }
  | { type: "CLOSE"; id: WindowId }
  | { type: "MINIMIZE"; id: WindowId }
  | { type: "RESTORE"; id: WindowId }
  | { type: "FOCUS"; id: WindowId }
  | { type: "MOVE"; id: WindowId; position: { x: number; y: number } }
  | {
      type: "RESIZE";
      id: WindowId;
      rect: { x: number; y: number; w: number; h: number };
    }
  | { type: "MAXIMIZE"; id: WindowId }
  | {
      type: "SET_POSITIONS";
      positions: Record<WindowId, { x: number; y: number }>;
    }
  | { type: "FIT_VIEWPORT"; width: number; height: number }
  | { type: "SET_SIZE"; id: WindowId; size: { w: number; h: number } };

const DEFAULT_SIZES: Record<WindowId, { w: number; h: number }> = {
  finder: { w: 900, h: 700 },
  terminal: { w: 680, h: 420 },
  chat: { w: 560, h: 640 },
};

const INITIAL_STATE: State = {
  windows: {
    finder: {
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      position: { x: 80, y: 24 },
      size: DEFAULT_SIZES.finder,
      preMaximize: null,
      zIndex: 10,
    },
    terminal: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 120, y: 100 },
      size: DEFAULT_SIZES.terminal,
      preMaximize: null,
      zIndex: 11,
    },
    chat: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 600, y: 60 },
      size: DEFAULT_SIZES.chat,
      preMaximize: null,
      zIndex: 12,
    },
  },
  nextZ: 13,
};

function reducer(state: State, action: Action): State {
  if (action.type === "FIT_VIEWPORT") {
    const windows = { ...state.windows };
    for (const id of Object.keys(windows) as WindowId[]) {
      const win = windows[id];
      const rect = win.isMaximized
        ? desktopBounds(action)
        : fitToDesktop({ ...win.position, ...win.size }, action);
      windows[id] = {
        ...win,
        position: { x: rect.x, y: rect.y },
        size: { w: rect.w, h: rect.h },
      };
    }
    return { ...state, windows };
  }
  if (action.type === "SET_POSITIONS") {
    const updated = { ...state.windows };
    for (const id of Object.keys(action.positions) as WindowId[]) {
      updated[id] = { ...updated[id], position: action.positions[id] };
    }
    return { ...state, windows: updated };
  }
  if (action.type === "SET_SIZE") {
    const win = state.windows[action.id];
    return {
      ...state,
      windows: { ...state.windows, [action.id]: { ...win, size: action.size } },
    };
  }
  if (action.type === "RESIZE") {
    const win = state.windows[action.id];
    return {
      ...state,
      windows: {
        ...state.windows,
        [action.id]: {
          ...win,
          position: { x: action.rect.x, y: action.rect.y },
          size: { w: action.rect.w, h: action.rect.h },
          isMaximized: false,
          preMaximize: null,
        },
      },
    };
  }
  if (action.type === "MAXIMIZE") {
    const win = state.windows[action.id];
    const viewport = {
      width: typeof window !== "undefined" ? window.innerWidth : 1440,
      height: typeof window !== "undefined" ? window.innerHeight : 900,
    };
    if (win.isMaximized && win.preMaximize) {
      const restored = fitToDesktop(
        { ...win.preMaximize.position, ...win.preMaximize.size },
        viewport,
      );
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isMaximized: false,
            position: { x: restored.x, y: restored.y },
            size: { w: restored.w, h: restored.h },
            preMaximize: null,
            zIndex: state.nextZ,
          },
        },
        nextZ: state.nextZ + 1,
      };
    }
    const bounds = desktopBounds(viewport);
    return {
      ...state,
      windows: {
        ...state.windows,
        [action.id]: {
          ...win,
          isMaximized: true,
          preMaximize: { position: win.position, size: win.size },
          position: { x: bounds.x, y: bounds.y },
          size: { w: bounds.w, h: bounds.h },
          zIndex: state.nextZ,
        },
      },
      nextZ: state.nextZ + 1,
    };
  }

  const win = state.windows[action.id];
  switch (action.type) {
    case "OPEN":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isOpen: true,
            isMinimized: false,
            zIndex: state.nextZ,
          },
        },
        nextZ: state.nextZ + 1,
      };
    case "CLOSE":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            isOpen: false,
            isMinimized: false,
            isMaximized: false,
            preMaximize: null,
          },
        },
      };
    case "MINIMIZE":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, isMinimized: true },
        },
      };
    case "RESTORE":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, isMinimized: false, zIndex: state.nextZ },
        },
        nextZ: state.nextZ + 1,
      };
    case "FOCUS":
      if (win.zIndex === state.nextZ - 1) return state;
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, zIndex: state.nextZ },
        },
        nextZ: state.nextZ + 1,
      };
    case "MOVE":
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            position: action.position,
            isMaximized: false,
            preMaximize: null,
          },
        },
      };
    default:
      return state;
  }
}

type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const EDGE_CURSORS: Record<Edge, string> = {
  n: "ns-resize",
  s: "ns-resize",
  e: "ew-resize",
  w: "ew-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
  nw: "nwse-resize",
  se: "nwse-resize",
};

function ResizeHandles({
  rect,
  onResizeStart,
  onResizeMove,
  onResizeUp,
}: {
  rect: { x: number; y: number; w: number; h: number };
  onResizeStart: (
    e: React.PointerEvent,
    dir: Edge,
    rect: { x: number; y: number; w: number; h: number },
  ) => void;
  onResizeMove: (e: React.PointerEvent) => void;
  onResizeUp: (e: React.PointerEvent) => void;
}) {
  const edges: { edge: Edge; className: string }[] = [
    { edge: "n", className: "absolute -top-1 left-2 right-2 h-2" },
    { edge: "s", className: "absolute -bottom-1 left-2 right-2 h-2" },
    { edge: "w", className: "absolute top-2 -left-1 w-2 bottom-2" },
    { edge: "e", className: "absolute top-2 -right-1 w-2 bottom-2" },
    { edge: "nw", className: "absolute -top-1 -left-1 w-3 h-3" },
    { edge: "ne", className: "absolute -top-1 -right-1 w-3 h-3" },
    { edge: "sw", className: "absolute -bottom-1 -left-1 w-3 h-3" },
    { edge: "se", className: "absolute -bottom-1 -right-1 w-3 h-3" },
  ];

  return (
    <>
      {edges.map(({ edge, className }) => (
        <div
          key={edge}
          className={className}
          style={{ cursor: EDGE_CURSORS[edge], zIndex: 50 }}
          onPointerDown={(e) => onResizeStart(e, edge, rect)}
          onPointerMove={onResizeMove}
          onPointerUp={onResizeUp}
        />
      ))}
    </>
  );
}

function WindowWrapper({
  id,
  state,
  dispatch,
  children,
}: {
  id: WindowId;
  state: State;
  dispatch: React.Dispatch<Action>;
  children: (props: {
    onClose: () => void;
    onMinimize: () => void;
    onMaximize: () => void;
    onFocus: () => void;
    dragHandleProps: Record<string, unknown>;
    style: React.CSSProperties;
  }) => React.ReactNode;
}) {
  const win = state.windows[id];

  const onMove = useCallback(
    (pos: { x: number; y: number }) => {
      const rect = fitToDesktop(
        { ...pos, ...win.size },
        { width: window.innerWidth, height: window.innerHeight },
      );
      dispatch({ type: "MOVE", id, position: { x: rect.x, y: rect.y } });
    },
    [dispatch, id, win.size],
  );
  const onDragStart = useCallback(
    () => dispatch({ type: "FOCUS", id }),
    [dispatch, id],
  );

  const dragProps = useDrag({ onMove, onStart: onDragStart });

  const dragHandleProps = {
    onPointerDown: dragProps.onPointerDown,
    onPointerMove: dragProps.onPointerMove,
    onPointerUp: dragProps.onPointerUp,
    style: dragProps.style,
  };

  const onResize = useCallback(
    (rect: { x: number; y: number; w: number; h: number }) =>
      dispatch({
        type: "RESIZE",
        id,
        rect: fitToDesktop(rect, {
          width: window.innerWidth,
          height: window.innerHeight,
        }),
      }),
    [dispatch, id],
  );
  const onResizeStart = useCallback(
    () => dispatch({ type: "FOCUS", id }),
    [dispatch, id],
  );

  const resizeProps = useResize({
    onResize,
    onStart: onResizeStart,
    minWidth: id === "finder" ? 560 : 320,
    minHeight: 280,
  });

  if (!win.isOpen) return null;

  const wrapperStyle: React.CSSProperties = {
    left: win.position.x,
    top: win.position.y,
    width: win.size.w,
    height: win.size.h,
    zIndex: win.zIndex,
  };

  const rect = {
    x: win.position.x,
    y: win.position.y,
    w: win.size.w,
    h: win.size.h,
  };

  return (
    <AnimatePresence>
      {!win.isMinimized && (
        <motion.div
          key={id}
          initial={{ opacity: 0, scale: 0.5, y: 300 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 300 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="fixed"
          style={wrapperStyle}
        >
          {children({
            onClose: () => dispatch({ type: "CLOSE", id }),
            onMinimize: () => dispatch({ type: "MINIMIZE", id }),
            onMaximize: () => dispatch({ type: "MAXIMIZE", id }),
            onFocus: () => dispatch({ type: "FOCUS", id }),
            dragHandleProps,
            style: { width: "100%", height: "100%" },
          })}
          {!win.isMaximized && (
            <ResizeHandles
              rect={rect}
              onResizeStart={resizeProps.onPointerDown}
              onResizeMove={resizeProps.onPointerMove}
              onResizeUp={resizeProps.onPointerUp}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TahoeDesktopWidgets({
  onStartTour,
  onOpenTerminal,
  onOpenNotes,
}: {
  onStartTour: () => void;
  onOpenTerminal: () => void;
  onOpenNotes: () => void;
}) {
  const [clock, setClock] = useState({ time: "", date: "" });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock({
        time: new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now),
        date: new Intl.DateTimeFormat("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        }).format(now),
      });
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside
      aria-label="Desktop widgets"
      className="hidden xl:flex fixed top-[52px] right-6 z-[3] flex-col gap-3.5 w-[252px]"
    >
      <div className="tahoe-desktop-widget !static !w-full">
        <p className="text-[11px] font-medium text-sky-200/80 tracking-tight">
          {clock.date || "Lake Tahoe"}
        </p>
        <p
          className="text-[44px] font-light leading-none tracking-[-0.04em] text-white tabular-nums mt-1"
          suppressHydrationWarning
        >
          {clock.time || "09:41"}
        </p>
        <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-emerald-200 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
            Available remote
          </span>
          <span className="text-white/60">Brazil · BRT</span>
        </div>
      </div>

      <div className="tahoe-desktop-widget !static !w-full">
        <p className="text-[11px] font-semibold text-white/75 mb-2.5">
          Quick Launch
        </p>
        <div className="grid gap-1.5">
          <button
            type="button"
            onClick={onStartTour}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl bg-white/[0.11] hover:bg-white/[0.18] border border-white/15 text-left text-xs font-medium text-white transition-colors cursor-pointer"
          >
            <Sparkles size={14} className="text-sky-300 shrink-0" />
            <span>AI Guided Tour</span>
          </button>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/12 text-left text-xs font-medium text-white/90 transition-colors cursor-pointer"
          >
            <TerminalIcon size={14} className="text-sky-300 shrink-0" />
            <span>Interactive Shell</span>
          </button>
          <button
            type="button"
            onClick={onOpenNotes}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] border border-white/12 text-left text-xs font-medium text-white/90 transition-colors cursor-pointer"
          >
            <StickyNoteIcon size={14} className="text-amber-300 shrink-0" />
            <span>Leave a Sticky Note</span>
          </button>
        </div>
        <p className="mt-3 pt-2.5 border-t border-white/12 text-[10.5px] text-white/60 truncate">
          {personalInfo.subtitle}
        </p>
      </div>
    </aside>
  );
}

/** Coordinate the desktop windows, menu bar, and Dock. */
export function Desktop() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [tourLaunchId, setTourLaunchId] = useState<string | null>(null);
  const startTour = useCallback(() => {
    setTourLaunchId((pending) => pending ?? crypto.randomUUID());
    dispatch({ type: "OPEN", id: "chat" });
  }, []);
  const finishTourLaunch = useCallback((id: string) => {
    setTourLaunchId((pending) => pending === id ? null : pending);
  }, []);
  const notesRefetchRef = useRef<(() => void) | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const [navigation, setNavigation] = useState<NavigationRequest | null>(null);
  const pendingNavigation = useRef<{
    id: string;
    resolve: (result: NavigationResult) => void;
    reject: (error: Error) => void;
    result: NavigationResult;
    timer: ReturnType<typeof setTimeout>;
  } | null>(null);

  const completeNavigation = useCallback((id: string, success: boolean) => {
    const pending = pendingNavigation.current;
    if (!pending || pending.id !== id) return;
    clearTimeout(pending.timer);
    pendingNavigation.current = null;
    setNavigation(null);
    if (success) pending.resolve(pending.result);
    else pending.reject(new Error("Could not display this portfolio destination."));
  }, []);

  const navigatePortfolio = useCallback<NavigatePortfolio>((requested) => {
    const { type, ...input } = requested;
    const action = parsePortfolioAction(type, input, projects);
    const previous = pendingNavigation.current;
    if (previous) completeNavigation(previous.id, false);
    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      pendingNavigation.current = {
        id, resolve, reject, result: navigationResult(action, projects),
        timer: setTimeout(() => completeNavigation(id, false), 5000),
      };
      if (action.type === "showProject") setSelectedProjectId(action.projectId);
      const viewport = { width: window.innerWidth, height: window.innerHeight };
      const bounds = desktopBounds(viewport);
      // Keep the explanation beside the destination when both windows can fit.
      if (bounds.w >= 1000) {
        const chatWidth = Math.min(420, bounds.w * 0.4);
        dispatch({ type: "RESIZE", id: "finder", rect: { ...bounds, w: bounds.w - chatWidth - 16 } });
        dispatch({ type: "RESIZE", id: "chat", rect: { ...bounds, x: bounds.x + bounds.w - chatWidth, w: chatWidth } });
      }
      dispatch({ type: "OPEN", id: "finder" });
      setNavigation({ id, action });
    });
  }, [completeNavigation]);

  useEffect(() => () => {
    const pending = pendingNavigation.current;
    if (pending) {
      clearTimeout(pending.timer);
      pending.reject(new Error("Desktop closed before navigation completed."));
      pendingNavigation.current = null;
    }
  }, []);

  useEffect(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const showDesktopWidgets = vw >= 1340;
    const finderW = showDesktopWidgets
      ? Math.min(1000, vw - 340)
      : Math.min(1040, vw - 48);
    const finderH = Math.min(760, vh - 154);
    const finderX = showDesktopWidgets
      ? Math.max(32, Math.round((vw - finderW - 284) / 2))
      : Math.round((vw - finderW) / 2);
    dispatch({
      type: "SET_POSITIONS",
      positions: {
        finder: { x: finderX, y: 52 },
        terminal: { x: vw * 0.08, y: vh * 0.15 },
        chat: { x: vw - DEFAULT_SIZES.chat.w - vw * 0.05, y: vh * 0.12 },
      },
    });
    dispatch({
      type: "SET_SIZE",
      id: "finder",
      size: { w: finderW, h: finderH },
    });
    const fit = () =>
      dispatch({
        type: "FIT_VIEWPORT",
        width: window.innerWidth,
        height: window.innerHeight,
      });
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "`" && !e.ctrlKey && !e.metaKey) {
        const tag = (e.target as HTMLElement).tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        const terminal = state.windows.terminal;
        if (!terminal.isOpen) {
          dispatch({ type: "OPEN", id: "terminal" });
        } else if (terminal.isMinimized) {
          dispatch({ type: "RESTORE", id: "terminal" });
        } else {
          dispatch({ type: "CLOSE", id: "terminal" });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.windows.terminal]);

  const handleDockTerminal = useCallback(() => {
    const terminal = state.windows.terminal;
    if (!terminal.isOpen) {
      dispatch({ type: "OPEN", id: "terminal" });
    } else if (terminal.isMinimized) {
      dispatch({ type: "RESTORE", id: "terminal" });
    } else {
      dispatch({ type: "MINIMIZE", id: "terminal" });
    }
  }, [state.windows.terminal]);

  const handleDockChat = useCallback(() => {
    const chat = state.windows.chat;
    if (!chat.isOpen) {
      dispatch({ type: "OPEN", id: "chat" });
    } else if (chat.isMinimized) {
      dispatch({ type: "RESTORE", id: "chat" });
    } else {
      setTourLaunchId(null);
      dispatch({ type: "MINIMIZE", id: "chat" });
    }
  }, [state.windows.chat]);

  const handleDockFinder = useCallback(() => {
    const finder = state.windows.finder;
    if (!finder.isOpen) {
      dispatch({ type: "OPEN", id: "finder" });
    } else if (finder.isMinimized) {
      dispatch({ type: "RESTORE", id: "finder" });
    } else {
      dispatch({ type: "FOCUS", id: "finder" });
    }
  }, [state.windows.finder]);

  const openWindows = useMemo(
    () =>
      (Object.keys(state.windows) as WindowId[]).filter(
        (id) => state.windows[id].isOpen,
      ),
    [state.windows],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="mac-desktop h-screen w-screen overflow-hidden relative">
        <DesktopWallpaper />
        <MenuBar
          onOpenPortfolio={handleDockFinder}
          onOpenTerminal={() => dispatch({ type: "OPEN", id: "terminal" })}
          onOpenChat={() => dispatch({ type: "OPEN", id: "chat" })}
        />
        <TahoeDesktopWidgets
          onStartTour={startTour}
          onOpenTerminal={() => dispatch({ type: "OPEN", id: "terminal" })}
          onOpenNotes={() => setShowNoteForm(true)}
        />
        <StickyNotesLayer refetchRef={notesRefetchRef} />

        <div className="relative z-10">
          <WindowWrapper id="finder" state={state} dispatch={dispatch}>
            {({
              onClose,
              onMinimize,
              onMaximize,
              onFocus,
              dragHandleProps,
              style,
            }) => (
              <FinderWindow
                onStartTour={startTour}
                tourPreparing={tourLaunchId !== null}
                selectedProjectId={selectedProjectId}
                onSelectProject={setSelectedProjectId}
                navigation={navigation}
                onNavigationComplete={completeNavigation}
                onOpenChat={() => dispatch({ type: "OPEN", id: "chat" })}
                onOpenTerminal={() =>
                  dispatch({ type: "OPEN", id: "terminal" })
                }
                onClose={onClose}
                onMinimize={onMinimize}
                onMaximize={onMaximize}
                onFocus={onFocus}
                dragHandleProps={dragHandleProps}
                style={style}
              />
            )}
          </WindowWrapper>

          <WindowWrapper id="terminal" state={state} dispatch={dispatch}>
            {({
              onClose,
              onMinimize,
              onMaximize,
              onFocus,
              dragHandleProps,
              style,
            }) => (
              <TerminalWindow
                isOpen
                onClose={onClose}
                onMinimize={onMinimize}
                onMaximize={onMaximize}
                onFocus={onFocus}
                dragHandleProps={dragHandleProps}
                style={style}
              />
            )}
          </WindowWrapper>

          <WindowWrapper id="chat" state={state} dispatch={dispatch}>
            {({
              onClose,
              onMinimize,
              onMaximize,
              onFocus,
              dragHandleProps,
              style,
            }) => (
              <ChatWindow
                isOpen
                onNavigate={navigatePortfolio}
                tourLaunchId={tourLaunchId}
                onTourLaunchHandled={finishTourLaunch}
                onClose={() => { setTourLaunchId(null); onClose(); }}
                onMinimize={onMinimize}
                onMaximize={onMaximize}
                onFocus={onFocus}
                dragHandleProps={dragHandleProps}
                style={style}
              />
            )}
          </WindowWrapper>
        </div>

        {showNoteForm && <StickyNoteForm
          isOpen
          onClose={() => setShowNoteForm(false)}
          onNoteAdded={() => notesRefetchRef.current?.()}
        />}

        <Dock
          onToggleTerminal={handleDockTerminal}
          onToggleChat={handleDockChat}
          onClickFinder={handleDockFinder}
          onToggleNotes={() => setShowNoteForm((v) => !v)}
          openWindows={openWindows}
        />
      </div>
    </MotionConfig>
  );
}
