import type { Metadata } from "next";
import "./globals.css";
import DamipShell from "../components/damip-shell";

export const metadata: Metadata = {
  title: "Digital Asset Market Intelligence",
  description: "Digital asset market intelligence and pricing analytics platform",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <DamipShell>{children}</DamipShell>
      </body>
    </html>
  );
}
