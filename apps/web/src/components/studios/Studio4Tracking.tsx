"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, StatusDot, StudioShell } from "./StudioShell";
import { GEO_MATRIX_ROWS } from "./studioData";

type TrackTab = "radar" | "social" | "reports";

export function Studio4Tracking() {
  const searchParams = useSearchParams();
  const paramTab = searchParams?.get("tab");
  const [tab, setTab] = useState<TrackTab>(
    paramTab === "social" || paramTab === "reports" ? paramTab : "radar"
  );
  const [selectedPrompt, setSelectedPrompt] = useState<(typeof GEO_MATRIX_ROWS)[0] | null>(null);

  useEffect(() => {
    if (paramTab === "social" || paramTab === "reports" || paramTab === "radar") {
      setTab(paramTab);
    }
  }, [paramTab]);

  const renderCell = (v: string) => {
    if (v === "—") {
      return (
        <span className="s-mono inline-flex h-[26px] w-[46px] items-center justify-center rounded-[4px] border border-[#191E29] bg-[#0C0F14] text-[11.5px] text-[#475569]">
          —
        </span>
      );
    }
    const dotColor = v === "#1" ? "#10B981" : v === "#2" ? "#38BDF8" : "#64748B";
    const textColor = v === "#1" ? "#FFFFFF" : "#CBD5E1";
    const bg = v === "#1" ? "#161C26" : "#11151D";
    const border = v === "#1" ? "#2A3447" : "#1D2330";
    return (
      <span
        className="s-mono inline-flex h-[26px] w-[46px] items-center justify-center gap-[5px] rounded-[4px] border text-[11.5px] font-semibold"
        style={{ background: bg, borderColor: border, color: textColor }}
      >
        <span className="h-[5px] w-[5px] rounded-full" style={{ background: dotColor }} />
        {v}
      </span>
    );
  };

  return (
    <StudioShell activeStudio="track">
      <header className="studios-topbar">
        <div className="flex h-full items-center gap-[22px]">
          <div className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em] text-white">
            Tracking &amp; GEO
          </div>
          <div className="flex h-full items-center gap-[18px]">
            <button
              type="button"
              onClick={() => setTab("radar")}
              className={`studios-tab ${tab === "radar" ? "active" : ""}`}
            >
              Rank &amp; GEO Radar
            </button>
            <button
              type="button"
              onClick={() => setTab("social")}
              className={`studios-tab ${tab === "social" ? "active" : ""}`}
            >
              Brand &amp; Social (61)
            </button>
            <button
              type="button"
              onClick={() => setTab("reports")}
              className={`studios-tab ${tab === "reports" ? "active" : ""}`}
            >
              White-Label Reports
            </button>
          </div>
        </div>
        <div className="flex items-center gap-[8px]">
          <span className="studios-ctrl-btn">
            Last 30 Days <ChevronDown />
          </span>
          <button
            type="button"
            onClick={() => setTab("reports")}
            className="studios-ctrl-btn"
          >
            Export Branded PDF
          </button>
          <button type="button" className="studios-btn-white">
            + Run AI Prompt Sweep
          </button>
        </div>
      </header>

      <div className="studios-content">
        {/* LEVEL 1: 4 Real Visual Telemetry Modules */}
        <div className="studios-l1-grid-4">
          <div className="studios-l1-card-compact">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">RANK DISTRIBUTION</span>
              <span className="text-[11px] font-medium text-[#34D399]">+4 Top-3</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="studios-l1-val s-num text-[24px]">
                  18 <span className="text-[13px] font-medium text-[#64748B]">#1–3</span>
                </div>
                <div className="mt-[3px] text-[11px] text-[#94A3B8]">48 in Top 10</div>
              </div>
              <svg width="110" height="58" viewBox="0 0 110 58">
                <rect x="4" y="20" width="20" height="24" rx="2" fill="#10B981" />
                <rect x="30" y="6" width="20" height="38" rx="2" fill="#6366F1" />
                <rect x="56" y="16" width="20" height="28" rx="2" fill="#334155" />
                <rect x="82" y="28" width="20" height="16" rx="2" fill="#1E2430" />
                <text x="14" y="55" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="s-mono">
                  1-3
                </text>
                <text x="40" y="55" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="s-mono">
                  4-10
                </text>
                <text x="66" y="55" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="s-mono">
                  11-20
                </text>
                <text x="92" y="55" textAnchor="middle" fill="#94A3B8" fontSize="8.5" className="s-mono">
                  21+
                </text>
              </svg>
            </div>
          </div>

          <div className="studios-l1-card-compact">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">GEO AI CITATION SHARE</span>
              <span className="text-[11px] font-medium text-[#38BDF8]">+9% MoM</span>
            </div>
            <div className="flex items-center gap-[12px]">
              <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0">
                <circle cx="32" cy="32" r="26" fill="none" stroke="#1E2430" strokeWidth="7" />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="7"
                  strokeDasharray="163.3"
                  strokeDashoffset="42"
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"
                />
                <text
                  x="32"
                  y="36"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                  className="s-num"
                >
                  74%
                </text>
              </svg>
              <div className="grid grid-cols-2 gap-x-[10px] gap-y-[4px] text-[10.5px] text-[#CBD5E1]">
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#10B981" }} /> GPT
                </span>
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#10B981" }} /> PPLX
                </span>
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#38BDF8" }} /> AIO
                </span>
                <span className="inline-flex items-center gap-[5px]">
                  <span className="studios-dot" style={{ background: "#F59E0B" }} /> Gem
                </span>
              </div>
            </div>
          </div>

          <div className="studios-l1-card-compact">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">GA4 ORGANIC VALUE</span>
              <span className="text-[11px] font-medium text-[#34D399]">+18.4%</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="studios-l1-val s-num text-[23px]">$142.5k</div>
                <div className="mt-[3px] text-[11px] text-[#94A3B8]">24,850 sessions</div>
              </div>
              <svg width="96" height="54" viewBox="0 0 96 54">
                {[18, 22, 26, 30, 36, 46].map((h, i) => (
                  <rect
                    key={i}
                    x={i * 16}
                    y={48 - h}
                    width="11"
                    height={h}
                    rx="1.5"
                    fill={i === 5 ? "#10B981" : "#242B3A"}
                  />
                ))}
              </svg>
            </div>
          </div>

          <div className="studios-l1-card-compact">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">RETENTION HEALTH</span>
              <StatusDot tone="green" textClass="text-[11px] text-[#34D399]">
                0 Alerts
              </StatusDot>
            </div>
            <div>
              <div className="studios-l1-val s-num text-[24px]">
                94 <span className="text-[13px] font-medium text-[#64748B]">/ 100</span>
              </div>
              <div className="my-[10px] h-[7px] rounded-[3px] bg-[#1A1F29]">
                <div className="h-full w-[94%] rounded-[3px] bg-[#10B981]" />
              </div>
              <div className="text-[11px] text-[#94A3B8]">Next white-label PDF: Monday 8am</div>
            </div>
          </div>
        </div>

        {/* TAB: RANK & GEO RADAR (Exact Match to Mockup 6) */}
        {tab === "radar" && (
          <div className="grid flex-1 gap-[14px] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">
                    SERP Rank &amp; Organic Click Velocity (30d)
                  </div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Correlates Studio 3 deployments directly with Google position gains
                  </div>
                </div>
                <span className="studios-chip s-mono">Daily Telemetry</span>
              </div>
              <div className="flex flex-1 px-[16px] py-[12px]">
                <svg width="100%" height="100%" viewBox="0 0 600 440">
                  <defs>
                    <linearGradient id="gAreaReact" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="iAreaReact" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6366F1" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <line x1="40" y1="42" x2="476" y2="42" stroke="#1A1F29" strokeDasharray="3 3" />
                  <line x1="40" y1="138" x2="476" y2="138" stroke="#1A1F29" strokeDasharray="3 3" />
                  <line x1="40" y1="234" x2="476" y2="234" stroke="#1A1F29" strokeDasharray="3 3" />
                  <line x1="40" y1="330" x2="476" y2="330" stroke="#1A1F29" strokeDasharray="3 3" />
                  <line x1="40" y1="404" x2="476" y2="404" stroke="#232936" />

                  <text x="10" y="46" fill="#64748B" fontSize="11" className="s-mono">
                    #1
                  </text>
                  <text x="10" y="142" fill="#64748B" fontSize="11" className="s-mono">
                    #5
                  </text>
                  <text x="10" y="238" fill="#64748B" fontSize="11" className="s-mono">
                    #10
                  </text>
                  <text x="10" y="334" fill="#64748B" fontSize="11" className="s-mono">
                    #15
                  </text>

                  <rect x="236" y="26" width="26" height="378" fill="#6366F1" fillOpacity="0.08" />
                  <line x1="249" y1="26" x2="249" y2="404" stroke="#6366F1" strokeDasharray="3 3" />
                  <rect x="184" y="6" width="130" height="22" rx="4" fill="#141822" stroke="#2D3548" />
                  <text x="249" y="21" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600">
                    Nov 12: FAQ PR Merged
                  </text>

                  <path
                    d="M40,334 C95,322 140,302 185,274 C225,248 250,196 295,136 C340,76 405,46 476,42 L476,404 L40,404 Z"
                    fill="url(#gAreaReact)"
                  />
                  <path
                    d="M40,334 C95,322 140,302 185,274 C225,248 250,196 295,136 C340,76 405,46 476,42"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2.5"
                  />

                  <path
                    d="M40,362 C95,352 140,336 185,314 C225,292 250,246 295,192 C340,142 405,98 476,80 L476,404 L40,404 Z"
                    fill="url(#iAreaReact)"
                  />
                  <path
                    d="M40,362 C95,352 140,336 185,314 C225,292 250,246 295,192 C340,142 405,98 476,80"
                    fill="none"
                    stroke="#818CF8"
                    strokeWidth="2.1"
                  />

                  <path
                    d="M40,382 C100,374 150,362 200,342 C250,320 295,272 345,216 C395,164 435,134 476,120"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.9"
                  />

                  <line x1="368" y1="42" x2="368" y2="404" stroke="#334155" strokeWidth="1" />
                  <circle cx="368" cy="68" r="5" fill="#10B981" stroke="#0A0C10" strokeWidth="2" />
                  <rect x="306" y="88" width="132" height="48" rx="6" fill="#141821" stroke="#2A3142" />
                  <text x="318" y="107" fill="#94A3B8" fontSize="10.5" className="s-mono">
                    Nov 20 · After PR
                  </text>
                  <text x="318" y="125" fill="#FFFFFF" fontSize="11.5" fontWeight="600" className="s-mono">
                    Rank #1 · +42% CTR
                  </text>

                  <circle cx="476" cy="42" r="4.5" fill="#10B981" />
                  <text x="486" y="46" fill="#34D399" fontSize="11.5" fontWeight="600">
                    #1 enterprise seo
                  </text>
                  <circle cx="476" cy="80" r="4" fill="#818CF8" />
                  <text x="486" y="84" fill="#A5B4FC" fontSize="11.5" fontWeight="600">
                    #2 ai visibility
                  </text>
                  <circle cx="476" cy="120" r="4" fill="#38BDF8" />
                  <text x="486" y="124" fill="#38BDF8" fontSize="11.5" fontWeight="600">
                    #3 rank tracker
                  </text>

                  <text x="40" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    Oct 28
                  </text>
                  <text x="140" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    Nov 04
                  </text>
                  <text x="234" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    Nov 12
                  </text>
                  <text x="352" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    Nov 20
                  </text>
                  <text x="456" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    Nov 27
                  </text>
                </svg>
              </div>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="studios-card flex-1">
                <div className="studios-card-head">
                  <div>
                    <div className="text-[13px] font-semibold text-white">
                      GEO Citation Matrix (Prompt × AI Engine)
                    </div>
                    <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                      Cell = Citation rank · Click any row to inspect verbatim AI answer
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#34D399]">37 / 50 Cited</span>
                </div>
                <table className="studios-table">
                  <thead>
                    <tr>
                      <th>Tracked Buyer Prompt</th>
                      <th style={{ textAlign: "center" }}>ChatGPT</th>
                      <th style={{ textAlign: "center" }}>Perplexity</th>
                      <th style={{ textAlign: "center" }}>Google AIO</th>
                      <th style={{ textAlign: "center" }}>Gemini</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GEO_MATRIX_ROWS.map((r) => (
                      <tr
                        key={r.prompt}
                        onClick={() => setSelectedPrompt(r)}
                        className="cursor-pointer transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="text-[12px] font-medium text-white">{r.prompt}</td>
                        <td style={{ textAlign: "center" }}>{renderCell(r.gpt)}</td>
                        <td style={{ textAlign: "center" }}>{renderCell(r.pplx)}</td>
                        <td style={{ textAlign: "center" }}>{renderCell(r.aio)}</td>
                        <td style={{ textAlign: "center" }}>{renderCell(r.gem)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="studios-card px-[16px] py-[12px]">
                <div className="mb-[9px] flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-white">
                    AI Share of Voice vs Competitors
                  </span>
                  <span className="s-mono text-[12px] font-semibold text-[#34D399]">
                    Acme #1 (74%)
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-[18px] gap-y-[8px]">
                  {[
                    { n: "acme-corp.com", p: "74%", c: "#10B981" },
                    { n: "linearflow.io", p: "52%", c: "#38BDF8" },
                    { n: "scaleops.ai", p: "41%", c: "#6366F1" },
                    { n: "metricly.co", p: "23%", c: "#475569" },
                  ].map((b) => (
                    <div key={b.n}>
                      <div className="mb-[4px] flex justify-between text-[11.5px]">
                        <span className="text-[#CBD5E1]">{b.n}</span>
                        <span className="s-mono font-semibold text-white">{b.p}</span>
                      </div>
                      <div className="h-[6px] rounded-[3px] bg-[#1A1F29]">
                        <div className="h-full rounded-[3px]" style={{ width: b.p, background: b.c }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "social" && (
          <div className="studios-card flex-1">
            <div className="studios-card-head">
              <div>
                <div className="text-[13px] font-semibold text-white">
                  Brand &amp; Social SEO Signal Console (61 Metrics)
                </div>
                <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                  SameAs schema, OpenGraph visual previews, LinkedIn/X social velocity
                </div>
              </div>
              <StatusDot tone="green">92 / 100 Health</StatusDot>
            </div>
            <table className="studios-table">
              <thead>
                <tr>
                  <th>Social Channel</th>
                  <th>SameAs Verified</th>
                  <th>OG Card Preview</th>
                  <th>Share Velocity</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { ch: "LinkedIn Company", verified: "JSON-LD SameAs ✓", og: "1200×630 Valid", vel: "+24% MoM" },
                  { ch: "X / Twitter", verified: "summary_large_image ✓", og: "1200×628 Valid", vel: "+19% MoM" },
                  { ch: "YouTube Channel", verified: "VideoObject Linked ✓", og: "Thumbnail HD", vel: "+31% MoM" },
                ].map((s) => (
                  <tr key={s.ch}>
                    <td className="font-medium text-white">{s.ch}</td>
                    <td className="s-mono text-[#34D399]">{s.verified}</td>
                    <td className="text-[#CBD5E1]">{s.og}</td>
                    <td className="s-mono text-[#38BDF8]">{s.vel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "reports" && (
          <div className="studios-card flex-1 p-5">
            <div className="flex items-center justify-between border-b border-[#1A1F29] pb-4">
              <div>
                <div className="text-[14px] font-semibold text-white">
                  Client White-Label PDF &amp; Executive Portal
                </div>
                <div className="mt-1 text-[12px] text-[#64748B]">
                  Automated Puppeteer branded reports scheduled every Monday 8:00 AM
                </div>
              </div>
              <button type="button" className="studios-btn-white">
                Generate Executive PDF Now
              </button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                { title: "Executive ROI Digest — Nov 2026", meta: "$142.5k GA4 value · +18.4% MoM" },
                { title: "GEO AI Citation Audit — Q4", meta: "37/50 prompts cited · Acme #1 SOV" },
                { title: "Autonomous Patch Log", meta: "42 PRs & Edge Workers merged cleanly" },
              ].map((rep) => (
                <div key={rep.title} className="rounded-[8px] border border-[#1E2430] bg-[#0D1016] p-4">
                  <div className="text-[13px] font-semibold text-white">{rep.title}</div>
                  <div className="mt-1 text-[11.5px] text-[#94A3B8]">{rep.meta}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Verbatim AI Answer Drawer */}
      {selectedPrompt && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setSelectedPrompt(null)}
        >
          <div
            className="flex h-full w-full max-w-[440px] flex-col border-l border-[#242A38] bg-[#0D1016] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#1E2430] pb-4">
              <div>
                <div className="s-mono text-[11px] text-[#34D399]">VERBATIM AI ANSWER SNAPSHOT</div>
                <h3 className="mt-1 text-[16px] font-semibold text-white">{selectedPrompt.prompt}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPrompt(null)}
                className="studios-btn-outline"
              >
                Close
              </button>
            </div>
            <div className="mt-4 rounded-[8px] border border-[#1E2430] bg-[#101319] p-4 text-[13px] leading-relaxed text-[#E2E8F0]">
              &ldquo;{selectedPrompt.excerpt}&rdquo;
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
              <div className="rounded-[6px] border border-[#1C2029] bg-[#101319] p-3">
                <div className="text-[#64748B]">ChatGPT Rank</div>
                <div className="s-mono mt-1 font-semibold text-white">{selectedPrompt.gpt}</div>
              </div>
              <div className="rounded-[6px] border border-[#1C2029] bg-[#101319] p-3">
                <div className="text-[#64748B]">Perplexity Rank</div>
                <div className="s-mono mt-1 font-semibold text-white">{selectedPrompt.pplx}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </StudioShell>
  );
}
