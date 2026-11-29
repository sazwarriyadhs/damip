"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  Boxes,
  BrainCircuit,
  ChevronDown,
  Clock3,
  Database,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Search,
  Settings2,
  Wallet,
  Zap,
} from "lucide-react";

const analyticsItems = [
  { label: "Market Overview", href: "/", icon: LayoutDashboard },
  { label: "Price Intelligence", href: "/workspace/price-intelligence", icon: BarChart3, count: "4" },
  { label: "Marketplaces", href: "/workspace/marketplaces", icon: Boxes },
  { label: "Portfolio Analytics", href: "/workspace/portfolio-analytics", icon: Wallet },
  { label: "SkinScanner AI", href: "/workspace/skinscanner-ai", icon: BrainCircuit },
];

const platformItems = [
  { label: "Data Sources", href: "/workspace/data-sources", icon: Database },
  { label: "Market Signals", href: "/workspace/market-signals", icon: Zap },
  { label: "Settings", href: "/workspace/settings", icon: Settings2 },
];

function getPageTitle(pathname: string) {
  const allItems = [...analyticsItems, ...platformItems];
  return allItems.find((item) => item.href === pathname)?.label ?? "Workspace";
}

export default function DamipShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenu, setMobileMenu] = useState(false);
  const pageTitle = getPageTitle(pathname);

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div
          className="brand"
          style={{
            minHeight: "90px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Link href="/" onClick={() => setMobileMenu(false)}>
            <img
              src="/damip_logo.png"
              alt="DAMIP - Digital Asset Market Intelligence Platform"
              style={{
                width: "250px",
                height: "82px",
                maxWidth: "100%",
                objectFit: "contain",
                objectPosition: "left center",
              }}
            />
          </Link>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace">
          <div className="workspace-avatar">D</div>
          <div className="workspace-info">
            <strong>Demo Workspace</strong>
            <span>Market Intelligence</span>
          </div>
          <ChevronDown size={15} />
        </div>

        <div className="nav-section-label">ANALYTICS</div>
        <nav className="main-nav">
          {analyticsItems.map(({ label, href, icon: Icon, count }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`nav-item ${active ? "active" : ""}`}
                onClick={() => setMobileMenu(false)}
                style={{ textDecoration: "none" }}
              >
                <Icon size={18} />
                <span>{label}</span>
                {count && <span className="nav-count">{count}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="nav-section-label integrations-label">PLATFORM</div>
        <nav className="main-nav">
          {platformItems.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`nav-item ${pathname === href ? "active" : ""}`}
              onClick={() => setMobileMenu(false)}
              style={{ textDecoration: "none" }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === "Market Signals" && <span className="signal-dot" />}
            </Link>
          ))}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-status">
          <div className="status-heading">
            <span className="live-dot" /> SYSTEM STATUS
            <span className="status-operational">DEMO</span>
          </div>
          <div className="status-row">
            <span>API Gateway</span>
            <strong>Online</strong>
          </div>
          <div className="status-row">
            <span>Data Pipeline</span>
            <strong>Simulated</strong>
          </div>
          <div className="status-row">
            <span>Intelligence</span>
            <strong>Demo mode</strong>
          </div>
        </div>

        <div className="profile">
          <div className="profile-avatar">DA</div>
          <div className="profile-info">
            <strong>Demo Analyst</strong>
            <span>Free workspace</span>
          </div>
          <MoreHorizontal size={19} />
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
            >
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="environment-pill">
              <span /> SIMULATED ENVIRONMENT
            </div>
            <button className="icon-button" aria-label="Search">
              <Search size={18} />
            </button>
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>
            <div className="topbar-divider" />
            <div className="topbar-date">
              <Clock3 size={15} /> Market session · Demo
            </div>
          </div>
        </header>

        <div className="content">{children}</div>
      </section>
    </main>
  );
}
