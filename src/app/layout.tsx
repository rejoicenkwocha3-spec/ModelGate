import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "ModelGate — The production stack for Gen AI builders", template: "%s · ModelGate" },
  description: "ModelGate is the AI gateway for production teams: one API for every model, with observability, guardrails, routing, caching, prompt management and governance.",
  openGraph: { title: "ModelGate", description: "One gateway for every model your team ships.", type: "website", images: ["/logo.png"] },
};
export const viewport: Viewport = { themeColor: "#07080a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
