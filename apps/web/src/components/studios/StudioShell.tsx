"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth, UserButton, useUser } from "@clerk/nextjs";
import { apiFetchV2 } from "@/lib/v2-api";
import { DOT_COLORS, DotTone } from "./studioData";

export interface ActiveWorkspaceState {
  id: string | null;
  name: string;
  domain: string;
  letter: string;
  isLocalBusiness: boolean;
}

const WorkspaceContext = createContext<ActiveWorkspaceState>({
  id: null,
  name: "Acme Corp",
  domain: "acme-corp.com",
  letter: "A",
  isLocalBusiness: false,
});

export function useActiveWorkspace() {
  return useContext(WorkspaceContext);
}

export function SignalBars({ level }: { level: 1 | 2 | 3 | 4 | 5 }) {
  const color = level <= 2 ? "#10B981" : level === 3 ? "#F59E0B" : "#F43F5E";
  return (
    <span className="inline-flex items-end gap-[2px]">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            width: 3,
            height: 4 + i * 2,
            borderRadius: 1,
            background: i <= level ? color : "#232936",
          }}
        />
      ))}
    </span>
  );
}

export function StatusDot({
  tone,
  children,
  mono,
  textClass = "",
}: {
  tone: DotTone;
  children: React.ReactNode;
  mono?: boolean;
  textClass?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[6px] whitespace-nowrap text-[12px] font-medium text-[#E2E8F0] ${
        mono ? "s-mono" : ""
      } ${textClass}`}
    >
      <span className="studios-dot" style={{ background: DOT_COLORS[tone] }} />
      {children}
    </span>
  );
}

const STUDIO_NAV = [
  { key: "intel", label: "Intelligence", href: "/studios" },
  { key: "audit", label: "Audit & Studio", href: "/studios/audit" },
  { key: "exec", label: "Execution Inbox", href: "/studios/execution", badge: "14" },
  { key: "track", label: "Tracking & GEO", href: "/studios/tracking" },
] as const;

function NavIcon({ id }: { id: string }) {
  const common = {
    width: 15,
    height: 15,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
  };
  if (id === "intel")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3" />
      </svg>
    );
  if (id === "audit")
    return (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    );
  if (id === "exec")
    return (
      <svg {...common}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  return (
    <svg {...common}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

export function ChevronDown() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function SearchIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function StudioShell({
  activeStudio,
  children,
}: {
  activeStudio: "intel" | "audit" | "exec" | "track";
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { getToken, isSignedIn } = useAuth();
  const { user } = useUser();

  const [cmdOpen, setCmdOpen] = useState(false);
  const [wsOpen, setWsOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [workspaces, setWorkspaces] = useState<ActiveWorkspaceState[]>([
    { id: null, name: "Acme Corp", domain: "acme-corp.com", letter: "A", isLocalBusiness: false },
  ]);
  const [workspace, setWorkspace] = useState<ActiveWorkspaceState>({
    id: null,
    name: "Acme Corp",
    domain: "acme-corp.com",
    letter: "A",
    isLocalBusiness: false,
  });

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("revolus_theme");
    if (savedTheme === "light") setLightMode(true);
  }, []);

  useEffect(() => {
    if (!isSignedIn) return;
    let active = true;
    (async () => {
      try {
        const token = await getToken();
        const data = await apiFetchV2<{
          activeWorkspaceId: string;
          workspaces: Array<{
            id: string;
            name: string;
            customDomain?: string | null;
            isLocalBusiness?: boolean;
            sites?: Array<{ domain: string; isLocalBusiness: boolean }>;
          }>;
        }>("/api/v1/workspaces", token);

        if (!active || !data?.workspaces?.length) return;

        const mapped: ActiveWorkspaceState[] = data.workspaces.map((ws) => {
          const dom = ws.sites?.[0]?.domain || ws.customDomain || "unconfigured.site";
          return {
            id: ws.id,
            name: ws.name,
            domain: dom,
            letter: ws.name.charAt(0).toUpperCase() || "R",
            isLocalBusiness: Boolean(ws.isLocalBusiness || ws.sites?.[0]?.isLocalBusiness),
          };
        });
        setWorkspaces(mapped);

        const savedId = window.localStorage.getItem("revolus_active_workspace_id");
        const matched = mapped.find((w) => w.id === savedId) || mapped.find((w) => w.id === data.activeWorkspaceId) || mapped[0];
        if (matched) setWorkspace(matched);
      } catch {
        // Keep graceful fallback when API is offline
      }
    })();
    return () => {
      active = false;
    };
  }, [isSignedIn, getToken]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setWsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleLightMode = () => {
    const next = !lightMode;
    setLightMode(next);
    window.localStorage.setItem("revolus_theme", next ? "light" : "dark");
  };

  const commands = [
    { label: "Studio 1 · Market Overview", href: "/studios?tab=overview", tag: "Intelligence" },
    { label: "Studio 1 · Keyword Research Lab", href: "/studios?tab=keywords", tag: "Intelligence" },
    { label: "Studio 1 · Paid Ads & Link Prospector", href: "/studios?tab=ads", tag: "Intelligence" },
    { label: "Studio 2 · Live Content Studio & 463 Checks", href: "/studios/audit", tag: "Audit & Studio" },
    { label: "Studio 3 · Autonomous Execution Inbox", href: "/studios/execution", tag: "Execution" },
    { label: "Studio 4 · Rank Velocity & GEO Matrix", href: "/studios/tracking", tag: "Tracking & GEO" },
    { label: "Workspace · Onboarding & New Site", href: "/onboarding", tag: "Setup" },
  ].filter((c) => c.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <WorkspaceContext.Provider value={workspace}>
      <div className={`studios-root ${lightMode ? "studios-light" : ""}`}>
        <aside className={`studios-sidebar ${collapsed ? "collapsed" : ""}`}>
          <div className="studios-brand">
            <div className="studios-brand-left">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#141822" stroke="#5E6AD2" strokeWidth="1.5" />
                <path
                  d="M8 16V8H13C14.65 8 16 9.35 16 11C16 12.65 14.65 14 13 14H8M12.5 14L16 17"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="studios-brand-name studios-collapse-hide">Revolus</span>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="studios-brand-ver s-mono cursor-pointer"
            >
              {collapsed ? "»" : "v2.0"}
            </button>
          </div>

          <div className="relative studios-collapse-hide">
            <button type="button" onClick={() => setWsOpen((v) => !v)} className="studios-ws-btn">
              <div className="flex items-center gap-[8px] min-w-0">
                <div className="studios-ws-dot">{workspace.letter}</div>
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-semibold text-[#F8FAFC] leading-[1.2]">
                    {workspace.name}
                  </div>
                  <div className="truncate text-[10.5px] text-[#64748B] s-mono">{workspace.domain}</div>
                </div>
              </div>
              <ChevronDown />
            </button>

            {wsOpen && (
              <div className="absolute left-0 right-0 top-[46px] z-30 rounded-lg border border-[#242A38] bg-[#101319] p-1.5 shadow-xl">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id || ws.domain}
                    type="button"
                    onClick={() => {
                      setWorkspace(ws);
                      if (ws.id) window.localStorage.setItem("revolus_active_workspace_id", ws.id);
                      setWsOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] text-[#CBD5E1] hover:bg-[#161B26]"
                  >
                    <span className="studios-ws-dot">{ws.letter}</span>
                    <div className="min-w-0">
                      <div className="font-medium text-white truncate">{ws.name}</div>
                      <div className="text-[10px] text-[#64748B] s-mono">{ws.domain}</div>
                    </div>
                  </button>
                ))}
                <Link
                  href="/onboarding"
                  className="mt-1 block rounded-md border-t border-[#1E2430] px-2 py-1.5 text-[11px] font-medium text-[#94A3B8] hover:text-white"
                >
                  + Add Site / Onboarding
                </Link>
              </div>
            )}
          </div>

          <button type="button" onClick={() => setCmdOpen(true)} className="studios-cmd-btn studios-collapse-hide">
            <span className="flex items-center gap-[6px]">
              <SearchIcon /> Ask AI or jump...
            </span>
            <span className="studios-kbd s-mono">⌘K</span>
          </button>

          <div className="studios-nav-label studios-collapse-hide">Studios</div>
          <div className="flex flex-col gap-[2px]">
            {STUDIO_NAV.map((item) => {
              const active =
                item.key === activeStudio ||
                (item.href !== "/studios" && pathname?.startsWith(item.href));
              return (
                <Link key={item.key} href={item.href} className={`studios-nav-item ${active ? "active" : ""}`}>
                  <div className="flex items-center gap-[9px]" style={{ color: active ? "#FFFFFF" : "#94A3B8" }}>
                    <NavIcon id={item.key} />
                    <span className="studios-collapse-hide">{item.label}</span>
                  </div>
                  {"badge" in item && item.badge && (
                    <span className="studios-nav-count s-num studios-collapse-hide">{item.badge}</span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex-1" />
          <div className="studios-nav-label studios-collapse-hide">Workspace</div>
          <div className="flex flex-col gap-[2px]">
            <Link href="/studios/tracking?tab=reports" className="studios-nav-item">
              <div className="flex items-center gap-[9px]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <span className="studios-collapse-hide">Reports &amp; Portal</span>
              </div>
            </Link>
            <button type="button" onClick={toggleLightMode} className="studios-nav-item text-left">
              <div className="flex items-center gap-[9px]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
                </svg>
                <span className="studios-collapse-hide">{lightMode ? "Obsidian Dark" : "Light Mode"}</span>
              </div>
            </button>
            <Link href="/studios/execution?tab=platforms" className="studios-nav-item">
              <div className="flex items-center gap-[9px]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <span className="studios-collapse-hide">Settings &amp; Integrations</span>
              </div>
            </Link>
          </div>

          <div className="my-[10px] h-[1px] bg-[#1A1F29]" />
          <div className="flex items-center gap-[9px] px-[8px] pt-[2px]">
            <UserButton />
            <div className="studios-collapse-hide min-w-0">
              <div className="truncate text-[12px] font-semibold leading-[1.2] text-[#F1F5F9]">
                {user?.fullName || user?.primaryEmailAddress?.emailAddress || "Workspace User"}
              </div>
              <div className="text-[10.5px] text-[#64748B]">Authenticated</div>
            </div>
          </div>
        </aside>

        <main className="studios-main">{children}</main>

        {cmdOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 pt-24 backdrop-blur-xs"
            onClick={() => setCmdOpen(false)}
          >
            <div
              className="w-full max-w-lg overflow-hidden rounded-[10px] border border-[#242A38] bg-[#101319] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 border-b border-[#1E2430] px-4 py-3">
                <SearchIcon size={15} />
                <input
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Jump to a Studio, report, or workflow..."
                  className="w-full bg-transparent text-[13px] text-white outline-none placeholder:text-[#64748B]"
                />
                <span className="studios-kbd s-mono">ESC</span>
              </div>
              <div className="max-h-72 overflow-y-auto p-2">
                {commands.map((cmd) => (
                  <button
                    key={cmd.href}
                    type="button"
                    onClick={() => {
                      router.push(cmd.href);
                      setCmdOpen(false);
                      setCmdQuery("");
                    }}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-[12.5px] text-[#E2E8F0] hover:bg-[#161B26]"
                  >
                    <span>{cmd.label}</span>
                    <span className="studios-chip s-mono">{cmd.tag}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </WorkspaceContext.Provider>
  );
}
