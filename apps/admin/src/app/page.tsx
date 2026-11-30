"use client";

import { useCallback, useEffect, useState } from "react";

type ServiceStatus = {
  state: "checking" | "online" | "offline";
  detail: string;
};

const endpoints = [
  {
    name: "Go Core API",
    url: "http://localhost:8081/health",
    description: "Core platform API",
  },
  {
    name: "Python Intelligence Engine",
    url: "http://localhost:8001/health",
    description: "Analytics and intelligence service",
  },
  {
    name: "PostgreSQL Database",
    url: "http://localhost:8001/health/database",
    description: "Live database connection and query check",
  },
  {
    name: "Redis Cache",
    url: "http://localhost:8001/health/redis",
    description: "Live Redis PING connectivity check",
  },
];

export default function AdminDashboard() {
  const [services, setServices] = useState<ServiceStatus[]>(
    endpoints.map(() => ({
      state: "checking",
      detail: "Checking service...",
    }))
  );

  const [checking, setChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState<string>("Not checked yet");
  const [marketplaces, setMarketplaces] = useState<number | null>(null);
  const [marketplaceError, setMarketplaceError] = useState("");

  const checkServices = useCallback(async () => {
    setChecking(true);

    const results = await Promise.all(
      endpoints.map(async (endpoint): Promise<ServiceStatus> => {
        try {
          const response = await fetch(endpoint.url, {
            cache: "no-store",
          });

          if (!response.ok) {
            return {
              state: "offline",
              detail: `HTTP ${response.status}`,
            };
          }

          const result = await response.json();

          if (result.status && result.status !== "ok") {
            return {
              state: "offline",
              detail: "Health check reported an issue",
            };
          }

          return {
            state: "online",
            detail: "Health endpoint responding",
          };
        } catch {
          return {
            state: "offline",
            detail: "Connection unavailable",
          };
        }
      })
    );

    setServices(results);
    setLastChecked(new Date().toLocaleString());

    try {
      const response = await fetch(
        "http://localhost:8081/api/v1/marketplaces",
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      setMarketplaces(Array.isArray(result.data) ? result.data.length : 0);
      setMarketplaceError("");
    } catch (error) {
      setMarketplaces(null);
      setMarketplaceError(
        error instanceof Error ? error.message : "Unable to load registry"
      );
    }

    setChecking(false);
  }, []);

  useEffect(() => {
    void checkServices();
  }, [checkServices]);

  const onlineCount = services.filter(
    (service) => service.state === "online"
  ).length;

  return (
    <div className="max-w-7xl space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Platform Administration
          </div>
          <h2 className="mt-2 text-3xl font-bold text-slate-100">
            DAMIP Control Center
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Operational visibility and platform service monitoring.
          </p>
        </div>

        <button
          onClick={() => void checkServices()}
          disabled={checking}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/20 disabled:opacity-50"
        >
          {checking ? "Checking..." : "Refresh Status"}
        </button>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0d1420] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-100">
              Platform Health
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Based on live HTTP health checks
            </p>
          </div>
          <span className="text-xs text-slate-500">
            Last checked: {lastChecked}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-[#101a29] p-4">
            <p className="text-xs text-slate-400">Reachable Services</p>
            <p className="mt-2 text-3xl font-bold text-slate-100">
              {onlineCount}/{endpoints.length}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Verified health endpoints
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#101a29] p-4">
            <p className="text-xs text-slate-400">Marketplace Registry</p>
            <p className="mt-2 text-3xl font-bold text-slate-100">
              {marketplaces === null ? "—" : marketplaces}
            </p>
            <p className="mt-2 text-xs text-amber-400">
              Registry entries · simulated data
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#101a29] p-4">
            <p className="text-xs text-slate-400">Monitoring Coverage</p>
            <p className="mt-2 text-3xl font-bold text-slate-100">
              4 services
            </p>
            <p className="mt-2 text-xs text-slate-500">
              API, Intelligence, PostgreSQL and Redis
            </p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            Service Monitoring
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Current connectivity of backend services
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {endpoints.map((endpoint, index) => {
            const service = services[index];

            const color =
              service.state === "online"
                ? "text-emerald-400"
                : service.state === "offline"
                  ? "text-red-400"
                  : "text-amber-400";

            const dot =
              service.state === "online"
                ? "bg-emerald-400"
                : service.state === "offline"
                  ? "bg-red-400"
                  : "bg-amber-400";

            return (
              <div
                key={endpoint.name}
                className="rounded-xl border border-slate-800 bg-[#0d1420] p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-semibold text-slate-100">
                    {endpoint.name}
                  </h4>
                  <span className={`flex items-center gap-2 text-xs font-semibold uppercase ${color}`}>
                    <span className={`h-2 w-2 rounded-full ${dot}`} />
                    {service.state}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  {endpoint.description}
                </p>
                <p className="mt-4 text-sm text-slate-300">
                  {service.detail}
                </p>
                <p className="mt-3 break-all font-mono text-[11px] text-slate-500">
                  {endpoint.url}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-[#0d1420] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-100">
              Marketplace Registry
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Registry records returned by the Go API
            </p>
          </div>
          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-400">
            SIMULATED DATA
          </span>
        </div>

        {marketplaceError ? (
          <p className="mt-5 text-sm text-red-400">
            Registry unavailable: {marketplaceError}
          </p>
        ) : marketplaces === null ? (
          <p className="mt-5 text-sm text-slate-500">
            Loading marketplace registry...
          </p>
        ) : (
          <p className="mt-5 text-sm text-slate-300">
            {marketplaces} marketplace registry entries received successfully.
          </p>
        )}

        <p className="mt-3 text-xs leading-6 text-slate-500">
          Registry entries do not establish live connector connectivity.
          Connector authentication, ingestion jobs and data freshness require
          separate monitoring integrations.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            title: "User & Access Management",
            detail: "Identity, roles and permissions",
            status: "Not implemented",
          },
          {
            title: "Worker & Audit Logs",
            detail: "Background jobs and administrative events",
            status: "Not implemented",
          },
          {
            title: "System Configuration",
            detail: "Environment and platform settings",
            status: "Not implemented",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-800 bg-[#0d1420] p-5"
          >
            <h4 className="font-semibold text-slate-200">{item.title}</h4>
            <p className="mt-2 text-xs text-slate-500">{item.detail}</p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              {item.status}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}