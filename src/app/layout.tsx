import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { ShieldCheck } from 'lucide-react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import SiteHeader from '@/components/layout/SiteHeader';
import PublicDemo from '@/components/workbench/PublicDemo';
import { isPublicDemo } from '@/lib/demo-mode';
import { RISK_INDEX_DISCLAIMER } from '@/lib/scanner/risk-calculator';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const metadata: Metadata = {
  title: 'NIYANTRA | AI Security Checkpoint & Action Governance',
  description: 'Pre-flight action governance & artifact review pipeline for autonomous AI agents. Allow, Block, or Review with zero untrusted code execution.',
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('niyantra-theme');
    var dark = saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demoMode = isPublicDemo();
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col selection:bg-accent selection:text-accent-foreground">
        <ThemeProvider>
          <SiteHeader demoMode={demoMode} />

          {/* Main Content */}
          <main className="flex-1 min-w-0">{demoMode ? <PublicDemo /> : children}</main>

          {/* Footer */}
          {demoMode ? <footer className="border-t border-border bg-surface text-xs text-secondary"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row justify-between gap-3"><span>NIYANTRA · Public research-prototype showcase.</span><span>No real actions, data uploads, API keys or shared approvals.</span></div></footer> : <footer className="border-t border-border bg-surface text-xs text-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Column 1: Brand & Guarantee */}
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-accent-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground tracking-tight">NIYANTRA</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Autonomous AI Security Checkpoint &amp; Pre-Flight Action Governance Prototype.
                </p>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-subtle border border-border text-[11px] font-mono text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#15803d] dark:bg-emerald-400" />
                  <span>0 Uploaded Files Executed</span>
                </div>
              </div>

              {/* Column 2: Checkpoints */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-medium text-foreground">Checkpoints</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/dashboard" className="hover:text-foreground transition">
                      Dual-Checkpoint Workspace
                    </Link>
                  </li>
                  <li>
                    <Link href="/artifact-review" className="hover:text-foreground transition">
                      Checkpoint 1: Artifact Review
                    </Link>
                  </li>
                  <li>
                    <Link href="/action-gateway" className="hover:text-foreground transition">
                      Checkpoint 2: Action Gateway
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Overview & Proof */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-medium text-foreground">Architecture &amp; Proof</h4>
                <ul className="space-y-2">
                  <li>
                    <Link href="/" className="hover:text-foreground transition">
                      Overview &amp; 3D Gate
                    </Link>
                  </li>
                  <li>
                    <Link href="/solution" className="hover:text-foreground transition">
                      Solution &amp; Innovations
                    </Link>
                  </li>
                  <li>
                    <Link href="/solution#architecture" className="hover:text-foreground transition">
                      5-Agent Matrix (Cut · Hue · Nova · Echo · Flow)
                    </Link>
                  </li>
                  <li>
                    <Link href="/field-evidence" className="hover:text-foreground transition">
                      Field Evidence &amp; Benchmarks
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Engine Specifications */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-medium text-foreground">Engine Specifications</h4>
                <ul className="space-y-1.5 font-mono text-[11px]">
                  <li>Formats: 21 Registered Extensions</li>
                  <li>Baseline: 7 Deterministic AST &amp; DLP Rules</li>
                  <li>Exports: SARIF v2.1.0 · JSON · Markdown</li>
                  <li>Weights: Critical=85 · High=60 · Med=35 · Low=15 · Info=5</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-secondary text-center sm:text-left">
                <span>{RISK_INDEX_DISCLAIMER}</span>
                <span className="font-mono shrink-0">NIYANTRA Action Governance Prototype</span>
              </div>
            </div>
          </footer>}
        </ThemeProvider>
      </body>
    </html>
  );
}

