
"use client";

import Link from "next/link";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Boxes,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Command,
  Compass,
  Database,
  Download,
  Eye,
  Filter,
  Gauge,
  BrainCircuit,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const priceHistory = [
  { time: "09:00", price: 47.2 },
  { time: "10:00", price: 47.8 },
  { time: "11:00", price: 46.9 },
  { time: "12:00", price: 48.1 },
  { time: "13:00", price: 48.7 },
  { time: "14:00", price: 48.2 },
  { time: "15:00", price: 49.4 },
  { time: "16:00", price: 50.1 },
  { time: "17:00", price: 49.7 },
  { time: "18:00", price: 51.2 },
  { time: "19:00", price: 50.8 },
  { time: "20:00", price: 52.1 },
];

const assets = [
  {
    name: "AK-47 | Redline",
    image: "/images/skins/ak47-redline.png",
    category: "Rifle · Field-Tested",
    symbol: "AK",
    color: "orange",
    lowest: 48.2,
    highest: 52.4,
    fair: 50.1,
    spread: 8.71,
    change: 4.82,
    volume: "1,284",
    signal: "Opportunity",
  },
  {
    name: "AWP | Asiimov",
    image: "/images/skins/awp-asiimov.png",
    category: "Sniper Rifle · Field-Tested",
    symbol: "AW",
    color: "purple",
    lowest: 91.5,
    highest: 98.0,
    fair: 95.2,
    spread: 7.10,
    change: 2.31,
    volume: "846",
    signal: "Watch",
  },
  {
    name: "Karambit | Doppler",
    image: "/images/skins/karambit-doppler.png",
    category: "Knife · Factory New",
    symbol: "KD",
    color: "blue",
    lowest: 725,
    highest: 748,
    fair: 738,
    spread: 3.17,
    change: -1.24,
    volume: "129",
    signal: "Stable",
  },
  {
    name: "M4A4 | Howl",
    image: "/images/skins/m4a4-howl.png",
    category: "Rifle · Factory New",
    symbol: "MH",
    color: "red",
    lowest: 1840,
    highest: 1925,
    fair: 1882,
    spread: 4.62,
    change: 6.42,
    volume: "42",
    signal: "Opportunity",
  },
];

const marketplaces = [
  { name: "Skinport", status: "Connected", latency: "1.2s", coverage: "98.4%" },
  { name: "CSFloat", status: "Connected", latency: "0.8s", coverage: "96.1%" },
  { name: "BUFF163", status: "Simulated", latency: "—", coverage: "91.7%" },
  { name: "DMarket", status: "Simulated", latency: "—", coverage: "89.2%" },
];

const money = (value: number) =>
  "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 });

function MetricCard({
  label,
  value,
  change,
  icon: Icon,
  positive = true,
  note,
}: {
  label: string;
  value: string;
  change: string;
  icon: typeof Activity;
  positive?: boolean;
  note: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span className="metric-label">{label}</span>
        <span className="metric-icon"><Icon size={18} /></span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className={positive ? "change positive" : "change negative"}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </span>
        <span className="metric-note">{note}</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [period, setPeriod] = useState("24H");
  const [search, setSearch] = useState("");

  const filteredAssets = useMemo(
    () =>
      assets.filter((asset) =>
        asset.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  return (
    <>
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> DIGITAL ASSET INTELLIGENCE</div>
              <h1>Market Overview</h1>
              <p className="page-description">
                Unified intelligence across digital asset marketplaces.
              </p>
            </div>
            <div className="heading-actions">
              <button className="secondary-button"><Download size={15} /> Export</button>
              <button className="primary-button"><Sparkles size={15} /> Intelligence Report</button>
            </div>
          </div>

          <div className="demo-banner">
            <div className="demo-banner-icon"><ShieldCheck size={17} /></div>
            <div>
              <strong>Demonstration environment</strong>
              <span>All market figures, marketplace feeds and AI signals on this screen are simulated sample data.</span>
            </div>
            <span className="demo-tag">NOT LIVE MARKET DATA</span>
          </div>

          <div className="section-heading">
            <div>
              <h2>Market snapshot</h2>
              <p>High-level view of tracked digital asset activity</p>
            </div>
            <button className="filter-button"><Filter size={15} /> All asset categories <ChevronDown size={14} /></button>
          </div>

          <div className="metrics-grid">
            <MetricCard label="Tracked Assets" value="2,486" change="+12.8%" icon={Boxes} note="vs. previous period" />
            <MetricCard label="Marketplace Sources" value="12" change="+2 sources" icon={Compass} note="coverage expansion" />
            <MetricCard label="Average Price Spread" value="6.42%" change="+1.24%" icon={Gauge} note="cross-market variance" positive={false} />
            <MetricCard label="Opportunity Signals" value="38" change="+8 today" icon={Zap} note="potential price gaps" />
          </div>

          <div className="dashboard-grid">
            <section className="panel chart-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-title-row">
                    <h2>Market price movement</h2>
                    <span className="small-live"><span /> DEMO FEED</span>
                  </div>
                  <p>Illustrative aggregated asset price index</p>
                </div>
                <div className="period-switch">
                  {["1H", "24H", "7D", "30D"].map((item) => (
                    <button
                      key={item}
                      className={period === item ? "selected" : ""}
                      onClick={() => setPeriod(item)}
                    >{item}</button>
                  ))}
                </div>
              </div>
              <div className="chart-summary">
                <div className="chart-price">$52.10 <span className="change positive"><ArrowUpRight size={14} /> 3.84%</span></div>
                <div className="chart-subtitle">Illustrative index value · USD</div>
              </div>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={priceHistory} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#18c995" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#18c995" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#202d40" strokeDasharray="3 5" vertical={false} />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#728198", fontSize: 11 }} />
                    <YAxis domain={["dataMin - 2", "dataMax + 2"]} axisLine={false} tickLine={false} tick={{ fill: "#728198", fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{ background: "#111c2c", border: "1px solid #29394d", borderRadius: 9, color: "#fff" }}
                      labelStyle={{ color: "#8fa0b7" }}
                      formatter={(value) => [money(Number(value)), "Index"]}
                    />
                    <Area type="monotone" dataKey="price" stroke="#18c995" strokeWidth={2.3} fill="url(#priceGradient)" activeDot={{ r: 5, fill: "#18c995", stroke: "#0b1421", strokeWidth: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-footer">
                <span><i className="legend-dot" /> Aggregated market index</span>
                <span>Sample data · Illustrative only</span>
              </div>
            </section>

            <section className="panel opportunity-panel">
              <div className="panel-header">
                <div>
                  <div className="panel-title-row"><h2>Market opportunities</h2><span className="count-badge">04</span></div>
                  <p>Potential cross-market price discrepancies</p>
                </div>
                <button className="more-button" aria-label="More options"><MoreHorizontal size={19} /></button>
              </div>
              <div className="opportunity-list">
                {[
                  { name: "AK-47 | Redline",
    image: "/images/skins/ak47-redline.png", market: "Skinport → CSFloat", gap: "+8.71%", amount: "$4.20", tone: "green" },
                  { name: "AWP | Asiimov",
    image: "/images/skins/awp-asiimov.png", market: "CSFloat → BUFF163", gap: "+7.10%", amount: "$6.50", tone: "green" },
                  { name: "M4A4 | Howl",
    image: "/images/skins/m4a4-howl.png", market: "DMarket → Skinport", gap: "+4.62%", amount: "$85.00", tone: "green" },
                  { name: "Karambit | Doppler",
    image: "/images/skins/karambit-doppler.png", market: "BUFF163 → CSFloat", gap: "+3.17%", amount: "$23.00", tone: "amber" },
                ].map((item) => (
                  <div className="opportunity-item" key={item.name}>
                    <div className={`asset-mini ${item.tone}`}>{item.name.slice(0, 2)}</div>
                    <div className="opportunity-info">
                      <strong>{item.name}</strong>
                      <span>{item.market}</span>
                    </div>
                    <div className="opportunity-value">
                      <strong className={item.tone}>{item.gap}</strong>
                      <span>{item.amount} spread</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/workspace/price-intelligence" className="panel-link">
                Explore all signals <ArrowUpRight size={15} />
              </Link>
            </section>
          </div>

                    <section className="category-explorer">
            <div className="section-heading">
              <div>
                <h2>Asset Category Explorer</h2>
                <p>Explore specialized intelligence across CS2 asset categories</p>
              </div>
              <span className="demo-tag">CATEGORY OVERVIEW</span>
            </div>

            <div className="category-grid">
              {[
                {
                  name: "Rifle",
                  image: "/images/categories/rifle.jpg",
                  focus: "Price Volatility Intelligence",
                  description: "Price movement and market spread analysis",
                  href: "/categories/rifle",
                },
                {
                  name: "Pistol",
                  image: "/images/categories/pistol.jpg",
                  focus: "Liquidity Intelligence",
                  description: "Market depth and trading activity",
                  href: "/categories/pistol",
                },
                {
                  name: "AWP",
                  image: "/images/categories/awp.jpg",
                  focus: "Premium Valuation Intelligence",
                  description: "Premium asset pricing and market variance",
                  href: "/categories/awp",
                },
                {
                  name: "Knife",
                  image: "/images/categories/knife.jpg",
                  focus: "Rarity Intelligence",
                  description: "Collectible rarity and premium factors",
                  href: "/categories/knife",
                },
                {
                  name: "Gloves",
                  image: "/images/categories/gloves.jpg",
                  focus: "Wear & Collectible Intelligence",
                  description: "Wear condition and collectible attributes",
                  href: "/categories/gloves",
                },
                {
                  name: "Stickers",
                  image: "/images/categories/stickers.jpg",
                  focus: "Collection Intelligence",
                  description: "Rarity and collection-level analysis",
                  href: "/categories/stickers",
                },
              ].map((category) => (
                <Link
                  href={category.href}
                  key={category.name}
                  className="category-card"
                >
                  <div className="category-image">
                    <img src={category.image} alt={`${category.name} category`} />
                    <span className="category-image-overlay" />
                    <span className="category-open">EXPLORE <ArrowUpRight size={13} /></span>
                  </div>
                  <div className="category-content">
                    <span className="category-label">CS2 ASSET CATEGORY</span>
                    <h3>{category.name}</h3>
                    <strong>{category.focus}</strong>
                    <p>{category.description}</p>
                  </div>
                </Link>
              ))}
            </div>
            <p className="category-disclaimer">
              Category intelligence capabilities are under development. Displayed
              descriptions indicate analysis focus, not verified live analytics.
            </p>
          </section>
<div className="lower-grid">
            <section className="panel assets-panel">
              <div className="panel-header">
                <div>
                  <h2>Tracked assets</h2>
                  <p>Cross-marketplace price intelligence</p>
                </div>
                <div className="table-actions">
                  <div className="table-search"><Search size={14} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search assets..." /></div>
                  <button className="more-button"><MoreHorizontal size={19} /></button>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ASSET</th>
                      <th>LOWEST PRICE</th>
                      <th>FAIR VALUE</th>
                      <th>SPREAD</th>
                      <th>24H CHANGE</th>
                      <th>SIGNAL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAssets.map((asset) => (
                      <tr key={asset.name}>
                        <td>
                          <div className="asset-cell">
                            <div className="asset-icon" style={{
                              width: 76,
                              height: 48,
                              minWidth: 76,
                              borderRadius: 8,
                              overflow: "hidden",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "rgba(255,255,255,0.04)"
                            }}>
                              <img
                                src={asset.image}
                                alt={asset.name}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "contain"
                                }}
                              />
                            </div>
                            <div><strong>{asset.name}</strong><span>{asset.category}</span></div>
                          </div>
                        </td>
                        <td className="price-cell">{money(asset.lowest)}</td>
                        <td className="price-cell">{money(asset.fair)}</td>
                        <td><span className="spread-pill">{asset.spread.toFixed(2)}%</span></td>
                        <td><span className={asset.change >= 0 ? "change positive" : "change negative"}>{asset.change >= 0 ? "+" : ""}{asset.change.toFixed(2)}%</span></td>
                        <td><span className={`signal-pill ${asset.signal.toLowerCase()}`}>{asset.signal}</span></td>
                      </tr>
                    ))}
                    {filteredAssets.length === 0 && (
                      <tr><td colSpan={6} className="empty-state">No matching assets found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="table-footer"><span>Showing {filteredAssets.length} of 2,486 tracked assets</span><Link href="/workspace/price-intelligence">View asset intelligence <ArrowUpRight size={14} /></Link></div>
            </section>

            <section className="panel sources-panel">
              <div className="panel-header">
                <div>
                  <h2>Marketplace coverage</h2>
                  <p>Source connectivity overview</p>
                </div>
                <button className="more-button"><MoreHorizontal size={19} /></button>
              </div>
              <div className="coverage-total">
                <div><strong>12</strong><span>marketplace sources</span></div>
                <div className="coverage-indicator"><span style={{ width: "76%" }} /></div>
                <span className="coverage-caption">4 of 12 sources shown in this preview</span>
              </div>
              <div className="source-list">
                {marketplaces.map((market) => (
                  <div className="source-item" key={market.name}>
                    <div className="source-logo">{market.name.slice(0, 1)}</div>
                    <div className="source-info"><strong>{market.name}</strong><span>{market.latency} latency · {market.coverage} coverage</span></div>
                    <span className={`source-status ${market.status === "Connected" ? "connected" : "simulated"}`}>
                      <i />{market.status}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/workspace/marketplaces" className="panel-link">
                Manage data sources <ArrowUpRight size={15} />
              </Link>
            </section>
          </div>


          <footer className="footer">
            <span>© 2026 DAMIP · Digital Asset Market Intelligence Platform</span>
            <span><span className="footer-dot" /> Demo environment · No live marketplace connection</span>
            <span>Built for market intelligence</span>
          </footer>
    </>
  );
}