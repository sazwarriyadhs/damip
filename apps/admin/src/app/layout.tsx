import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "DAMIP Control Center",
  description: "Administrative control center for Digital Asset Market Intelligence Platform",
};

const navigation = [
  { label: "Platform Overview", href: "/", active: true },
  { label: "Marketplace Registry", href: "/#marketplaces", active: false },
  { label: "Service Monitoring", href: "/#monitoring", active: false },
  { label: "User Management", href: "/#users", active: false },
  { label: "Worker & Audit Logs", href: "/#logs", active: false },
  { label: "System Configuration", href: "/#settings", active: false },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="flex min-h-screen bg-[#0a0f18] text-slate-200">
          <aside className="flex w-[290px] shrink-0 flex-col border-r border-slate-800 bg-[#0d1420] p-5">
            <div className="flex flex-col gap-3">
              <div className="relative h-[82px] w-[250px] max-w-full">
                <Image
                  src="/damip_logo.png"
                  alt="DAMIP Logo"
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
              <div className="border-t border-slate-800 pt-3">
                <h1 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-100">
                  Control Center
                </h1>
                <p className="mt-1 text-[10px] text-slate-500">
                  Platform Administration
                </p>
              </div>
            </div>

            <nav className="mt-8 flex flex-col gap-1.5">
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">
                Administration
              </p>
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                    item.active
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      : "border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t border-slate-800 pt-4">
              <p className="text-[10px] text-slate-600">
                DAMIP · Development Environment
              </p>
              <p className="mt-1 text-[10px] text-slate-600">
                Administrative access
              </p>
            </div>
          </aside>

          <main className="min-w-0 flex-1 overflow-x-hidden p-5 md:p-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
