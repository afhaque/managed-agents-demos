import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Managed Agents | Code Lab",
  description: "Step-by-step interactive tutorials for building managed agents with the Claude Agent SDK.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <header className="glass sticky top-0 z-50 border-b border-white/5">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">CL</div>
              <h1 className="text-lg font-semibold text-white">Code Lab</h1>
            </div>
            <span className="text-xs text-slate-400">Anthropic Managed Agents</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="text-center py-6 text-xs text-slate-500">
          Built for learning &middot; Claude Agent SDK Tutorials
        </footer>
      </body>
    </html>
  );
}
