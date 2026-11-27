"use client";

import React, { useState } from "react";
import { StatusDot, StudioShell } from "./StudioShell";

type AuditTab = "health" | "editor" | "ledger";

export function Studio2Audit() {
  const [tab, setTab] = useState<AuditTab>("editor");
  const [suggestionState, setSuggestionState] = useState<"pending" | "accepted" | "dismissed">(
    "pending"
  );

  const pageScore = suggestionState === "accepted" ? 95 : 84;

  return (
    <StudioShell activeStudio="audit">
      <header className="studios-topbar">
        <div className="flex h-full items-center gap-[22px]">
          <div className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em] text-white">
            Audit &amp; Content Studio
          </div>
          <div className="flex h-full items-center gap-[18px]">
            <button
              type="button"
              onClick={() => setTab("health")}
              className={`studios-tab ${tab === "health" ? "active" : ""}`}
            >
              Health &amp; Local Console
            </button>
            <button
              type="button"
              onClick={() => setTab("editor")}
              className={`studios-tab ${tab === "editor" ? "active" : ""}`}
            >
              Live Content Studio
            </button>
            <button
              type="button"
              onClick={() => setTab("ledger")}
              className={`studios-tab ${tab === "ledger" ? "active" : ""}`}
            >
              473-Metric Ledger
            </button>
          </div>
        </div>
        <div className="flex items-center gap-[8px]">
          <span className="studios-ctrl-btn s-mono">/blog/enterprise-seo-tools</span>
          <button
            type="button"
            onClick={() => setSuggestionState("accepted")}
            className="studios-btn-white"
          >
            {suggestionState === "accepted"
              ? "✓ Applied (+11 pts)"
              : "Auto-Apply 3 Fixes (+11 pts)"}
          </button>
        </div>
      </header>

      <div className="studios-content">
        {/* LEVEL 1: Site & Page Health Visual Telemetry */}
        <div className="studios-l1-grid">
          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">SITE HEALTH COMPOSITE (473 CHECKS)</span>
              <StatusDot tone="green" textClass="text-[#34D399]">
                Healthy
              </StatusDot>
            </div>
            <div className="flex items-center gap-[16px]">
              <svg width="82" height="82" viewBox="0 0 82 82" className="shrink-0">
                <circle cx="41" cy="41" r="33" fill="none" stroke="#1E2430" strokeWidth="8" />
                <circle
                  cx="41"
                  cy="41"
                  r="33"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="8"
                  strokeDasharray="207.3"
                  strokeDashoffset="33"
                  strokeLinecap="round"
                  transform="rotate(-90 41 41)"
                />
                <text
                  x="41"
                  y="46"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="20"
                  fontWeight="700"
                  className="s-num"
                >
                  84
                </text>
              </svg>
              <div className="flex flex-1 flex-col gap-[6px] text-[11.5px]">
                {[
                  { n: "Technical", p: "89%", c: "#10B981" },
                  { n: "Content", p: "84%", c: "#6366F1" },
                  { n: "Local/EXIF", p: "78%", c: "#38BDF8" },
                ].map((b) => (
                  <div
                    key={b.n}
                    className="grid items-center gap-[8px]"
                    style={{ gridTemplateColumns: "64px 1fr 34px" }}
                  >
                    <span className="text-[#CBD5E1]">{b.n}</span>
                    <div className="h-[5px] rounded-[3px] bg-[#1A1F29]">
                      <div className="h-full rounded-[3px]" style={{ width: b.p, background: b.c }} />
                    </div>
                    <span className="s-mono text-right">{b.p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">CORE WEB VITALS (FIELD CRUX)</span>
              <span className="text-[11px] font-medium text-[#64748B]">Mobile + Desktop</span>
            </div>
            <div className="grid grid-cols-3 gap-[10px]">
              {[
                { m: "LCP", v: "1.8s", p: "78%", c: "#10B981" },
                { m: "INP", v: "110ms", p: "86%", c: "#10B981" },
                { m: "CLS", v: "0.04", p: "92%", c: "#10B981" },
              ].map((w) => (
                <div
                  key={w.m}
                  className="rounded-[7px] border border-[#1C2029] bg-[#0D1016] px-[10px] py-[9px]"
                >
                  <div className="text-[10.5px] font-semibold text-[#64748B]">{w.m}</div>
                  <div className="s-mono my-[3px] text-[17px] font-semibold text-white">{w.v}</div>
                  <div className="h-[4px] rounded-[2px] bg-[#1A1F29]">
                    <div className="h-full rounded-[2px]" style={{ width: w.p, background: w.c }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="studios-l1-card">
            <div className="flex items-center justify-between">
              <span className="studios-l1-title">PAGE SCORE LIFT POTENTIAL</span>
              <StatusDot tone="indigo" textClass="text-[#A5B4FC]">
                Target ≥ 90
              </StatusDot>
            </div>
            <div>
              <div className="mb-[10px] flex items-baseline gap-[8px]">
                <span className="studios-l1-val s-num">{pageScore}</span>
                <span className="s-mono text-[14px] font-semibold text-[#34D399]">
                  {suggestionState === "accepted" ? "Target Reached (+11 pts)" : "→ 95 (+11 pts)"}
                </span>
              </div>
              <div className="flex h-[10px] gap-[2px] overflow-hidden rounded-[4px]">
                <div style={{ width: "73%", background: "#475569" }} />
                <div style={{ width: "11%", background: "#6366F1" }} />
                <div
                  style={{
                    width: suggestionState === "accepted" ? "11%" : "11%",
                    background: suggestionState === "accepted" ? "#10B981" : "#10B981",
                  }}
                />
                <div style={{ width: "5%", background: "#1A1F29" }} />
              </div>
              <div className="mt-[8px] text-[11px] text-[#94A3B8]">
                {suggestionState === "accepted"
                  ? "All 3 NLP entities inserted · Ready for Studio 3 PR ✓"
                  : "3 missing NLP entities drafted · Schema valid ✓"}
              </div>
            </div>
          </div>
        </div>

        {/* TAB: LIVE CONTENT STUDIO (Default exact match to Mockup 4) */}
        {tab === "editor" && (
          <div className="grid flex-1 gap-[14px] lg:grid-cols-[1.32fr_0.98fr]">
            <div className="studios-card">
              <div className="flex items-center gap-[6px] border-b border-[#1A1F29] bg-[#0D1015] px-[16px] py-[8px]">
                {["H1", "H2", "B", "I", "Link", "List", "AI Rewrite", "+ FAQ Schema"].map((t, i) => (
                  <span
                    key={t}
                    className="rounded-[5px] px-[8px] py-[4px] text-[11.5px] font-medium"
                    style={{
                      color: i >= 6 ? "#FFFFFF" : "#94A3B8",
                      background: i >= 6 ? "#1E2434" : "transparent",
                      border: `1px solid ${i >= 6 ? "#2E364D" : "transparent"}`,
                    }}
                  >
                    {t}
                  </span>
                ))}
                <span className="s-mono ml-auto text-[11.5px] text-[#64748B]">
                  1,840 words · Flesch 8.2
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-[12px] px-[26px] py-[20px]">
                <div className="text-[21px] font-semibold tracking-[-0.02em] text-white">
                  10 Best Enterprise SEO Tools for 2026
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#CBD5E1]">
                  Scaling organic search across massive domains requires intelligent{" "}
                  <span className="border-b-2 border-[#10B981] text-white">SEO automation</span>{" "}
                  workflows that catch indexation drops before traffic suffers.
                </p>
                <p className="text-[13.5px] leading-[1.65] text-[#94A3B8]">
                  Modern engineering and growth teams eliminate redirect chains and orphan pages at
                  scale by monitoring live DOM mutations directly in CI/CD.
                </p>

                {suggestionState !== "dismissed" && (
                  <div
                    className="rounded-[6px] border border-[#2A3142] bg-[#0D1016] px-[15px] py-[12px]"
                    style={{
                      borderLeftWidth: 3,
                      borderLeftColor: "#10B981",
                    }}
                  >
                    <div className="mb-[6px] flex items-center justify-between">
                      <span className="s-mono text-[11px] font-semibold text-[#34D399]">
                        {suggestionState === "accepted"
                          ? "✓ ENTITY INSERTION ACCEPTED (+11 PTS)"
                          : "+ SUGGESTED ENTITY INSERTION (+11 PTS)"}
                      </span>
                      <div className="flex gap-[6px]">
                        <button
                          type="button"
                          onClick={() => setSuggestionState("accepted")}
                          className="studios-btn-white"
                          style={{ padding: "3px 9px", fontSize: 11 }}
                        >
                          {suggestionState === "accepted" ? "Accepted" : "Accept"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSuggestionState("dismissed")}
                          className="studios-btn-outline"
                          style={{ padding: "3px 8px", fontSize: 11 }}
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                    <p className="text-[13px] leading-[1.6] text-[#E2E8F0]">
                      &ldquo;Prioritizing{" "}
                      <strong className="text-[#34D399]">Core Web Vitals</strong> (LCP &lt; 2.5s)
                      alongside automated <strong className="text-[#34D399]">crawl budget</strong>{" "}
                      pruning ensures Googlebot and AI crawlers index your highest-converting pages
                      first.&rdquo;
                    </p>
                  </div>
                )}

                <div className="mt-[2px] text-[15px] font-semibold text-white">
                  How Autonomous Execution Eliminates Dev Bottlenecks
                </div>
                <p className="text-[13px] leading-[1.6] text-[#94A3B8]">
                  Instead of exporting 200-page spreadsheets, teams stage validated JSON-LD schema
                  and meta optimizations as 1-click GitHub Pull Requests with instant rollback
                  snapshots.
                </p>

                <div className="mt-[4px] flex flex-col gap-[8px] border-t border-[#1A1F29] pt-[12px]">
                  <div className="text-[13px] font-semibold text-white">
                    Structured Data &amp; AI Overview Answer Block
                  </div>
                  <p className="text-[12.5px] leading-[1.55] text-[#94A3B8]">
                    Revolus evaluates 473 checks across Technical Crawlability, Semantic NLP
                    Coverage, Local EXIF Geotagging, and Social OpenGraph readiness before staging
                    production code.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#1A1F29] bg-[#0D1015] px-[26px] py-[10px] text-[11.5px] text-[#64748B]">
                <span>Last analyzed by Python NLP Engine · 4s ago</span>
                <span className="s-mono text-[#34D399]">Readiness: Ready for Studio 3 →</span>
              </div>
            </div>

            <div className="flex flex-col gap-[14px]">
              <div className="studios-card px-[16px] py-[14px]">
                <div className="mb-[10px] flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-white">
                    Your Page vs Top-5 SERP Benchmark
                  </span>
                  <span className="s-mono text-[11px] text-[#94A3B8]">White = Top-5 Avg</span>
                </div>
                <div className="flex flex-col gap-[9px] text-[12px]">
                  {[
                    {
                      n: "NLP Entity Coverage",
                      you: suggestionState === "accepted" ? "92%" : "78%",
                      top: "85%",
                      c: "#6366F1",
                    },
                    { n: "Topic Completeness", you: "88%", top: "80%", c: "#10B981" },
                    { n: "Answer Chunking (GEO)", you: "92%", top: "76%", c: "#38BDF8" },
                    { n: "Structured Schema", you: "100%", top: "70%", c: "#10B981" },
                  ].map((m) => (
                    <div key={m.n}>
                      <div className="mb-[4px] flex justify-between">
                        <span className="text-[#CBD5E1]">{m.n}</span>
                        <span className="s-mono text-white">
                          {m.you} <span className="text-[#64748B]">/ {m.top}</span>
                        </span>
                      </div>
                      <div className="relative h-[6px] rounded-[3px] bg-[#1A1F29]">
                        <div
                          className="h-full rounded-[3px] transition-all"
                          style={{ width: m.you, background: m.c }}
                        />
                        <div
                          className="absolute top-[-2px] h-[10px] w-[2px] bg-white"
                          style={{ left: m.top }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="studios-card">
                <div className="studios-card-head">
                  <div className="text-[13px] font-semibold text-white">
                    Live Google SERP &amp; Rich Snippet Preview
                  </div>
                  <StatusDot tone="green" textClass="text-[11px] text-[#34D399]">
                    FAQ Eligible
                  </StatusDot>
                </div>
                <div className="px-[16px] py-[14px]">
                  <div className="rounded-[8px] bg-white px-[15px] py-[13px] text-[#1F2937]">
                    <div className="mb-[4px] text-[11px] text-[#4B5563]">
                      acme-corp.com › blog › enterprise-seo-tools
                    </div>
                    <div className="mb-[4px] text-[15px] font-semibold text-[#1A0DAB]">
                      10 Best Enterprise SEO Tools for 2026 | Acme Corp
                    </div>
                    <div className="mb-[8px] text-[12px] leading-[1.45] text-[#4D5156]">
                      Discover the top 10 enterprise SEO platforms for 2026 to scale organic growth,
                      automate technical audits, and track AI citations.
                    </div>
                    <div className="border-t border-[#E5E7EB] pt-[6px] text-[11.5px] text-[#374151]">
                      ▸ What is an autonomous SEO operating system?
                      <br />▸ How does 1-click GitHub PR deployment work?
                    </div>
                  </div>
                </div>
              </div>

              <div className="studios-card flex-1 justify-center px-[16px] py-[12px]">
                <div className="mb-[8px] flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-white">
                    Unified Signal Checks (Schema · Social · Local EXIF)
                  </span>
                  <span className="s-mono text-[11px] text-[#34D399]">3 / 3 Verified</span>
                </div>
                <div className="grid grid-cols-3 gap-[8px] text-[11px]">
                  <div className="rounded-[6px] border border-[#1C2029] bg-[#0D1016] px-[9px] py-[7px]">
                    <span className="studios-dot" style={{ background: "#10B981" }} />{" "}
                    <strong className="text-white">FAQPage</strong>
                    <div className="mt-[2px] text-[#64748B]">AST Valid</div>
                  </div>
                  <div className="rounded-[6px] border border-[#1C2029] bg-[#0D1016] px-[9px] py-[7px]">
                    <span className="studios-dot" style={{ background: "#10B981" }} />{" "}
                    <strong className="text-white">OpenGraph</strong>
                    <div className="mt-[2px] text-[#64748B]">og:image 1200w</div>
                  </div>
                  <div className="rounded-[6px] border border-[#1C2029] bg-[#0D1016] px-[9px] py-[7px]">
                    <span className="studios-dot" style={{ background: "#38BDF8" }} />{" "}
                    <strong className="text-white">EXIF Geo</strong>
                    <div className="mt-[2px] text-[#64748B]">GPS + IPTC Ready</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: HEALTH & LOCAL CONSOLE */}
        {tab === "health" && (
          <div className="studios-card flex-1">
            <div className="studios-card-head">
              <div>
                <div className="text-[13px] font-semibold text-white">
                  Technical Health &amp; Local EXIF Diagnostics
                </div>
                <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                  Cross-module crawl summary across Technical, Local Pack, and Social SEO signals
                </div>
              </div>
              <span className="studios-chip s-mono">Last crawl: 14m ago</span>
            </div>
            <table className="studios-table">
              <thead>
                <tr>
                  <th>Module Pillar</th>
                  <th>Passing</th>
                  <th>Warnings</th>
                  <th>Critical</th>
                  <th>Top Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { m: "Onsite Technical & CWV (59 checks)", pass: "54", warn: "4", crit: "1", act: "Prune 2 redirect chains" },
                  { m: "Onpage Content & NLP (167 checks)", pass: "152", warn: "12", crit: "3", act: "Insert 3 NLP entities" },
                  { m: "Local SEO & EXIF Geotagging (67 checks)", pass: "58", warn: "7", crit: "2", act: "Inject GPS EXIF on 6 images" },
                  { m: "Social SEO & OpenGraph (61 checks)", pass: "56", warn: "5", crit: "0", act: "Add X summary_large_image" },
                ].map((r) => (
                  <tr key={r.m}>
                    <td className="font-medium text-white">{r.m}</td>
                    <td className="s-mono text-[#34D399]">{r.pass}</td>
                    <td className="s-mono text-[#FBBF24]">{r.warn}</td>
                    <td className="s-mono text-[#FB7185]">{r.crit}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setTab("editor")}
                        className="studios-btn-outline"
                      >
                        {r.act}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB: 473-METRIC LEDGER */}
        {tab === "ledger" && (
          <div className="studios-card flex-1">
            <div className="studios-card-head">
              <div>
                <div className="text-[13px] font-semibold text-white">
                  Full 473-Metric Scoring Ledger
                </div>
                <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                  Weighted scoring breakdown synced with the v1 PostgreSQL metric engine
                </div>
              </div>
              <span className="studios-chip s-mono">473 / 473 Metrics Active</span>
            </div>
            <table className="studios-table">
              <thead>
                <tr>
                  <th>Metric ID</th>
                  <th>Signal Name</th>
                  <th>Module</th>
                  <th>Score</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: "TECH-012", name: "Canonical Self-Reference Consistency", mod: "Onsite SEO", score: "98 / 100", tone: "green" as const, status: "Passing" },
                  { id: "ONPG-044", name: "Semantic Entity Coverage vs Top-5 SERP", mod: "Onpage NLP", score: "78 / 100", tone: "indigo" as const, status: "Lift +11 pts" },
                  { id: "LOCL-019", name: "EXIF GPS Coordinates & IPTC Metadata", mod: "Local SEO", score: "74 / 100", tone: "sky" as const, status: "Queued Studio 3" },
                  { id: "SOCL-008", name: "OpenGraph 1200×630 Image Aspect Compliance", mod: "Social SEO", score: "92 / 100", tone: "green" as const, status: "Passing" },
                  { id: "GEO-031", name: "FAQPage + Answer Chunk Extractability", mod: "AI Visibility", score: "100 / 100", tone: "green" as const, status: "AST Validated" },
                ].map((m) => (
                  <tr key={m.id}>
                    <td className="s-mono text-[#94A3B8]">{m.id}</td>
                    <td className="font-medium text-white">{m.name}</td>
                    <td>
                      <span className="studios-chip">{m.mod}</span>
                    </td>
                    <td className="s-mono">{m.score}</td>
                    <td>
                      <StatusDot tone={m.tone}>{m.status}</StatusDot>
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
