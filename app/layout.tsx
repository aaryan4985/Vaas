import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VaaS. — Vrat-as-a-Service", description: "India's fictional devotional outsourcing platform." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
