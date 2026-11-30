"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Boxes, Store, Zap, Activity, AlertTriangle } from "lucide-react";

type Asset = {
  id?: string;
  asset?: string;
  name?: string;
  category?: string;
  lowest?: number;
  highest?: number;
  spread?: number;
  lowest_price?: number;
  highest_price?: number;
  fair_value?: number;
  spread_percent?: number;
  change_24h?: number;
  signal?: string;
};

const assetImages: Record<string, string> = {
  "asset-001": "/images/skins/ak47-redline.png",
  "asset-002": "/images/skins/awp-asiimov.png",
  "asset-003": "/images/skins/karambit-doppler.png",
  "asset-004": "/images/skins/m4a4-howl.png",
};

const opportunityImages: Record<string, string> = {
  "AK-47 | Redline": "/images/skins/ak47-redline.png",
  "AWP | Asiimov": "/images/skins/awp-asiimov.png",
  "Karambit | Doppler": "/images/skins/karambit-doppler.png",
  "M4A4 | Howl": "/images/skins/m4a4-howl.png",
};

type Marketplace = {
  name?: string;
  marketplace?: string;
  status?: string;
  coverage?: number;
  latency?: string | number;
  connector?: string;
};

type Opportunity = {
  asset?: string;
  spread_percent?: number;
  estimated_gap?: number;
  signal?: string;
};

type Anomaly = {
  asset?: string;
  type?: string;
  severity?: string;
  status?: string;
};

type Envelope<T> = {
  data?: T;
  status?: string;
  mode?: string;
};

function unwrap<T>(value: Envelope<T> | T): T {
  if (value && typeof value === "object" && "data" in value && value.data !== undefined) {
    return value.data as T;
  }
  return value as T;
}

async function fetchApi<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

const money = (value?: number) =>
  typeof value === "number"
    ? "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 })
    : "—";

const pct = (value?: number) =>
  typeof value === "number" ? `${value.toFixed(2)}%` : "—";

export default function SkinScannerDashboard() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [marketplaces, setMarketplaces] = useState<Marketplace[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [updated, setUpdated] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const jobs = await Promise.allSettled([
      fetchApi<Envelope<Asset[]> | Asset[]>(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081"}/api/v1/assets`),
      fetchApi<Envelope<Marketplace[]> | Marketplace[]>(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081"}/api/v1/marketplaces`),
      fetchApi<Envelope<Opportunity[]> | Opportunity[]>(`${process.env.NEXT_PUBLIC_INTELLIGENCE_API_URL || "http://localhost:8001"}/api/v1/intelligence/opportunities`),
      fetchApi<Envelope<Anomaly[]> | Anomaly[]>(`${process.env.NEXT_PUBLIC_INTELLIGENCE_API_URL || "http://localhost:8001"}/api/v1/intelligence/anomalies`),
    ]);

    const failed: string[] = [];
    const labels = ["Assets API", "Marketplaces API", "Opportunities API", "Anomalies API"];

    jobs.forEach((job, index) => {
      if (job.status === "rejected") {
        failed.push(`${labels[index]}: ${String(job.reason)}`);
        return;
      }

      const result = unwrap(job.value);
      if (index === 0) setAssets(result as Asset[]);
      if (index === 1) setMarketplaces(result as Marketplace[]);
      if (index === 2) setOpportunities(result as Opportunity[]);
      if (index === 3) setAnomalies(result as Anomaly[]);
    });

    setErrors(failed);
    setUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const averageSpread = useMemo(
    () => assets.length
      ? assets.reduce((sum, item) => sum + (item.spread_percent ?? item.spread ?? 0), 0) / assets.length
      : 0,
    [assets]
  );

  const averageGap = useMemo(
    () => opportunities.length
      ? opportunities.reduce((sum, item) => sum + (item.estimated_gap || 0), 0) / opportunities.length
      : 0,
    [opportunities]
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> SKINSCANNER AI · MARKET INTELLIGENCE</div>
          <h1>SkinScanner AI</h1>
          <p className="page-description">
            Multi-marketplace pricing intelligence, valuation analysis and market signals.
          </p>
        </div>
        <div className="heading-actions">
          <button className="secondary-button" onClick={() => void load()} disabled={loading}>
            <RefreshCw size={15} /> {loading ? "Refreshing..." : "Refresh data"}
          </button>
        </div>
      </div>

      <div className="demo-banner">
        <div className="demo-banner-icon"><Activity size={17} /></div>
        <div>
          <strong>SkinScanner AI demonstration environment</strong>
          <span>All displayed prices, marketplace coverage and intelligence signals are simulated sample data. No live SkinScanner feed is connected.</span>
        </div>
        <span className="demo-tag">SIMULATED DATA</span>
      </div>

      {errors.length > 0 && (
        <section className="panel" style={{ marginBottom: 20, borderColor: "#a16207" }}>
          <div className="panel-title-row">
            <AlertTriangle size={17} color="#fbbf24" />
            <h2>Data source connection warning</h2>
          </div>
          {errors.map((error) => (
            <p key={error} style={{ color: "#fbbf24", fontSize: 12 }}>{error}</p>
          ))}
        </section>
      )}

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-top"><span className="metric-label">TRACKED ASSETS</span><span className="metric-icon"><Boxes size={18} /></span></div>
          <div className="metric-value">{assets.length}</div>
          <div className="metric-bottom"><span className="metric-note">Assets in demonstration universe</span></div>
        </div>
        <div className="metric-card">
          <div className="metric-top"><span className="metric-label">MARKETPLACES</span><span className="metric-icon"><Store size={18} /></span></div>
          <div className="metric-value">{marketplaces.length}</div>
          <div className="metric-bottom"><span className="metric-note">Marketplace source records</span></div>
        </div>
        <div className="metric-card">
          <div className="metric-top"><span className="metric-label">OPPORTUNITY SIGNALS</span><span className="metric-icon"><Zap size={18} /></span></div>
          <div className="metric-value">{opportunities.length}</div>
          <div className="metric-bottom"><span className="metric-note">Rule-based candidates</span></div>
        </div>
        <div className="metric-card">
          <div className="metric-top"><span className="metric-label">AVERAGE PRICE SPREAD</span><span className="metric-icon"><Activity size={18} /></span></div>
          <div className="metric-value">{pct(averageSpread)}</div>
          <div className="metric-bottom"><span className="metric-note">Across tracked assets</span></div>
        </div>
      </div>

      <div className="lower-grid">
        <section className="panel assets-panel">
          <div className="panel-header">
            <div>
              <h2>Asset Valuation Intelligence</h2>
              <p>Cross-market price range and illustrative fair value</p>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ASSET</th>
                  <th>CATEGORY</th>
                  <th>LOWEST</th>
                  <th>HIGHEST</th>
                  <th>FAIR VALUE</th>
                  <th>SPREAD</th>
                  <th>SIGNAL</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset, index) => (
                  <tr key={`${asset.asset || asset.name}-${index}`}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 190 }}>
                        <div style={{
                          width: 76,
                          height: 48,
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "rgba(255,255,255,0.04)",
                          borderRadius: 8,
                          overflow: "hidden"
                        }}>
                          {asset.id && assetImages[asset.id] && (
                            <img
                              src={assetImages[asset.id]}
                              alt={asset.name || asset.asset || "CS2 skin"}
                              style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            />
                          )}
                        </div>
                        <strong>{asset.asset || asset.name || "Unknown"}</strong>
                      </div>
                    </td>
                    <td>{asset.category || "—"}</td>
                    <td className="price-cell">{money(asset.lowest_price ?? asset.lowest)}</td>
                    <td className="price-cell">{money(asset.highest_price ?? asset.highest)}</td>
                    <td className="price-cell">{money(asset.fair_value)}</td>
                    <td><span className="spread-pill">{pct(asset.spread_percent ?? asset.spread)}</span></td>
                    <td><span className={`signal-pill ${(asset.signal || "watch").toLowerCase()}`}>{asset.signal || "—"}</span></td>
                  </tr>
                ))}
                {!assets.length && <tr><td colSpan={7} className="empty-state">{loading ? "Loading assets..." : "No asset data available."}</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel opportunity-panel">
          <div className="panel-header">
            <div>
              <h2>Opportunity Detection</h2>
              <p>Illustrative cross-market price gaps</p>
            </div>
          </div>
          <div className="opportunity-list">
            {opportunities.map((item, index) => (
              <div className="opportunity-item" key={`${item.asset}-${index}`}>
                {opportunityImages[item.asset || ""] ? (
                  <img
                    src={opportunityImages[item.asset || ""]}
                    alt={item.asset || "CS2 skin"}
                    style={{
                      width: 48,
                      height: 40,
                      objectFit: "contain",
                      borderRadius: 7,
                      background: "#172638",
                      border: "1px solid #2a4056",
                      padding: 2,
                      flexShrink: 0
                    }}
                  />
                ) : (
                  <div className="asset-mini green">
                    {(item.asset || "AS").slice(0, 2)}
                  </div>
                )}
                <div className="opportunity-info">
                  <strong>{item.asset || "Unknown asset"}</strong>
                  <span>{item.signal || "Signal"}</span>
                </div>
                <div className="opportunity-value">
                  <strong className="green">{pct(item.spread_percent)}</strong>
                  <span>{money(item.estimated_gap)} gap</span>
                </div>
              </div>
            ))}
            {!opportunities.length && <p className="empty-state">{loading ? "Loading signals..." : "No opportunity signals."}</p>}
          </div>
          <div className="chart-footer">Average estimated gap: {money(averageGap)}</div>
        </section>
      </div>

      <div className="lower-grid" style={{ marginTop: 20 }}>
        <section className="panel">
          <div className="panel-header">
            <div><h2>Price Anomaly Monitoring</h2><p>Illustrative deviation alerts</p></div>
          </div>
          {anomalies.map((item, index) => (
            <div className="source-item" key={`${item.asset}-${index}`}>
              <div className="source-logo"><AlertTriangle size={16} /></div>
              <div className="source-info">
                <strong>{item.asset || "Unknown asset"}</strong>
                <span>{item.type || "Price deviation"} · {item.status || "Pending"}</span>
              </div>
              <span className="source-status simulated"><i />{item.severity || "Unclassified"}</span>
            </div>
          ))}
          {!anomalies.length && <p className="empty-state">{loading ? "Loading anomalies..." : "No anomaly records."}</p>}
        </section>

        <section className="panel sources-panel">
          <div className="panel-header">
            <div><h2>Marketplace Coverage</h2><p>Connector and source overview</p></div>
          </div>
          {marketplaces.map((market, index) => (
            <div className="source-item" key={`${market.name || market.marketplace}-${index}`}>
              <div className="source-logo">{(market.name || market.marketplace || "M").slice(0, 1)}</div>
              <div className="source-info">
                <strong>{market.name || market.marketplace || "Marketplace"}</strong>
                <span>{market.connector || "Demo connector"} · Latency: {market.latency ?? "N/A"}</span>
              </div>
              <span className={`source-status ${market.status === "Connected" ? "connected" : "simulated"}`}>
                <i />{market.status || "Unspecified"}
              </span>
            </div>
          ))}
          {!marketplaces.length && <p className="empty-state">{loading ? "Loading marketplaces..." : "No marketplace records."}</p>}
        </section>
      </div>

      <div className="chart-footer" style={{ marginTop: 18 }}>
        Last updated: {updated || "—"} · {loading ? "Refreshing data..." : "Data refresh complete"} · SIMULATED
      </div>
    </>
  );
}
