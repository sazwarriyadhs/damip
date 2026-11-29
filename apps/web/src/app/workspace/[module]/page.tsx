"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  RefreshCw, Download, Search, ShieldCheck
} from "lucide-react";

const modules: Record<string, any> = {
  "price-intelligence": {
    title: "Price Intelligence",
    description: "Cross-marketplace asset pricing and fair value analysis.",
    endpoint: "assets",
    columns: ["name", "category", "lowest", "highest", "fair_value", "spread", "signal"]
  },
  marketplaces: {
    title: "Marketplaces",
    description: "Marketplace directory, connector status and coverage.",
    endpoint: "marketplaces",
    columns: ["name", "status", "coverage", "latency", "mode"]
  },
  "portfolio-analytics": {
    title: "Portfolio Analytics",
    description: "Illustrative holdings, valuation and portfolio performance.",
    endpoint: "portfolio",
    columns: ["asset", "quantity", "average_cost", "estimated_value", "unrealized_pnl"]
  },
  "market-signals": {
    title: "Market Signals",
    description: "Potential market movements and cross-market discrepancies.",
    endpoint: "signals",
    columns: ["asset", "type", "severity", "spread", "status"]
  },
  "data-sources": {
    title: "Data Sources",
    description: "Ingestion pipeline, data freshness and normalisation monitoring.",
    endpoint: "data-sources",
    columns: ["pipeline_status", "last_run", "records_processed", "normalisation", "sources"]
  },
  settings: {
    title: "Settings & API",
    description: "Platform environment and API configuration.",
    endpoint: "settings",
    columns: ["environment", "data_mode", "api_version", "authentication"]
  }
};

const moneyFields = ["lowest", "highest", "fair_value", "average_cost", "estimated_value", "unrealized_pnl"];

function display(value: any, key: string) {
  if (value === null || value === undefined) return "—";
  if (moneyFields.includes(key) && typeof value === "number") {
    return "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }
  if (typeof value === "number") return value.toLocaleString("en-US");
  return String(value);
}

export default function ModulePage() {
  const params = useParams<{ module: string }>();
  const slug = params.module;
  const config = modules[slug];

  const [payload, setPayload] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [intelligence, setIntelligence] = useState<any>(null);
  const [intelligenceError, setIntelligenceError] = useState("");

  async function loadData() {
    if (!config) return;

    setLoading(true);
    setError("");
    setIntelligenceError("");
    setIntelligence(null);

    try {
      const response = await fetch(
        `http://localhost:8081/api/v1/${config.endpoint}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error(`Go API returned ${response.status}`);
      }

      const result = await response.json();
      setPayload(result);

      if (slug === "price-intelligence") {
        try {
          const endpoints = [
            "overview",
            "fair-value?price=50&samples=5",
            "opportunities",
            "anomalies"
          ];

          const results = await Promise.all(
            endpoints.map(async (endpoint) => {
              const res = await fetch(
                `http://localhost:8001/api/v1/intelligence/${endpoint}`,
                { cache: "no-store" }
              );

              if (!res.ok) {
                throw new Error(`Python API returned ${res.status}`);
              }

              return res.json();
            })
          );

          setIntelligence({
            overview: results[0],
            fairValue: results[1],
            opportunities: results[2],
            anomalies: results[3]
          });
        } catch (err) {
          setIntelligenceError(
            err instanceof Error ? err.message : "Intelligence API unavailable"
          );
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load API data");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadData();
  }, [slug]);

  const rows = useMemo(() => {
    const data = payload?.data;
    const list = slug === "portfolio-analytics" && Array.isArray(data?.holdings) ? data.holdings : Array.isArray(data) ? data : data ? [data] : [];

    return list.filter((row: any) =>
      JSON.stringify(row).toLowerCase().includes(search.toLowerCase())
    );
  }, [payload, search]);

  function exportCSV() {
    if (!rows.length) return;

    const columns = Object.keys(rows[0]);
    const csv = [
      columns.join(","),
      ...rows.map((row: any) =>
        columns.map((key) =>
          JSON.stringify(row[key] ?? "")
        ).join(",")
      )
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${slug}-demo.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  if (!config) {
    return <main style={{ padding: 50 }}>Module not found.</main>;
  }

  return (
    <section style={{ padding: 0, maxWidth: 'none', margin: 0 }}>
          <div style={{ color: "#45d7aa", fontSize: 10, letterSpacing: 2 }}>DIGITAL ASSET INTELLIGENCE</div>
          <h1 style={{ fontSize: 29, margin: "12px 0 8px" }}>{config.title}</h1>
          <p style={{ color: "#8998ad", marginTop: 0 }}>{config.description}</p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "25px 0" }}>
            <div style={{ padding: 14, border: "1px solid #574729", background: "#211d16", borderRadius: 7, display: "flex", alignItems: "center", gap: 9 }}>
              <ShieldCheck size={17} color="#e8bd6b" />
              <span style={{ color: "#e8bd6b", fontSize: 11 }}>SIMULATED DATA — NOT LIVE MARKET FEEDS</span>
            </div>
          </div>

          {slug === "price-intelligence" && (
            <section style={{
              marginBottom: 24,
              padding: 20,
              background: "#0e1b29",
              border: "1px solid #254238",
              borderRadius: 10
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 18
              }}>
                <div>
                  <div style={{ color: "#4bd9ac", fontSize: 10, letterSpacing: 2 }}>
                    AI ANALYTICS
                  </div>
                  <h2 style={{ fontSize: 19, margin: "7px 0" }}>
                    Intelligence Engine
                  </h2>
                  <div style={{ color: "#8295aa", fontSize: 11 }}>
                    Rule-based demonstration analytics · Python FastAPI
                  </div>
                </div>
                <span style={{
                  color: "#e8bd6b",
                  background: "#292319",
                  border: "1px solid #574729",
                  borderRadius: 5,
                  padding: "7px 10px",
                  fontSize: 10
                }}>
                  SIMULATED
                </span>
              </div>

              {intelligenceError && (
                <div style={{
                  padding: 12,
                  color: "#ef9b91",
                  background: "#291b20",
                  borderRadius: 6,
                  fontSize: 12
                }}>
                  Intelligence service unavailable: {intelligenceError}
                  <div style={{ color: "#a9a1a0", marginTop: 5 }}>
                    Market data from Go API remains available.
                  </div>
                </div>
              )}

              {!intelligence && !intelligenceError && (
                <div style={{ color: "#8295aa", fontSize: 12 }}>
                  Loading intelligence analytics...
                </div>
              )}

              {intelligence && (
                <>
                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                    gap: 12
                  }}>
                    <div style={{
                      padding: 16,
                      background: "#142438",
                      border: "1px solid #2a4056",
                      borderRadius: 7
                    }}>
                      <div style={{ color: "#8da0b5", fontSize: 10 }}>
                        ESTIMATED FAIR VALUE
                      </div>
                      <strong style={{
                        display: "block",
                        marginTop: 9,
                        fontSize: 25,
                        color: "#54ddb2"
                      }}>
                        ${Number(
                          intelligence.fairValue?.data?.estimated_fair_value ?? 0
                        ).toFixed(2)}
                      </strong>
                      <div style={{ color: "#8295aa", fontSize: 10, marginTop: 5 }}>
                        Illustrative rule-based estimate
                      </div>
                    </div>

                    <div style={{
                      padding: 16,
                      background: "#142438",
                      border: "1px solid #2a4056",
                      borderRadius: 7
                    }}>
                      <div style={{ color: "#8da0b5", fontSize: 10 }}>
                        OPPORTUNITY SIGNALS
                      </div>
                      <strong style={{
                        display: "block",
                        marginTop: 9,
                        fontSize: 25,
                        color: "#54ddb2"
                      }}>
                        {Array.isArray(intelligence.opportunities?.data)
                          ? intelligence.opportunities.data.length
                          : 0}
                      </strong>
                      <div style={{ color: "#8295aa", fontSize: 10, marginTop: 5 }}>
                        Demonstration candidates
                      </div>
                    </div>

                    <div style={{
                      padding: 16,
                      background: "#142438",
                      border: "1px solid #2a4056",
                      borderRadius: 7
                    }}>
                      <div style={{ color: "#8da0b5", fontSize: 10 }}>
                        DETECTED ANOMALIES
                      </div>
                      <strong style={{
                        display: "block",
                        marginTop: 9,
                        fontSize: 25,
                        color: "#e8bd6b"
                      }}>
                        {Array.isArray(intelligence.anomalies?.data)
                          ? intelligence.anomalies.data.length
                          : 0}
                      </strong>
                      <div style={{ color: "#8295aa", fontSize: 10, marginTop: 5 }}>
                        Illustrative detections
                      </div>
                    </div>
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                    gap: 14,
                    marginTop: 16
                  }}>
                    <div style={{
                      padding: 15,
                      background: "#111e2d",
                      border: "1px solid #26394d",
                      borderRadius: 7
                    }}>
                      <h3 style={{ fontSize: 12, color: "#55dcb2", marginTop: 0 }}>
                        Opportunity Detection
                      </h3>
                      {(intelligence.opportunities?.data || []).map(
                        (item: any, index: number) => (
                          <div key={index} style={{
                            padding: "10px 0",
                            borderTop: "1px solid #26394d"
                          }}>
                            <strong style={{ fontSize: 11 }}>{item.asset}</strong>
                            <div style={{
                              display: "flex",
                              justifyContent: "space-between",
                              color: "#91a3b7",
                              fontSize: 10,
                              marginTop: 5
                            }}>
                              <span>Spread: {item.spread_percent}%</span>
                              <span>{item.signal}</span>
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <div style={{
                      padding: 15,
                      background: "#111e2d",
                      border: "1px solid #26394d",
                      borderRadius: 7
                    }}>
                      <h3 style={{ fontSize: 12, color: "#e8bd6b", marginTop: 0 }}>
                        Anomaly Detection
                      </h3>
                      {(intelligence.anomalies?.data || []).map(
                        (item: any, index: number) => (
                          <div key={index} style={{
                            padding: "10px 0",
                            borderTop: "1px solid #26394d"
                          }}>
                            <strong style={{ fontSize: 11 }}>{item.asset}</strong>
                            <div style={{
                              color: "#91a3b7",
                              fontSize: 10,
                              marginTop: 5
                            }}>
                              {item.type} · Severity: {item.severity}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </>
              )}
            </section>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 15 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#101a29", border: "1px solid #29394d", padding: "9px 12px", borderRadius: 6 }}>
              <Search size={15} color="#8191a7" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search records..." style={{ background: "transparent", border: 0, outline: 0, color: "#fff", minWidth: 190 }} />
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={loadData} style={buttonStyle}>
                <RefreshCw size={14} /> Refresh
              </button>
              <button onClick={exportCSV} style={buttonStyle}>
                <Download size={14} /> Export CSV
              </button>
            </div>
          </div>

          <div style={{ background: "#101a29", border: "1px solid #243449", borderRadius: 9, overflow: "hidden" }}>
            {loading && <p style={{ padding: 25, color: "#8c9bb0" }}>Loading module data...</p>}
            {error && (
              <div style={{ padding: 22, color: "#ef9b91" }}>
                API connection error: {error}
                <p style={{ color: "#8998ad" }}>Make sure the Go API is running on port 8081.</p>
              </div>
            )}

            {!loading && !error && (
              <>
                <div style={{ padding: 17, borderBottom: "1px solid #243449", color: "#8191a7", fontSize: 11 }}>
                  {rows.length} record(s) · API response: {payload?.status || "unknown"} · {payload?.mode || "unknown"}
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", whiteSpace: "nowrap" }}>
                    <thead>
                      <tr>
                        {config.columns.map((key: string) => (
                          <th key={key} style={{ textAlign: "left", padding: 14, color: "#8291a6", fontSize: 10, borderBottom: "1px solid #29394d" }}>
                            {key.replaceAll("_", " ").toUpperCase()}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row: any, index: number) => (
                        <tr key={row.id || row.name || row.asset || index}>
                          {config.columns.map((key: string) => (
                            <td key={key} style={{ padding: 14, borderBottom: "1px solid #202d3e", color: "#c5d1df", fontSize: 11 }}>
                              {display(key === "unrealized_pnl" ? row.estimated_value - (row.quantity * row.average_cost) : row[key], key)}
                            </td>
                          ))}
                        </tr>
                      ))}
                      {rows.length === 0 && (
                        <tr><td colSpan={config.columns.length} style={{ padding: 30, textAlign: "center", color: "#8191a7" }}>No matching records.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          {slug === "portfolio-analytics" && payload?.data && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginTop: 18 }}>
              {[
                ["Portfolio value", payload.data.portfolio_value],
                ["Cost basis", payload.data.cost_basis],
                ["Unrealized P/L", payload.data.unrealized_pnl],
                ["Return", `${payload.data.return_percent}%`]
              ].map(([label, value]) => (
                <div key={String(label)} style={{ padding: 18, background: "#101a29", border: "1px solid #243449", borderRadius: 8 }}>
                  <div style={{ color: "#8191a7", fontSize: 11 }}>{label}</div>
                  <strong style={{ display: "block", marginTop: 12, fontSize: 21 }}>{typeof value === "number" ? `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : value}</strong>
                </div>
              ))}
            </div>
          )}

          <footer style={{ color: "#687991", fontSize: 10, marginTop: 35 }}>
            DAMIP · Digital Asset Market Intelligence Platform · Demonstration environment
          </footer>
    </section>
  );
}

const buttonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  padding: "9px 12px",
  color: "#c4d1df",
  background: "#142236",
  border: "1px solid #2a3a50",
  borderRadius: 6,
  cursor: "pointer"
};