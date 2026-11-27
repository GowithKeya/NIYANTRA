import React from 'react';
import Link from 'next/link';
import { FileCode, ArrowRight, ShieldCheck } from 'lucide-react';
import ArtifactScanner from '@/components/workbench/ArtifactScanner';

export default function ArtifactReviewPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] py-6 sm:py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8 bg-background">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-secondary text-xs font-medium mb-3">
            <FileCode className="w-3.5 h-3.5 text-foreground shrink-0" />
            <span>Checkpoint 1 · Static Pre-Deployment Review</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
            Artifact Review Pipeline
          </h1>
          <p className="text-sm text-secondary mt-1.5 max-w-2xl">
            Inspect 21 registered file formats in memory with 7 deterministic rules, automatic secret redaction, optional Gemini review, and SARIF/JSON/Markdown exports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/action-gateway"
            className="h-9 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition flex items-center gap-1.5"
          >
            <span>Switch to Action Gateway</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/dashboard"
            className="h-9 px-4 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover text-xs font-medium transition flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Dual Workspace</span>
          </Link>
        </div>
      </div>

      <ArtifactScanner />
    </div>
  );
}
