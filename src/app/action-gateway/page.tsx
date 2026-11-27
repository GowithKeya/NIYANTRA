import React from 'react';
import Link from 'next/link';
import { Play, ArrowRight, ShieldCheck } from 'lucide-react';
import ActionGatewaySim from '@/components/workbench/ActionGatewaySim';

export default function ActionGatewayPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] py-6 sm:py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8 bg-background">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-secondary text-xs font-medium mb-3">
            <Play className="w-3.5 h-3.5 text-foreground shrink-0" />
            <span>Checkpoint 2 · 5-Agent Runtime Policy Gate</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
            Action Gateway Simulator
          </h1>
          <p className="text-sm text-secondary mt-1.5 max-w-2xl">
            Evaluate agent tool calls against identity RBAC, raw prompt intent, DLP secrets, and network egress across Cut, Hue, Nova, Echo, and Flow before execution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/artifact-review"
            className="h-9 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition flex items-center gap-1.5"
          >
            <span>Switch to Artifact Review</span>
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

      <ActionGatewaySim />
    </div>
  );
}
