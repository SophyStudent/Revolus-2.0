"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { trackEvent } from "@/lib/analytics";
import { apiFetchV2 } from "@/lib/v2-api";
import {
  ChevronDown,
  SearchIcon,
  SignalBars,
  StatusDot,
  StudioShell,
  useActiveWorkspace,
} from "./StudioShell";
import {
  DOT_COLORS,
  KEYWORD_LAB_ROWS,
  KeywordLabRow,
  OVERVIEW_FASTEST_WINS,
} from "./studioData";

type TabId = "overview" | "keywords" | "ads";
type FilterSegment = "quick-wins" | "high-cpc" | "aio-gaps" | "all";

interface SerpDrawerData {
  keyword: string;
  organicResults: Array<{ position: number; title: string; link: string; domain: string; snippet: string }>;
  paaQuestions: string[];
  adHooks: string[];
  rawPayload: Record<string, any>;
  cacheHit?: boolean;
}

function Studio1Inner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { getToken, isSignedIn } = useAuth();
  const activeWs = useActiveWorkspace();

  const paramTab = searchParams?.get("tab");
  const initialTab: TabId =
    paramTab === "overview" || paramTab === "ads" ? paramTab : "keywords";

  const [tab, setTab] = useState<TabId>(initialTab);
  const [segment, setSegment] = useState<FilterSegment>("quick-wins");
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState<KeywordLabRow[]>(KEYWORD_LAB_ROWS);
  const [selectedIds, setSelectedIds] = useState<string[]>(["kw-1", "kw-2", "kw-3"]);
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [activeRow, setActiveRow] = useState<KeywordLabRow | null>(null);
  const [serpData, setSerpData] = useState<SerpDrawerData | null>(null);
  const [serpLoading, setSerpLoading] = useState(false);
  const [openPaaIdx, setOpenPaaIdx] = useState<number | null>(0);
  const [showRawJson, setShowRawJson] = useState(false);

  const [sentAds, setSentAds] = useState<number[]>([]);
  const [pitchedDomains, setPitchedDomains] = useState<string[]>([]);
  const [scanBusy, setScanBusy] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string>("");
  const [cacheBadge, setCacheBadge] = useState<string>("");
  const [vennStats, setVennStats] = useState({
    targetUnique: 112,
    shared: 86,
    untappedGap: 148,
    overlapPct: 34,
  });

  useEffect(() => {
    if (paramTab === "overview" || paramTab === "ads" || paramTab === "keywords") {
      setTab(paramTab);
    }
  }, [paramTab]);

  // Load persisted workspace keywords & outreach on mount/workspace change
  useEffect(() => {
    if (!isSignedIn) return;
    let active = true;
    (async () => {
      try {
        const token = await getToken();
        const ov = await apiFetchV2<{
          trackedKeywords: Array<{ keyword: string }>;
          outreachCampaigns: Array<{ prospectDomain: string }>;
        }>("/api/v1/intelligence/overview", token, { workspaceId: activeWs.id });

        if (!active) return;
        const trackedSet = new Set(ov.trackedKeywords.map((k) => k.keyword.toLowerCase()));
        setAddedIds(rows.filter((r) => trackedSet.has(r.keyword.toLowerCase())).map((r) => r.id));
        setPitchedDomains(ov.outreachCampaigns.map((c) => c.prospectDomain));
      } catch {
        // Keep defaults if unauthenticated or offline
      }
    })();
    return () => {
      active = false;
    };
  }, [isSignedIn, activeWs.id, getToken]);

  const switchTab = (next: TabId) => {
    setTab(next);
    router.replace(`/studios?tab=${next}`, { scroll: false });
  };

  const runLiveKeywordAnalysis = async () => {
    const query = searchQuery.trim();
    const targetDomain =
      activeWs.domain && activeWs.domain !== "unconfigured.site" ? activeWs.domain : "acme-corp.com";

    setScanBusy(true);
    setStatusNotice("");
    try {
      const token = await getToken();
      const res = await apiFetchV2<{ rows: KeywordLabRow[]; totalVolume: number; cacheHit: boolean }>(
        "/api/v1/intelligence/keywords/batch-analyze",
        token,
        {
          method: "POST",
          workspaceId: activeWs.id,
          body: {
            domain: targetDomain,
            seedKeywords: query ? [query] : undefined,
            location: "US",
          },
        }
      );

      trackEvent("studio1_keyword_searched", {
        query: query || targetDomain,
        search_volume: res.totalVolume,
      });

      if (res.rows?.length) {
        setRows(
          res.rows.map((r) => ({
            ...r,
            intent: r.intent === "Transactional" ? "Transactional" : "Commercial",
            intentTone: r.intentTone || "indigo",
            rankTone: r.rankTone || "sky",
            aioTone: r.aioTone || "sky",
          }))
        );
        setSelectedIds(res.rows.slice(0, 3).map((r) => r.id));
      }
      setCacheBadge(res.cacheHit ? "72h Redis Cache Hit ($0)" : "Live API Synced");
    } catch (err: any) {
      setStatusNotice(err?.message || "Could not analyze keywords.");
    } finally {
      setScanBusy(false);
    }
  };

  const runCompetitorOverlap = async () => {
    const targetDomain =
      activeWs.domain && activeWs.domain !== "unconfigured.site" ? activeWs.domain : "acme-corp.com";
    setScanBusy(true);
    try {
      const token = await getToken();
      const res = await apiFetchV2<{
        venn: { targetUnique: number; shared: number; untappedGap: number; overlapPct: number };
        cacheHit: boolean;
      }>("/api/v1/intelligence/competitors/overlap", token, {
        method: "POST",
        workspaceId: activeWs.id,
        body: {
          domain: targetDomain,
          competitors: ["linearflow.io", "scaleops.ai", "metricly.co"],
        },
      });
      if (res.venn) setVennStats(res.venn);
      setCacheBadge(res.cacheHit ? "72h Cache Hit" : "Live Overlap Synced");
    } catch (err: any) {
      setStatusNotice(err?.message || "Competitor overlap check failed.");
    } finally {
      setScanBusy(false);
    }
  };

  const openSerpDrawer = async (row: KeywordLabRow) => {
    setActiveRow(row);
    setSerpData(null);
    setShowRawJson(false);
    setSerpLoading(true);
    trackEvent("studio1_serp_drawer_opened", { keyword: row.keyword, kd: row.kd });

    try {
      const token = await getToken();
      const data = await apiFetchV2<SerpDrawerData>(
        `/api/v1/intelligence/serp/${encodeURIComponent(row.keyword)}/top100?location=US`,
        token,
        { workspaceId: activeWs.id }
      );
      setSerpData(data);
    } catch {
      setSerpData({
        keyword: row.keyword,
        organicResults: [],
        paaQuestions: [
          `What is the best ${row.keyword} for agencies?`,
          `How much does ${row.keyword} cost?`,
        ],
        adHooks: ["Automate technical SEO fixes in 1 click"],
        rawPayload: { keyword: row.keyword, note: "Fallback preview" },
      });
    } finally {
      setSerpLoading(false);
    }
  };

  const persistKeywordsToStrategy = async (items: KeywordLabRow[], createDrafts = true) => {
    if (!items.length) return;
    setStatusNotice("");
    try {
      const token = await getToken();
      const res = await apiFetchV2<{ trackedKeywordsAdded: number; contentDraftsCreated: number }>(
        "/api/v1/intelligence/strategy",
        token,
        {
          method: "POST",
          workspaceId: activeWs.id,
          body: {
            domain: activeWs.domain,
            createDrafts,
            keywords: items.map((r) => ({
              keyword: r.keyword,
              location: "US",
              device: "desktop",
              searchVolume: r.volume,
              cpc: r.cpcNum,
              cluster: r.cluster,
            })),
          },
        }
      );
      setAddedIds((prev) => Array.from(new Set([...prev, ...items.map((r) => r.id)])));
      setStatusNotice(
        `Saved ${res.trackedKeywordsAdded} keyword(s) to Studio 4 Rank Radar & ${res.contentDraftsCreated} brief(s) to Studio 2.`
      );
    } catch (err: any) {
      setStatusNotice(err?.message || "Failed to persist strategy.");
    }
  };

  const persistOutreachProspect = async (
    prospects: Array<{ prospectDomain: string; contactEmail?: string; campaignType?: "BROKEN_LINK" | "UNLINKED_MENTION" | "LINK_GAP" }>
  ) => {
    try {
      const token = await getToken();
      await apiFetchV2("/api/v1/intelligence/outreach-prospects", token, {
        method: "POST",
        workspaceId: activeWs.id,
        body: { domain: activeWs.domain, prospects },
      });
      setPitchedDomains((prev) =>
        Array.from(new Set([...prev, ...prospects.map((p) => p.prospectDomain)]))
      );
      setStatusNotice(`Queued ${prospects.length} link prospect(s) to Studio 3 Outreach Pipeline.`);
    } catch (err: any) {
      setStatusNotice(err?.message || "Failed to queue link prospect.");
    }
  };

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (segment === "high-cpc" && row.cpcNum < 5.0) return false;
      if (segment === "aio-gaps" && row.category !== "aio-gap" && row.aiOverview === "Cited #1") {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return row.keyword.toLowerCase().includes(q) || row.cluster.toLowerCase().includes(q);
    });
  }, [rows, segment, searchQuery]);

  const allSelected =
    filteredRows.length > 0 && filteredRows.every((r) => selectedIds.includes(r.id));

  const toggleAll = () => {
    if (allSelected) setSelectedIds([]);
    else setSelectedIds(filteredRows.map((r) => r.id));
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const exportCsv = () => {
    const headers = "Keyword,Cluster,Volume,KD,Intent,CPC,Rank Battle,AI Overview\n";
    const csvRows = filteredRows
      .map(
        (r) =>
          `"${r.keyword}","${r.cluster}",${r.volume},${r.kd},${r.intent},${r.cpc},"${r.rankBattle}","${r.aiOverview}"`
      )
      .join("\n");
    const blob = new Blob([headers + csvRows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revolus-keyword-lab.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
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
          {cacheBadge && <span className="studios-chip s-mono">{cacheBadge}</span>}
          {tab === "overview" && (
            <>
              <button type="button" onClick={runCompetitorOverlap} disabled={scanBusy} className="studios-ctrl-btn">
                {scanBusy ? "Syncing..." : "Sync Venn Overlap"}
              </button>
              <button type="button" onClick={() => switchTab("keywords")} className="studios-btn-white">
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
                onClick={() =>
                  persistKeywordsToStrategy(rows.filter((r) => selectedIds.includes(r.id)))
                }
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

      {statusNotice && (
        <div className="mx-[24px] mt-[12px] rounded-md border border-[#1E2430] bg-[#101319] px-3 py-2 text-[12px] text-[#34D399]">
          {statusNotice}
        </div>
      )}

      {tab === "keywords" && (
        <div className="studios-content">
          <div className="studios-l1-grid">
            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">FILTERED OPPORTUNITY VOLUME</span>
                <span className="text-[11px] font-medium text-[#64748B] s-num">
                  {rows.length} Keywords
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="studios-l1-val s-num">
                    {rows.reduce((s, r) => s + r.volume, 0).toLocaleString()}
                  </div>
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
                  <span className="studios-l1-val s-num">
                    KD {rows.length ? Math.round(rows.reduce((s, r) => s + r.kd, 0) / rows.length) : 25}
                  </span>
                  <span className="text-[12px] text-[#94A3B8]">vs {activeWs.domain}</span>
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

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-[4px] rounded-[7px] border border-[#1E2430] bg-[#101319] p-[3px]">
              {(
                [
                  { id: "quick-wins", label: "Quick Wins" },
                  { id: "high-cpc", label: "High-CPC $5+" },
                  { id: "aio-gaps", label: "AI Overview Gaps" },
                  { id: "all", label: `All Gaps (${rows.length})` },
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

            <div className="flex items-center gap-2">
              <div className="flex w-[260px] items-center gap-[8px] rounded-[7px] border border-[#1E2430] bg-[#101319] px-[11px] py-[6px] text-[12px] text-[#64748B]">
                <SearchIcon />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") runLiveKeywordAnalysis();
                  }}
                  placeholder="Search keyword or cluster..."
                  className="w-full bg-transparent text-[12px] text-white outline-none placeholder:text-[#64748B]"
                />
              </div>
              <button
                type="button"
                disabled={scanBusy}
                onClick={runLiveKeywordAnalysis}
                className="studios-btn-outline"
              >
                {scanBusy ? "Scanning..." : "Live Scan"}
              </button>
            </div>
          </div>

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
                        onClick={() => openSerpDrawer(r)}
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
                            <span className="studios-dot" style={{ background: DOT_COLORS[r.intentTone] }} />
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
                            <span className="inline-flex items-center gap-[6px] text-[12px] font-medium text-[#34D399]">
                              <span className="studios-dot" style={{ background: "#10B981" }} />
                              Added
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => persistKeywordsToStrategy([r])}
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
          </div>
        </div>
      )}

      {tab === "overview" && (
        <div className="studios-content">
          <div className="studios-l1-grid">
            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">3-WAY KEYWORD OVERLAP</span>
                <span className="s-num text-[12px] font-medium text-[#34D399]">
                  {vennStats.overlapPct}% Win Rate
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="rounded border border-[#1E2430] bg-[#0A0C10] p-2">
                  <div className="s-mono text-lg font-semibold text-white">{vennStats.targetUnique}</div>
                  <div className="text-[10px] text-[#64748B]">Your Unique</div>
                </div>
                <div className="rounded border border-[#1E2430] bg-[#0A0C10] p-2">
                  <div className="s-mono text-lg font-semibold text-[#38BDF8]">{vennStats.shared}</div>
                  <div className="text-[10px] text-[#64748B]">Shared Battle</div>
                </div>
                <div className="rounded border border-[#1E2430] bg-[#0A0C10] p-2">
                  <div className="s-mono text-lg font-semibold text-[#34D399]">{vennStats.untappedGap}</div>
                  <div className="text-[10px] text-[#64748B]">Untapped Gap</div>
                </div>
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">UNTAPPED KEYWORD DEMAND</span>
                <span className="s-num text-[11px] font-medium text-[#64748B]">
                  {vennStats.untappedGap} Total Gaps
                </span>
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
              </div>
            </div>

            <div className="studios-l1-card">
              <div className="flex items-center justify-between">
                <span className="studios-l1-title">RIVAL AUTHORITY &amp; LINK GAP</span>
                <StatusDot tone="amber" textClass="text-[#FBBF24]">
                  4 Brand Ads
                </StatusDot>
              </div>
              <div>
                <div className="studios-l1-val s-num">$42.8k</div>
                <div className="mt-[4px] text-[11.5px] text-[#94A3B8]">
                  64 high-DR link gaps (Avg DR 82)
                </div>
              </div>
            </div>
          </div>

          <div className="studios-card">
            <div className="studios-card-head">
              <div>
                <div className="text-[13px] font-semibold text-white">Fastest Wins to Target Now</div>
                <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                  Click + Strategy to persist targets into Studio 2 &amp; Studio 4
                </div>
              </div>
              <button type="button" onClick={() => switchTab("keywords")} className="studios-btn-outline">
                Open Keyword Lab →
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
      )}

      {tab === "ads" && (
        <div className="studios-content">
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
                    desc: "Scale organic pipeline with automated technical audits, schema workflows, and executive GA4 attribution.",
                    hook: '"14-Day Free Trial"',
                    spend: "$8.4k/mo",
                  },
                  {
                    domain: "scaleops.ai/automation",
                    alert: false,
                    cpcTag: "$6.85 CPC",
                    title: "Automate Technical SEO Fixes Without Waiting on Dev Sprints",
                    desc: "Deploy structured data, canonicals, and redirects across 10,000+ pages in one click.",
                    hook: '"No Dev Sprints"',
                    spend: "$6.2k/mo",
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
                  <div className="text-[13px] font-semibold text-white">High-Authority Link Prospects</div>
                  <div className="mt-[2px] text-[11.5px] text-[#64748B]">
                    Queue prospects directly into Studio 3 Outreach Campaigns
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push("/studios/execution?tab=outreach")}
                  className="studios-btn-indigo"
                >
                  Open Studio 3 Outreach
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
                    { dom: "techcrunch.com", dr: 92, sig: "Broken 404 Link", tone: "green" as const, em: "sarah.k@techcrunch.com", type: "BROKEN_LINK" as const },
                    { dom: "searchengineland.com", dr: 88, sig: "Unlinked Mention", tone: "sky" as const, em: "editors@sel.com", type: "UNLINKED_MENTION" as const },
                    { dom: "hubspot.com", dr: 91, sig: "Links to 2 Rivals", tone: "indigo" as const, em: "content@hubspot.com", type: "LINK_GAP" as const },
                  ].map((p) => {
                    const done = pitchedDomains.includes(p.dom);
                    return (
                      <tr key={p.dom}>
                        <td className="s-mono font-medium text-white">{p.dom}</td>
                        <td className="s-mono font-semibold">{p.dr}</td>
                        <td>
                          <StatusDot tone={p.tone}>{p.sig}</StatusDot>
                        </td>
                        <td className="s-mono text-[11px] text-[#94A3B8]">{p.em}</td>
                        <td style={{ textAlign: "right" }}>
                          <button
                            type="button"
                            onClick={() =>
                              persistOutreachProspect([
                                { prospectDomain: p.dom, contactEmail: p.em, campaignType: p.type },
                              ])
                            }
                            className="studios-btn-outline"
                          >
                            {done ? "✓ Queued" : "Add to Pitch List"}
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

      {/* Level 3 560px Slide-Over SERP Drawer */}
      {activeRow && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-black/55 backdrop-blur-xs"
          onClick={() => setActiveRow(null)}
        >
          <div
            className="flex h-full w-full max-w-[560px] flex-col overflow-y-auto border-l border-[#242A38] bg-[#0D1016] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#1E2430] pb-4">
              <div>
                <div className="s-mono text-[11px] text-[#64748B]">
                  LEVEL 3 DIAGNOSTIC · {activeRow.cluster}
                </div>
                <h3 className="mt-1 text-[17px] font-semibold text-white">{activeRow.keyword}</h3>
              </div>
              <button type="button" onClick={() => setActiveRow(null)} className="studios-btn-outline">
                Close
              </button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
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

            <div className="mt-4 rounded-[8px] border border-[#1E2430] bg-[#101319] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  People Also Ask (PAA) → Content Studio FAQ
                </span>
                <button
                  type="button"
                  onClick={() => persistKeywordsToStrategy([activeRow], true)}
                  className="studios-btn-outline"
                >
                  [Send to Content Studio as FAQ]
                </button>
              </div>
              <div className="space-y-1.5">
                {(serpData?.paaQuestions || []).map((q, i) => (
                  <div key={q} className="rounded border border-[#1A1F29] bg-[#0A0C10]">
                    <button
                      type="button"
                      onClick={() => setOpenPaaIdx(openPaaIdx === i ? null : i)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-white"
                    >
                      <span>{q}</span>
                      <span className="s-mono text-[#64748B]">{openPaaIdx === i ? "−" : "+"}</span>
                    </button>
                    {openPaaIdx === i && (
                      <div className="border-t border-[#1A1F29] px-3 py-2 text-[11.5px] text-[#94A3B8]">
                        Recommended FAQPage JSON-LD heading for {activeWs.domain}.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[8px] border border-[#1E2430] bg-[#101319] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Top 100 SERP Anatomy {serpLoading ? "(Loading...)" : ""}
                </span>
                <button
                  type="button"
                  onClick={() => setShowRawJson((v) => !v)}
                  className="studios-btn-outline"
                >
                  {showRawJson ? "Table View" : "Raw JSON"}
                </button>
              </div>

              {showRawJson ? (
                <pre className="max-h-60 overflow-auto rounded bg-[#080A0D] p-3 font-mono text-[10.5px] text-[#CBD5E1]">
                  {JSON.stringify(serpData?.rawPayload || {}, null, 2)}
                </pre>
              ) : (
                <div className="max-h-52 space-y-2 overflow-y-auto">
                  {(serpData?.organicResults || []).length === 0 ? (
                    <div className="text-xs text-[#64748B]">
                      {serpLoading ? "Fetching live SERP results..." : activeRow.aioSummary}
                    </div>
                  ) : (
                    serpData?.organicResults.map((res) => (
                      <div
                        key={res.position}
                        className="rounded border border-[#1A1F29] bg-[#0A0C10] px-3 py-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">
                            #{res.position} · {res.domain}
                          </span>
                        </div>
                        <div className="truncate text-[11px] text-[#94A3B8]">{res.title}</div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="mt-auto flex gap-2 border-t border-[#1E2430] pt-4">
              <button
                type="button"
                onClick={() => {
                  persistKeywordsToStrategy([activeRow], true);
                  setActiveRow(null);
                }}
                className="studios-btn-white flex-1 justify-center py-2"
              >
                + Add Brief &amp; Send to Studios 2 &amp; 4
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Studio1Intelligence() {
  return (
    <StudioShell activeStudio="intel">
      <Studio1Inner />
    </StudioShell>
  );
}
