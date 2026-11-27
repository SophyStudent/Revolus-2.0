"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ChevronDown,
  SearchIcon,
  SignalBars,
  StatusDot,
  StudioShell,
} from "./StudioShell";
import {
  DOT_COLORS,
  KEYWORD_LAB_ROWS,
  KeywordLabRow,
  OVERVIEW_FASTEST_WINS,
} from "./studioData";

type TabId = "overview" | "keywords" | "ads";
type FilterSegment = "quick-wins" | "high-cpc" | "aio-gaps" | "all";

export function Studio1Intelligence() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramTab = searchParams?.get("tab");
  const initialTab: TabId =
    paramTab === "overview" || paramTab === "ads" ? paramTab : "keywords";

  const [tab, setTab] = useState<TabId>(initialTab);
  const [segment, setSegment] = useState<FilterSegment>("quick-wins");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(["kw-1", "kw-2", "kw-3"]);
  const [addedIds, setAddedIds] = useState<string[]>(["kw-1"]);
  const [activeRow, setActiveRow] = useState<KeywordLabRow | null>(null);
  const [sentAds, setSentAds] = useState<number[]>([]);
  const [pitchedDomains, setPitchedDomains] = useState<string[]>([]);

  useEffect(() => {
    if (paramTab === "overview" || paramTab === "ads" || paramTab === "keywords") {
      setTab(paramTab);
    }
  }, [paramTab]);

  const switchTab = (next: TabId) => {
    setTab(next);
    router.replace(`/studios?tab=${next}`, { scroll: false });
  };

  const filteredRows = useMemo(() => {
    return KEYWORD_LAB_ROWS.filter((row) => {
      if (segment === "high-cpc" && row.cpcNum < 5.0) return false;
      if (segment === "aio-gaps" && row.category !== "aio-gap" && row.aiOverview === "Cited #1") {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return row.keyword.toLowerCase().includes(q) || row.cluster.toLowerCase().includes(q);
    });
  }, [segment, searchQuery]);

  const allSelected =
    filteredRows.length > 0 && filteredRows.every((r) => selectedIds.includes(r.id));

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredRows.map((r) => r.id));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addSelectedToStrategy = () => {
    setAddedIds((prev) => Array.from(new Set([...prev, ...selectedIds])));
  };

  const exportCsv = () => {
    const headers = "Keyword,Cluster,Volume,KD,Intent,CPC,Rank Battle,AI Overview\n";
    const rows = filteredRows
      .map(
        (r) =>
          `"${r.keyword}","${r.cluster}",${r.volume},${r.kd},${r.intent},${r.cpc},"${r.rankBattle}","${r.aiOverview}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revolus-keyword-lab.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <StudioShell activeStudio="intel">
      {/* Topbar */}
      <header className="studios-topbar">
        <div className="flex h-full items-center gap-[22px]">
          <div className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.015em] text-white">
            Market Intelligence
          </div>
          <div className="flex h-full items-center gap-[18px]">
            <button
              type="button"
              onClick={() => switchTab("overview")}
              className={`studios-tab ${tab === "overview" ? "active" : ""}`}
            >
              Market Overview
            </button>
            <button
              type="button"
              onClick={() => switchTab("keywords")}
              className={`studios-tab ${tab === "keywords" ? "active" : ""}`}
            >
              Keyword Lab
            </button>
            <button
              type="button"
              onClick={() => switchTab("ads")}
              className={`studios-tab ${tab === "ads" ? "active" : ""}`}
            >
              Paid Ads &amp; Links
            </button>
          </div>
        </div>

        <div className="flex items-center gap-[8px]">
          {tab === "overview" && (
            <>
              <span className="studios-ctrl-btn">
                <span className="studios-dot" style={{ background: "#10B981" }} />
                US · Desktop <ChevronDown />
              </span>
              <span className="studios-ctrl-btn">
                vs 3 Competitors <ChevronDown />
              </span>
              <button
                type="button"
                onClick={() => switchTab("keywords")}
                className="studios-btn-white"
              >
                Auto-Add Top 3 Briefs
              </button>
            </>
          )}

          {tab === "keywords" && (
            <>
              <button type="button" onClick={exportCsv} className="studios-ctrl-btn">
                Export CSV
              </button>
              <button
                type="button"
                onClick={addSelectedToStrategy}
                className="studios-btn-white"
              >
                + Add {selectedIds.length} Selected to Strategy
              </button>
            </>
          )}

          {tab === "ads" && (
            <>
              <span className="studios-ctrl-btn">
                Google Ads · US <ChevronDown />
              </span>
              <button type="button" onClick={exportCsv} className="studios-btn-white">
                Export Negative Keywords
              </button>
            </>
          )}
        </div>
      </header>

      {/* ====================================================================
          TAB 2 (DEFAULT): KEYWORD RESEARCH LAB (Exact Match to Mockup 2)
      ==================================================================== */}
      {tab === "keywords" && (
        <div className="studios-content">
          {/* LEVEL 1: Visual Breakdown */}
          <div className="studios-l1-grid">
            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">FILTERED OPPORTUNITY VOLUME</span>
                <span className="text-[11px] font-medium text-[#64748B] s-num">24 Quick Wins</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="studios-l1-val s-num">44,100</div>
                  <div className="mt-[4px] text-[11.5px] text-[#94A3B8]">
                    Combined monthly searches
                  </div>
                </div>
                <svg width="144" height="58" viewBox="0 0 144 58">
                  {[22, 26, 24, 30, 34, 32, 38, 42, 40, 46, 50, 54].map((h, i) => (
                    <rect
                      key={i}
                      x={i * 12}
                      y={58 - h}
                      width="8"
                      height={h}
                      rx="1.5"
                      fill={i >= 9 ? "#10B981" : "#262E3F"}
                    />
                  ))}
                </svg>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">SEARCH INTENT MIX</span>
                <span className="text-[11px] font-medium text-[#64748B]">90% Buyer Intent</span>
              </div>
              <div>
                <div className="mb-[10px] flex items-baseline gap-[8px]">
                  <span className="studios-l1-val s-num">62%</span>
                  <span className="text-[12px] text-[#94A3B8]">
                    Commercial · 28% Transactional
                  </span>
                </div>
                <div className="flex h-[12px] gap-[2px] overflow-hidden rounded-[4px]">
                  <div style={{ width: "62%", background: "#6366F1" }} />
                  <div style={{ width: "28%", background: "#10B981" }} />
                  <div style={{ width: "10%", background: "#334155" }} />
                </div>
                <div className="mt-[8px] flex justify-between text-[11px] text-[#94A3B8]">
                  <span className="inline-flex items-center gap-[5px]">
                    <span className="studios-dot" style={{ background: "#6366F1" }} />
                    Commercial
                  </span>
                  <span className="inline-flex items-center gap-[5px]">
                    <span className="studios-dot" style={{ background: "#10B981" }} />
                    Transactional
                  </span>
                  <span className="inline-flex items-center gap-[5px]">
                    <span className="studios-dot" style={{ background: "#64748B" }} />
                    Info
                  </span>
                </div>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">AVERAGE RANKING EFFORT</span>
                <StatusDot tone="green" textClass="text-[#34D399]">
                  Est. 4–6 wks to Page 1
                </StatusDot>
              </div>
              <div>
                <div className="mb-[10px] flex items-baseline gap-[10px]">
                  <span className="studios-l1-val s-num">KD 25</span>
                  <span className="text-[12px] text-[#94A3B8]">vs Acme DR 68</span>
                </div>
                <div className="relative h-[8px] rounded-[4px] bg-[#1A1F29]">
                  <div className="h-full w-[25%] rounded-[4px] bg-[#10B981]" />
                  <div className="absolute left-[25%] top-[-3px] h-[14px] w-[2px] bg-white" />
                </div>
                <div className="s-mono mt-[8px] flex justify-between text-[11px] text-[#64748B]">
                  <span>0 Easy</span>
                  <span>50 Med</span>
                  <span>100 Hard</span>
                </div>
              </div>
            </div>
          </div>

          {/* Segmented Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-[4px] rounded-[7px] border border-[#1E2430] bg-[#101319] p-[3px]">
              {(
                [
                  { id: "quick-wins", label: "Quick Wins (24)" },
                  { id: "high-cpc", label: "High-CPC $5+ (18)" },
                  { id: "aio-gaps", label: "AI Overview Gaps (31)" },
                  { id: "all", label: "All Gaps (148)" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSegment(s.id)}
                  className={`rounded-[5px] px-[11px] py-[5px] text-[12px] transition-colors ${
                    segment === s.id
                      ? "bg-[#1C2230] font-semibold text-white"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex w-[260px] items-center gap-[8px] rounded-[7px] border border-[#1E2430] bg-[#101319] px-[11px] py-[6px] text-[12px] text-[#64748B]">
              <SearchIcon />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter keyword or cluster..."
                className="w-full bg-transparent text-[12px] text-white outline-none placeholder:text-[#64748B]"
              />
            </div>
          </div>

          {/* Clean Monochrome Data Table */}
          <div className="studios-card flex-1">
            <div className="overflow-x-auto">
              <table className="studios-table">
                <thead>
                  <tr>
                    <th style={{ width: 36 }}>
                      <button
                        type="button"
                        onClick={toggleAll}
                        aria-label="Toggle select all rows"
                        className="flex h-[14px] w-[14px] items-center justify-center rounded-[3px] border text-[10px] font-bold"
                        style={{
                          borderColor: allSelected ? "#FFFFFF" : "#334155",
                          background: allSelected ? "#FFFFFF" : "transparent",
                          color: "#090B0E",
                        }}
                      >
                        {allSelected ? "✓" : ""}
                      </button>
                    </th>
                    <th>Keyword &amp; Cluster</th>
                    <th>Volume (12m)</th>
                    <th>Difficulty</th>
                    <th>Intent</th>
                    <th>CPC</th>
                    <th>Rank Battle</th>
                    <th>AI Overview</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => {
                    const checked = selectedIds.includes(r.id);
                    const isAdded = addedIds.includes(r.id);
                    return (
                      <tr
                        key={r.id}
                        onClick={() => setActiveRow(r)}
                        className="cursor-pointer transition-colors hover:bg-white/[0.02]"
                        style={{
                          background: checked ? "rgba(99,102,241,0.06)" : "transparent",
                        }}
                      >
                        <td onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => toggleRow(r.id)}
                            aria-label={`Select ${r.keyword}`}
                            className="flex h-[14px] w-[14px] items-center justify-center rounded-[3px] border text-[10px] font-bold"
                            style={{
                              borderColor: checked ? "#FFFFFF" : "#334155",
                              background: checked ? "#FFFFFF" : "transparent",
                              color: "#090B0E",
                            }}
                          >
                            {checked ? "✓" : ""}
                          </button>
                        </td>
                        <td>
                          <div className="font-medium text-white">{r.keyword}</div>
                          <div className="text-[11px] text-[#64748B]">{r.cluster}</div>
                        </td>
                        <td>
                          <div className="flex items-center gap-[10px]">
                            <span className="s-mono w-[48px]">{r.volumeLabel}</span>
                            <svg width="54" height="16" viewBox="0 0 54 16">
                              <polyline
                                fill="none"
                                stroke="#10B981"
                                strokeWidth="1.5"
                                points={r.trendPoints}
                              />
                            </svg>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-[7px]">
                            <SignalBars level={r.signal} />
                            <span className="s-mono">{r.kd}</span>
                          </div>
                        </td>
                        <td>
                          <span className="studios-chip">
                            <span
                              className="studios-dot"
                              style={{ background: DOT_COLORS[r.intentTone] }}
                            />
                            {r.intent}
                          </span>
                        </td>
                        <td className="s-mono">{r.cpc}</td>
                        <td className="s-mono text-[11.5px]">
                          <StatusDot tone={r.rankTone} mono>
                            {r.rankBattle}
                          </StatusDot>
                        </td>
                        <td>
                          <StatusDot tone={r.aioTone}>{r.aiOverview}</StatusDot>
                        </td>
                        <td style={{ textAlign: "right" }} onClick={(e) => e.stopPropagation()}>
                          {isAdded ? (
                            <button
                              type="button"
                              onClick={() =>
                                setAddedIds((prev) => prev.filter((x) => x !== r.id))
                              }
                              className="inline-flex items-center gap-[6px] text-[12px] font-medium text-[#34D399]"
                            >
                              <span
                                className="studios-dot"
                                style={{ background: "#10B981" }}
                              />
                              Added
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setAddedIds((prev) => [...prev, r.id])}
                              className="studios-btn-outline"
                            >
                              + Strategy
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-[#1A1F29] px-[16px] py-[10px] text-[11.5px] text-[#64748B]">
              <span>
                Showing <strong className="text-[#E2E8F0]">1–{filteredRows.length}</strong> of{" "}
                <strong className="text-[#E2E8F0]">24</strong> Quick Wins · Sorted by Commercial
                Opportunity Score
              </span>
              <span className="s-mono text-[#34D399]">Combined est. pipeline: +$18,450/mo</span>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 1: MARKET OVERVIEW (Exact Match to Mockup 1)
      ==================================================================== */}
      {tab === "overview" && (
        <div className="studios-content">
          <div className="studios-l1-grid">
            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">ORGANIC MARKET SHARE</span>
                <span className="s-num text-[12px] font-medium text-[#34D399]">+4.2% (30d)</span>
              </div>
              <div className="flex items-center gap-[16px]">
                <svg width="88" height="88" viewBox="0 0 88 88" className="shrink-0">
                  <circle cx="44" cy="44" r="34" fill="none" stroke="#1E2430" strokeWidth="10" />
                  <circle
                    cx="44"
                    cy="44"
                    r="34"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="10"
                    strokeDasharray="213.6"
                    strokeDashoffset="140"
                    transform="rotate(-90 44 44)"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r="34"
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="10"
                    strokeDasharray="213.6"
                    strokeDashoffset="152"
                    transform="rotate(33 44 44)"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r="34"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="10"
                    strokeDasharray="213.6"
                    strokeDashoffset="165"
                    transform="rotate(136 44 44)"
                  />
                  <text
                    x="44"
                    y="48"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="14"
                    fontWeight="700"
                    className="s-num"
                  >
                    28.4%
                  </text>
                </svg>
                <div className="flex flex-1 flex-col gap-[5px] text-[11.5px]">
                  <div className="flex justify-between">
                    <StatusDot tone="sky">linearflow.io</StatusDot>
                    <span className="s-mono">34.1%</span>
                  </div>
                  <div className="flex justify-between">
                    <StatusDot tone="indigo" textClass="text-white font-semibold">
                      acme-corp.com
                    </StatusDot>
                    <span className="s-mono text-white">28.4%</span>
                  </div>
                  <div className="flex justify-between">
                    <StatusDot tone="green">scaleops.ai</StatusDot>
                    <span className="s-mono">22.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <StatusDot tone="slate" textClass="text-[#94A3B8]">
                      metricly.co
                    </StatusDot>
                    <span className="s-mono text-[#94A3B8]">14.7%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">UNTAPPED KEYWORD DEMAND</span>
                <span className="s-num text-[11px] font-medium text-[#64748B]">148 Total Gaps</span>
              </div>
              <div>
                <div className="mb-[10px] flex items-baseline gap-[8px]">
                  <span className="studios-l1-val s-num">$14,250</span>
                  <span className="text-[12px] text-[#64748B]">/mo est. value</span>
                </div>
                <div className="flex h-[12px] gap-[2px] overflow-hidden rounded-[4px]">
                  <div style={{ width: "48%", background: "#10B981" }} />
                  <div style={{ width: "36%", background: "#6366F1" }} />
                  <div style={{ width: "16%", background: "#334155" }} />
                </div>
                <div className="mt-[8px] flex justify-between text-[11px] text-[#94A3B8]">
                  <span>
                    <span className="studios-dot" style={{ background: "#10B981" }} /> Quick Wins:{" "}
                    <strong className="text-white">$6.8k</strong> (42)
                  </span>
                  <span>
                    <span className="studios-dot" style={{ background: "#6366F1" }} /> Mid:{" "}
                    <strong className="text-white">$5.1k</strong> (68)
                  </span>
                  <span>Long: $2.3k</span>
                </div>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">RIVAL PPC SPEND &amp; LINK DEFICIT</span>
                <StatusDot tone="amber" textClass="text-[#FBBF24]">
                  4 Brand Ads
                </StatusDot>
              </div>
              <div className="flex items-end justify-between gap-[14px]">
                <div>
                  <div className="studios-l1-val s-num">$42.8k</div>
                  <div className="mt-[4px] text-[11.5px] text-[#94A3B8]">
                    64 high-DR link gaps (Avg DR 82)
                  </div>
                </div>
                <svg width="150" height="78" viewBox="0 0 150 78">
                  <rect x="8" y="34" width="16" height="30" rx="2" fill="#6366F1" />
                  <rect x="42" y="8" width="16" height="56" rx="2" fill="#38BDF8" />
                  <rect x="76" y="22" width="16" height="42" rx="2" fill="#10B981" />
                  <rect x="110" y="42" width="16" height="22" rx="2" fill="#475569" />
                  <text x="16" y="75" textAnchor="middle" fill="#94A3B8" fontSize="9">
                    You
                  </text>
                  <text x="50" y="75" textAnchor="middle" fill="#94A3B8" fontSize="9">
                    LF
                  </text>
                  <text x="84" y="75" textAnchor="middle" fill="#94A3B8" fontSize="9">
                    SO
                  </text>
                  <text x="118" y="75" textAnchor="middle" fill="#94A3B8" fontSize="9">
                    MC
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="grid flex-1 gap-[14px] lg:grid-cols-[1.08fr_0.92fr]">
            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">
                    Opportunity Quadrant — Search Demand vs Ranking Effort
                  </div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Bubble size = Commercial CPC value · Top-left shaded zone ranks fastest
                  </div>
                </div>
                <span className="studios-chip s-mono">42 Quick Wins</span>
              </div>
              <div className="flex flex-1 px-[16px] py-[10px]">
                <svg width="100%" height="100%" viewBox="0 0 600 440">
                  <rect
                    x="48"
                    y="20"
                    width="276"
                    height="230"
                    fill="#10B981"
                    fillOpacity="0.06"
                    stroke="#10B981"
                    strokeOpacity="0.28"
                    strokeDasharray="3 3"
                  />
                  <text x="60" y="38" fill="#34D399" fontSize="11" fontWeight="600">
                    QUICK WINS ZONE (KD ≤ 35 · High Volume)
                  </text>
                  <line x1="48" y1="20" x2="48" y2="404" stroke="#222836" strokeWidth="1" />
                  <line x1="48" y1="404" x2="582" y2="404" stroke="#222836" strokeWidth="1" />
                  <line x1="48" y1="138" x2="582" y2="138" stroke="#181D27" strokeDasharray="3 3" />
                  <line x1="48" y1="250" x2="582" y2="250" stroke="#181D27" strokeDasharray="3 3" />
                  <line x1="324" y1="20" x2="324" y2="404" stroke="#181D27" strokeDasharray="3 3" />

                  <text x="14" y="28" fill="#64748B" fontSize="10.5" className="s-mono">
                    15k
                  </text>
                  <text x="14" y="142" fill="#64748B" fontSize="10.5" className="s-mono">
                    10k
                  </text>
                  <text x="20" y="254" fill="#64748B" fontSize="10.5" className="s-mono">
                    5k
                  </text>
                  <text x="20" y="404" fill="#64748B" fontSize="10.5" className="s-mono">
                    1k
                  </text>
                  <text x="52" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    KD 0
                  </text>
                  <text x="180" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    KD 25
                  </text>
                  <text x="312" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    KD 45
                  </text>
                  <text x="445" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    KD 65
                  </text>
                  <text x="550" y="426" fill="#64748B" fontSize="10.5" className="s-mono">
                    KD 85
                  </text>

                  <line x1="178" y1="20" x2="178" y2="404" stroke="#334155" strokeDasharray="2 3" />
                  <line x1="48" y1="86" x2="582" y2="86" stroke="#334155" strokeDasharray="2 3" />

                  <circle cx="178" cy="86" r="24" fill="#10B981" fillOpacity="0.22" stroke="#10B981" strokeWidth="2" />
                  <text x="178" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" className="s-mono">
                    12.4k
                  </text>
                  <text x="210" y="81" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
                    workflow automation
                  </text>
                  <text x="210" y="97" fill="#34D399" fontSize="10.5" className="s-mono">
                    KD 28 · $4.80 CPC
                  </text>

                  <circle cx="122" cy="186" r="18" fill="#6366F1" fillOpacity="0.24" stroke="#818CF8" strokeWidth="1.8" />
                  <text x="122" y="190" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" className="s-mono">
                    6.2k
                  </text>
                  <text x="148" y="182" fill="#E2E8F0" fontSize="11.5" fontWeight="500">
                    automated site crawler
                  </text>
                  <text x="148" y="197" fill="#94A3B8" fontSize="10" className="s-mono">
                    KD 19 · Easy
                  </text>

                  <circle cx="152" cy="276" r="15" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="1.6" />
                  <text x="174" y="280" fill="#CBD5E1" fontSize="11">
                    crm data sync (3.9k · KD 22)
                  </text>

                  <circle cx="242" cy="330" r="13" fill="#38BDF8" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.8" />
                  <text x="262" y="334" fill="#E2E8F0" fontSize="11">
                    ai citation tracker (2.9k · KD 16)
                  </text>

                  <circle cx="426" cy="182" r="18" fill="#F59E0B" fillOpacity="0.18" stroke="#F59E0B" strokeWidth="1.6" />
                  <text x="452" y="179" fill="#E2E8F0" fontSize="11.5" fontWeight="500">
                    revenue intelligence
                  </text>
                  <text x="452" y="194" fill="#FBBF24" fontSize="10" className="s-mono">
                    6.4k · KD 67
                  </text>

                  <circle cx="486" cy="348" r="11" fill="#475569" fillOpacity="0.25" stroke="#64748B" strokeWidth="1.4" />
                  <text x="394" y="376" fill="#94A3B8" fontSize="10.5">
                    enterprise crm suite (KD 78)
                  </text>
                </svg>
              </div>
            </div>

            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">Fastest Wins to Target Now</div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Highest-ROI gaps ranked by traffic value &amp; KD score
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => switchTab("keywords")}
                  className="studios-btn-outline"
                >
                  All 148 →
                </button>
              </div>
              <table className="studios-table">
                <thead>
                  <tr>
                    <th>Keyword</th>
                    <th>Volume</th>
                    <th>KD</th>
                    <th>Est. Value</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {OVERVIEW_FASTEST_WINS.map((r) => (
                    <tr key={r.kw}>
                      <td>
                        <div className="font-medium text-white">{r.kw}</div>
                        <div className="mt-[2px] text-[11px] text-[#64748B]">{r.sub}</div>
                      </td>
                      <td className="s-mono">{r.vol}</td>
                      <td>
                        <div className="flex items-center gap-[6px]">
                          <SignalBars level={r.sig} />
                          <span className="s-mono">{r.kd}</span>
                        </div>
                      </td>
                      <td className="s-mono text-[#34D399]">{r.val}</td>
                      <td style={{ textAlign: "right" }}>
                        <button
                          type="button"
                          onClick={() => switchTab("keywords")}
                          className="studios-btn-outline"
                        >
                          + Strategy
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 3: PAID ADS & LINKS (Exact Match to Mockup 3)
      ==================================================================== */}
      {tab === "ads" && (
        <div className="studios-content">
          <div className="studios-l1-grid">
            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">AD CANNIBALIZATION SAVINGS</span>
                <StatusDot tone="green" textClass="text-[#34D399]">
                  6 #1 Organic Terms
                </StatusDot>
              </div>
              <div>
                <div className="mb-[10px] flex items-baseline gap-[8px]">
                  <span className="studios-l1-val s-num text-[#34D399]">$3,150</span>
                  <span className="text-[12px] text-[#64748B]">/mo waste detected</span>
                </div>
                <div className="flex h-[10px] gap-[2px] overflow-hidden rounded-[4px]">
                  <div style={{ width: "33%", background: "#10B981" }} />
                  <div style={{ width: "67%", background: "#262E3F" }} />
                </div>
                <div className="mt-[8px] text-[11px] text-[#94A3B8]">
                  33% of Acme PPC spend overlaps #1 organic ranks
                </div>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">COMPETITOR MONTHLY AD SPEND</span>
                <span className="text-[11px] font-medium text-[#64748B]">32 Active Creatives</span>
              </div>
              <div className="flex flex-col gap-[6px]">
                {[
                  { n: "linearflow.io", v: "$21.5k", w: "92%", c: "#38BDF8" },
                  { n: "scaleops.ai", v: "$14.9k", w: "64%", c: "#6366F1" },
                  { n: "acme-corp.com", v: "$6.4k", w: "28%", c: "#10B981" },
                ].map((b) => (
                  <div
                    key={b.n}
                    className="grid items-center gap-[8px] text-[11.5px]"
                    style={{ gridTemplateColumns: "100px 1fr 48px" }}
                  >
                    <span className="text-[#CBD5E1]">{b.n}</span>
                    <div className="h-[6px] rounded-[3px] bg-[#1A1F29]">
                      <div className="h-full rounded-[3px]" style={{ width: b.w, background: b.c }} />
                    </div>
                    <span className="s-mono text-right">{b.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">BACKLINK GAP PIPELINE</span>
                <span className="text-[11px] font-medium text-[#64748B]">Hunter.io Verified</span>
              </div>
              <div>
                <div className="mb-[10px] flex items-baseline gap-[8px]">
                  <span className="studios-l1-val s-num">64</span>
                  <span className="text-[12px] text-[#94A3B8]">Domains (Avg DR 82)</span>
                </div>
                <div className="grid grid-cols-4 gap-[6px] text-[11px]">
                  <div className="rounded-[5px] border border-[#232936] bg-[#161A23] px-[7px] py-[4px]">
                    <div className="s-mono text-white">64</div>
                    <div className="text-[10px] text-[#64748B]">Gap</div>
                  </div>
                  <div className="rounded-[5px] border border-[#232936] bg-[#161A23] px-[7px] py-[4px]">
                    <div className="s-mono text-white">42</div>
                    <div className="text-[10px] text-[#64748B]">Enriched</div>
                  </div>
                  <div className="rounded-[5px] border border-[#232936] bg-[#161A23] px-[7px] py-[4px]">
                    <div className="s-mono text-[#38BDF8]">18</div>
                    <div className="text-[10px] text-[#64748B]">Active</div>
                  </div>
                  <div className="rounded-[5px] border border-[#232936] bg-[#161A23] px-[7px] py-[4px]">
                    <div className="s-mono text-[#34D399]">6</div>
                    <div className="text-[10px] text-[#64748B]">Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid flex-1 gap-[14px] lg:grid-cols-[0.95fr_1.05fr]">
            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">Live Competitor Google Ads</div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Copy commercial hooks directly into Studio 2
                  </div>
                </div>
                <span className="studios-chip s-mono">32 Active</span>
              </div>
              <div className="flex flex-col gap-[12px] p-[14px_16px]">
                {[
                  {
                    domain: "linearflow.io/enterprise",
                    alert: true,
                    cpcTag: "",
                    title: "Enterprise SEO & AI Visibility Suite — Start 14-Day Trial",
                    desc: "Scale organic pipeline with automated technical audits, schema workflows, and executive GA4 attribution reporting.",
                    hook: '"14-Day Free Trial"',
                    spend: "$8.4k/mo",
                  },
                  {
                    domain: "scaleops.ai/automation",
                    alert: false,
                    cpcTag: "$6.85 CPC",
                    title: "Automate Technical SEO Fixes Without Waiting on Dev Sprints",
                    desc: "SOC2 Type II certified. Deploy structured data, canonicals, and redirects across 10,000+ pages in one click.",
                    hook: '"No Dev Sprints"',
                    spend: "$6.2k/mo",
                  },
                  {
                    domain: "metricly.co/agencies",
                    alert: false,
                    cpcTag: "$5.40 CPC",
                    title: "White-Label AI Search & Client Reporting Portal",
                    desc: "Track ChatGPT, Perplexity & Google AI Overviews with custom agency domains and executive ROI rollups.",
                    hook: '"White-Label AI Search"',
                    spend: "$4.1k/mo",
                  },
                ].map((ad, idx) => (
                  <div key={ad.domain} className="rounded-[8px] border border-[#1E2430] bg-[#0D1016] px-[16px] py-[13px]">
                    <div className="mb-[5px] flex items-center justify-between">
                      <span className="s-mono text-[11px] text-[#94A3B8]">
                        <strong className="text-white">Sponsored</strong> · {ad.domain}
                      </span>
                      {ad.alert ? (
                        <StatusDot tone="rose" textClass="text-[11px] text-[#FB7185]">
                          Brand Term Alert
                        </StatusDot>
                      ) : (
                        <span className="s-mono text-[11px] text-[#CBD5E1]">{ad.cpcTag}</span>
                      )}
                    </div>
                    <div className="mb-[4px] text-[14.5px] font-semibold text-[#60A5FA]">{ad.title}</div>
                    <div className="mb-[9px] text-[12px] leading-[1.45] text-[#CBD5E1]">{ad.desc}</div>
                    <div className="flex items-center justify-between border-t border-[#1A1F29] pt-[8px]">
                      <span className="text-[11.5px] text-[#94A3B8]">
                        Hook: <strong className="text-white">{ad.hook}</strong> ·{" "}
                        <span className="s-mono text-[#34D399]">{ad.spend}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSentAds((p) => (p.includes(idx) ? p : [...p, idx]))}
                        className="studios-btn-outline"
                      >
                        {sentAds.includes(idx) ? "✓ Sent to Studio 2" : "Send to Studio 2 →"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="studios-card">
              <div className="studios-card-head">
                <div>
                  <div className="text-[13px] font-semibold text-white">
                    High-Authority Link Prospects
                  </div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Linking to rivals, missing on acme-corp.com
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/studios/execution?tab=outreach")}
                  className="studios-btn-indigo"
                >
                  Push 42 to Studio 3
                </button>
              </div>
              <table className="studios-table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Authority</th>
                    <th>Signal</th>
                    <th>Contact</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { dom: "techcrunch.com", dr: 92, sig: "Broken 404 Link", tone: "green" as const, em: "sarah.k@techcrunch.com", btn: "Pitch" },
                    { dom: "searchengineland.com", dr: 88, sig: "Unlinked Mention", tone: "sky" as const, em: "editors@sel.com", btn: "Reclaim" },
                    { dom: "hubspot.com", dr: 91, sig: "Links to 2 Rivals", tone: "indigo" as const, em: "content@hubspot.com", btn: "Pitch" },
                    { dom: "moz.com", dr: 89, sig: "In Outreach", tone: "amber" as const, em: "team@moz.com", btn: "Thread" },
                    { dom: "g2.com", dr: 86, sig: "Category Gap", tone: "slate" as const, em: "Directory Listing", btn: "Submit" },
                    { dom: "forbes.com", dr: 94, sig: "Links to 2 Rivals", tone: "indigo" as const, em: "tech@forbes.com", btn: "Pitch" },
                    { dom: "ahrefs.com/blog", dr: 90, sig: "Unlinked Mention", tone: "sky" as const, em: "editorial@ahrefs.com", btn: "Reclaim" },
                    { dom: "backlinko.com", dr: 91, sig: "Broken 404 Link", tone: "green" as const, em: "dean@backlinko.com", btn: "Pitch" },
                  ].map((p) => {
                    const done = pitchedDomains.includes(p.dom);
                    return (
                      <tr key={p.dom}>
                        <td className="s-mono font-medium text-white">{p.dom}</td>
                        <td>
                          <div className="flex items-center gap-[7px]">
                            <span className="s-mono font-semibold">{p.dr}</span>
                            <div className="h-[4px] w-[40px] rounded-[2px] bg-[#1A1F29]">
                              <div
                                className="h-full rounded-[2px] bg-[#6366F1]"
                                style={{ width: `${p.dr}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td>
                          <StatusDot tone={p.tone}>{p.sig}</StatusDot>
                        </td>
                        <td className="s-mono text-[11px] text-[#94A3B8]">{p.em}</td>
                        <td style={{ textAlign: "right" }}>
                          <button
                            type="button"
                            onClick={() =>
                              setPitchedDomains((prev) =>
                                prev.includes(p.dom) ? prev : [...prev, p.dom]
                              )
                            }
                            className="studios-btn-outline"
                          >
                            {done ? "✓ Queued" : p.btn}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Level 3 Slide-Over Keyword Drawer */}
      {activeRow && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setActiveRow(null)}
        >
          <div
            className="flex h-full w-full max-w-[460px] flex-col border-l border-[#242A38] bg-[#0D1016] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#1E2430] pb-4">
              <div>
                <div className="s-mono text-[11px] text-[#64748B]">{activeRow.cluster}</div>
                <h3 className="mt-1 text-[17px] font-semibold text-white">{activeRow.keyword}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRow(null)}
                className="studios-btn-outline"
              >
                Close
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[8px] border border-[#1E2430] bg-[#101319] p-3">
                <div className="text-[10.5px] text-[#64748B]">SEARCH VOL</div>
                <div className="s-mono mt-1 text-[18px] font-semibold text-white">
                  {activeRow.volumeLabel}
                </div>
              </div>
              <div className="rounded-[8px] border border-[#1E2430] bg-[#101319] p-3">
                <div className="text-[10.5px] text-[#64748B]">DIFFICULTY</div>
                <div className="s-mono mt-1 text-[18px] font-semibold text-white">
                  KD {activeRow.kd}
                </div>
              </div>
              <div className="rounded-[8px] border border-[#1E2430] bg-[#101319] p-3">
                <div className="text-[10.5px] text-[#64748B]">COMMERCIAL CPC</div>
                <div className="s-mono mt-1 text-[18px] font-semibold text-[#34D399]">
                  {activeRow.cpc}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-[8px] border border-[#1E2430] bg-[#101319] p-4">
                <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  SERP vs AI Overview Correlation
                </div>
                <div className="flex flex-col gap-2 text-[12.5px]">
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8]">Rank Battle:</span>
                    <StatusDot tone={activeRow.rankTone} mono>
                      {activeRow.rankBattle}
                    </StatusDot>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#94A3B8]">AI Overview:</span>
                    <StatusDot tone={activeRow.aioTone}>{activeRow.aiOverview}</StatusDot>
                  </div>
                </div>
                <p className="mt-3 border-t border-[#1A1F29] pt-3 text-[12px] leading-relaxed text-[#CBD5E1]">
                  {activeRow.aioSummary}
                </p>
              </div>
            </div>

            <div className="mt-auto flex gap-2 border-t border-[#1E2430] pt-4">
              <button
                type="button"
                onClick={() => {
                  setAddedIds((prev) =>
                    prev.includes(activeRow.id) ? prev : [...prev, activeRow.id]
                  );
                  setActiveRow(null);
                }}
                className="studios-btn-white flex-1 justify-center py-2"
              >
                + Add Brief &amp; Send to Studio 2
              </button>
            </div>
          </div>
        </div>
      )}
    </StudioShell>
  );
}
