"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { StatusDot, StudioShell } from "./StudioShell";
import { DOT_COLORS, EXECUTION_QUEUE_ITEMS } from "./studioData";

type ExecTab = "inbox" | "platforms" | "outreach";

export function Studio3Execution() {
  const searchParams = useSearchParams();
  const paramTab = searchParams?.get("tab");
  const [tab, setTab] = useState<ExecTab>(
    paramTab === "platforms" || paramTab === "outreach" ? paramTab : "inbox"
  );
  const [selectedFixId, setSelectedFixId] = useState(EXECUTION_QUEUE_ITEMS[0].id);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);

  useEffect(() => {
    if (paramTab === "platforms" || paramTab === "outreach" || paramTab === "inbox") {
      setTab(paramTab);
    }
  }, [paramTab]);

  const activeFix =
    EXECUTION_QUEUE_ITEMS.find((q) => q.id === selectedFixId) || EXECUTION_QUEUE_ITEMS[0];
  const isApproved = approvedIds.includes(activeFix.id);

  return (
    <StudioShell activeStudio="exec">
      <header className="studios-topbar">
        <div className="flex h-full items-center gap-[22px]">
          <div className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em] text-white">
            Execution Inbox
          </div>
          <div className="flex h-full items-center gap-[18px]">
            <button
              type="button"
              onClick={() => setTab("inbox")}
              className={`studios-tab ${tab === "inbox" ? "active" : ""}`}
            >
              Staging Inbox (14)
            </button>
            <button
              type="button"
              onClick={() => setTab("platforms")}
              className={`studios-tab ${tab === "platforms" ? "active" : ""}`}
            >
              Connected Platforms
            </button>
            <button
              type="button"
              onClick={() => setTab("outreach")}
              className={`studios-tab ${tab === "outreach" ? "active" : ""}`}
            >
              Outreach Pipeline
            </button>
          </div>
        </div>
        <div className="flex items-center gap-[8px]">
          <span className="studios-ctrl-btn">
            <span className="studios-dot" style={{ background: "#10B981" }} />
            Snapshots 100% Ready
          </span>
          <button
            type="button"
            onClick={() => setApprovedIds(EXECUTION_QUEUE_ITEMS.map((i) => i.id))}
            className="studios-btn-white"
          >
            {approvedIds.length >= 6 ? "✓ 6 Safe Fixes Deployed" : "Deploy 6 Safe Fixes"}
          </button>
        </div>
      </header>

      <div className="studios-content">
        {/* LEVEL 1: Velocity Histogram + Safety Breakdown + Rollback Guard */}
        <div className="studios-l1-grid">
          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">14-DAY DEPLOYMENT VELOCITY</span>
              <StatusDot tone="green" textClass="text-[#34D399]">
                18.5h Dev Time Saved
              </StatusDot>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="studios-l1-val s-num">{42 + approvedIds.length}</div>
                <div className="mt-[4px] text-[11.5px] text-[#94A3B8]">
                  Patches deployed · 97.6% kept
                </div>
              </div>
              <svg width="150" height="58" viewBox="0 0 150 58">
                {[12, 18, 14, 26, 20, 34, 24, 38, 30, 44, 36, 48, 42, 54].map((h, i) => (
                  <rect
                    key={i}
                    x={i * 10.5}
                    y={58 - h}
                    width="7"
                    height={h}
                    rx="1.5"
                    fill={i >= 11 ? "#6366F1" : "#262E3F"}
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">STAGING SAFETY BREAKDOWN</span>
              <span className="s-num text-[11px] font-medium text-[#64748B]">14 Pending</span>
            </div>
            <div>
              <div className="mb-[10px] flex items-baseline gap-[8px]">
                <span className="studios-l1-val s-num">6</span>
                <span className="text-[12px] text-[#94A3B8]">
                  Tier-1 Safe (≥ 95% confidence)
                </span>
              </div>
              <div className="flex h-[12px] gap-[2px] overflow-hidden rounded-[4px]">
                <div style={{ width: "43%", background: "#10B981" }} />
                <div style={{ width: "36%", background: "#6366F1" }} />
                <div style={{ width: "21%", background: "#F59E0B" }} />
              </div>
              <div className="mt-[8px] flex justify-between text-[11px] text-[#94A3B8]">
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#10B981" }} /> Tier 1: 6
                </span>
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#6366F1" }} /> Tier 2 PR: 5
                </span>
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#F59E0B" }} /> Tier 3: 3
                </span>
              </div>
            </div>
          </div>

          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">AUTONOMOUS SAFETY &amp; ROLLBACK</span>
              <StatusDot tone="green" textClass="text-[#34D399]">
                Auto-Pilot ON
              </StatusDot>
            </div>
            <div>
              <div className="mb-[10px] flex items-baseline gap-[8px]">
                <span className="studios-l1-val s-num">100%</span>
                <span className="text-[12px] text-[#94A3B8]">SHA-256 Snapshots Active</span>
              </div>
              <div className="grid grid-cols-2 gap-[8px] text-[11px]">
                <div className="rounded-[5px] border border-[#1C2029] bg-[#0D1016] px-[9px] py-[6px]">
                  <span className="text-[#64748B]">Edge/CMS Revert:</span>{" "}
                  <strong className="s-mono text-white">~1.2s</strong>
                </div>
                <div className="rounded-[5px] border border-[#1C2029] bg-[#0D1016] px-[9px] py-[6px]">
                  <span className="text-[#64748B]">GitHub Revert PR:</span>{" "}
                  <strong className="s-mono text-white">~45s</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TAB: STAGING INBOX (Exact Match to Mockup 5) */}
        {tab === "inbox" && (
          <div className="grid flex-1 gap-[14px] lg:grid-cols-[0.86fr_1.14fr]">
            <div className="studios-card">
              <div className="studios-card-head">
                <div className="text-[13px] font-semibold text-white">Prioritized Fix Queue</div>
                <span className="text-[11px] font-medium text-[#64748B]">Sorted by Impact</span>
              </div>
              <div className="flex flex-col gap-[7px] p-[10px]">
                {EXECUTION_QUEUE_ITEMS.map((q) => {
                  const active = q.id === activeFix.id;
                  const deployed = approvedIds.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedFixId(q.id)}
                      className="w-full rounded-[7px] border px-[13px] py-[10px] text-left transition-colors"
                      style={{
                        background: active ? "#161B26" : "#0D1016",
                        borderColor: active ? "#2E374D" : "#1A1F29",
                        borderLeftWidth: 2.5,
                        borderLeftColor: active ? "#6366F1" : "transparent",
                      }}
                    >
                      <div className="mb-[4px] flex items-center justify-between">
                        <span className="inline-flex items-center gap-[6px] text-[11px] text-[#94A3B8]">
                          <span
                            className="studios-dot"
                            style={{ background: DOT_COLORS[q.dot] }}
                          />
                          {q.meta}
                        </span>
                        <span className="s-mono text-[11px] font-semibold text-[#34D399]">
                          {deployed ? "✓ Deployed" : q.impact}
                        </span>
                      </div>
                      <div className="text-[13px] font-semibold text-white">{q.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">{activeFix.title}</div>
                  <div className="s-mono mt-[2px] text-[11.5px] text-[#64748B]">
                    {activeFix.repoPath}
                  </div>
                </div>
                <div className="flex gap-[8px]">
                  <span className="studios-btn-outline">Preview Live</span>
                  <button
                    type="button"
                    onClick={() =>
                      setApprovedIds((prev) =>
                        prev.includes(activeFix.id) ? prev : [...prev, activeFix.id]
                      )
                    }
                    className="studios-btn-indigo"
                  >
                    {isApproved ? "✓ PR Opened" : "Approve & Open PR"}
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-[12px] px-[16px] py-[14px]">
                <div className="grid grid-cols-2 gap-[10px]">
                  <div className="rounded-[7px] border border-[#1E2430] bg-[#0D1016] px-[13px] py-[11px]">
                    <div className="s-mono mb-[5px] text-[10px] font-semibold text-[#FB7185]">
                      BEFORE · PLAIN LISTING
                    </div>
                    <div className="text-[13px] font-semibold text-[#60A5FA]">
                      {activeFix.beforeTitle}
                    </div>
                    <div className="mt-[3px] text-[11.5px] text-[#94A3B8]">
                      {activeFix.beforeDesc}
                    </div>
                  </div>
                  <div
                    className="rounded-[7px] border border-[#1E2430] bg-[#0D1016] px-[13px] py-[11px]"
                    style={{ borderLeftWidth: 2.5, borderLeftColor: "#10B981" }}
                  >
                    <div className="s-mono mb-[5px] text-[10px] font-semibold text-[#34D399]">
                      AFTER · EXPANDED FAQ + GEO
                    </div>
                    <div className="text-[13px] font-semibold text-[#60A5FA]">
                      {activeFix.beforeTitle}
                    </div>
                    <div className="mt-[4px] border-t border-[#1A1F29] pt-[4px] text-[11px] text-[#CBD5E1]">
                      {activeFix.afterLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Line-Numbered GitHub Code Diff */}
                <div className="flex flex-1 flex-col overflow-hidden rounded-[7px] border border-[#1E2430] bg-[#080A0D]">
                  <div className="flex justify-between border-b border-[#1A1F29] bg-[#10131A] px-[12px] py-[7px] text-[11px]">
                    <span className="s-mono text-[#CBD5E1]">{activeFix.file}</span>
                    <StatusDot tone="green" textClass="text-[11px] text-[#34D399]">
                      Schema.org AST Validated
                    </StatusDot>
                  </div>
                  <div className="s-mono flex-1 overflow-x-auto text-[11.5px] leading-[1.72]">
                    {activeFix.diff.map((l) => (
                      <div
                        key={l.ln}
                        className="flex"
                        style={{
                          background:
                            l.t === "del"
                              ? "rgba(244,63,94,0.09)"
                              : l.t === "add"
                              ? "rgba(16,185,129,0.08)"
                              : "transparent",
                        }}
                      >
                        <span className="w-[36px] shrink-0 select-none border-r border-[#1A1F29] pr-[10px] text-right text-[#475569]">
                          {l.ln}
                        </span>
                        <span
                          className="whitespace-pre pl-[12px]"
                          style={{
                            color:
                              l.t === "del"
                                ? "#FDA4AF"
                                : l.t === "add"
                                ? "#6EE7B7"
                                : "#94A3B8",
                          }}
                        >
                          {l.c}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-[#1A1F29] bg-[#10131A] px-[12px] py-[8px] text-[11px] text-[#94A3B8]">
                    <span className="inline-flex items-center gap-[6px]">
                      <span className="studios-dot" style={{ background: "#10B981" }} />
                      Rich Results Lint Passed · Zero Breaking DOM Changes
                    </span>
                    <span className="s-mono">SHA-256: 8f3b...d91a</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "platforms" && (
          <div className="studios-card flex-1 p-5">
            <div className="mb-4 text-[14px] font-semibold text-white">
              Connected Autonomous Execution Adapters
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { name: "GitHub Octokit App", desc: "github.com/acme/web · PR Auto-Staging", tone: "green" as const, status: "Connected" },
                { name: "Cloudflare Workers + KV", desc: "<15ms Edge HTMLRewriter & 301s", tone: "green" as const, status: "Live on 14 POPs" },
                { name: "WordPress / Shopify / Webflow", desc: "REST & GraphQL CMS Headless Sync", tone: "sky" as const, status: "OAuth Verified" },
              ].map((p) => (
                <div key={p.name} className="rounded-[8px] border border-[#1E2430] bg-[#0D1016] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white text-[13px]">{p.name}</span>
                    <StatusDot tone={p.tone}>{p.status}</StatusDot>
                  </div>
                  <p className="mt-2 text-[12px] text-[#94A3B8]">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "outreach" && (
          <div className="studios-card flex-1">
            <div className="studios-card-head">
              <div>
                <div className="text-[13px] font-semibold text-white">
                  Backlink Reclamation &amp; Outreach Sequence
                </div>
                <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                  Automated sequences synced with Studio 1 Link Prospector
                </div>
              </div>
              <span className="studios-chip s-mono">18 Active Threads</span>
            </div>
            <table className="studios-table">
              <thead>
                <tr>
                  <th>Target Domain</th>
                  <th>DR</th>
                  <th>Pitch Type</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { dom: "techcrunch.com", dr: "92", type: "Broken 404 Replacement", tone: "green" as const, status: "Replied · Reviewing" },
                  { dom: "searchengineland.com", dr: "88", type: "Unlinked Brand Mention", tone: "sky" as const, status: "Follow-up #1 Scheduled" },
                  { dom: "moz.com", dr: "89", type: "Original Research Citation", tone: "amber" as const, status: "In Outreach" },
                ].map((o) => (
                  <tr key={o.dom}>
                    <td className="s-mono font-medium text-white">{o.dom}</td>
                    <td className="s-mono">{o.dr}</td>
                    <td>{o.type}</td>
                    <td>
                      <StatusDot tone={o.tone}>{o.status}</StatusDot>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StudioShell>
  );
}
