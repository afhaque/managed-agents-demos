import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Managed Agents | Concept Explorer",
  description: "Learn Anthropic's managed agents architecture — brain, hands, and session layers explained visually.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <header className="glass sticky top-0 z-50 border-b border-white/5">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">MA</div>
              <h1 className="text-lg font-semibold text-white">Concept Explorer</h1>
            </div>
            <span className="text-xs text-slate-400">Anthropic Managed Agents</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="text-center py-6 text-xs text-slate-500">
          Built for learning &middot; Anthropic Managed Agents Demo
        </footer>
      </body>
    </html>
  );
}
