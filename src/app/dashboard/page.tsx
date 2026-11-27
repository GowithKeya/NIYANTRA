'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, FileCode, Play, Activity, Layers, Lock, Sparkles, Check } from 'lucide-react';
import ArtifactScanner from '@/components/workbench/ArtifactScanner';
import ActionGatewaySim from '@/components/workbench/ActionGatewaySim';

function DashboardContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'checkpoint2' ? 'checkpoint2' : 'checkpoint1';
  const [activeTab, setActiveTab] = useState<'checkpoint1' | 'checkpoint2'>(initialTab);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'checkpoint2') {
      setActiveTab('checkpoint2');
    } else if (tabParam === 'checkpoint1') {
      setActiveTab('checkpoint1');
    }
  }, [searchParams]);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] py-6 sm:py-10 px-4 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8 bg-background">
      {/* Workspace Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-secondary text-xs font-medium mb-3">
            <Activity className="w-3.5 h-3.5 text-foreground shrink-0" />
            <span>Operational Action Governance Core</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
            Niyantra Dual-Checkpoint Workspace
          </h2>
          <p className="text-sm text-secondary mt-1.5">
            Pre-deployment artifact verification &amp; runtime tool execution governance.
          </p>
        </div>

        {/* 5-Agent Operational Status Indicator */}
        <div className="flex flex-wrap items-center gap-2 bg-surface px-4 py-2 rounded-full border border-border text-xs font-mono max-w-full">
          <span className="text-secondary">Active Nodes:</span>
          <span className="text-foreground font-medium">Cut</span>
          <span className="text-border">·</span>
          <span className="text-foreground font-medium">Hue</span>
          <span className="text-border">·</span>
          <span className="text-foreground font-medium">Nova</span>
          <span className="text-border">·</span>
          <span className="text-foreground font-medium">Echo</span>
          <span className="text-border">·</span>
          <span className="text-foreground font-medium">Flow</span>
        </div>
      </div>

      {/* Dual Checkpoint Navigation Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <button
          onClick={() => setActiveTab('checkpoint1')}
          className={`w-full p-4 sm:p-5 rounded-md border transition-all text-left flex items-start gap-3.5 ${
            activeTab === 'checkpoint1'
              ? 'bg-surface border-foreground ring-1 ring-foreground shadow-hairline'
              : 'bg-surface/70 border-border hover:border-foreground/40 hover:bg-surface'
          }`}
        >
          <div
            className={`p-2.5 rounded-md shrink-0 ${
              activeTab === 'checkpoint1' ? 'bg-accent text-accent-foreground' : 'bg-surface-subtle text-secondary border border-border'
            }`}
          >
            <FileCode className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-foreground">
                Checkpoint 1
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
                0 Executed Files
              </span>
            </div>
            <h4 className="text-sm font-medium text-foreground mt-1">Artifact Review Pipeline</h4>
            <p className="text-xs text-secondary mt-1">
              Upload 21 file types, 7 AST patterns, optional Gemini API, and SARIF/JSON/MD report exports.
            </p>
          </div>
        </button>

        <button
          onClick={() => setActiveTab('checkpoint2')}
          className={`w-full p-4 sm:p-5 rounded-md border transition-all text-left flex items-start gap-3.5 ${
            activeTab === 'checkpoint2'
              ? 'bg-surface border-foreground ring-1 ring-foreground shadow-hairline'
              : 'bg-surface/70 border-border hover:border-foreground/40 hover:bg-surface'
          }`}
        >
          <div
            className={`p-2.5 rounded-md shrink-0 ${
              activeTab === 'checkpoint2' ? 'bg-accent text-accent-foreground' : 'bg-surface-subtle text-secondary border border-border'
            }`}
          >
            <Play className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-foreground">
                Checkpoint 2
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-surface-subtle text-foreground border border-border">
                Intent Laundering Gate
              </span>
            </div>
            <h4 className="text-sm font-medium text-foreground mt-1">Action Gateway Simulator</h4>
            <p className="text-xs text-secondary mt-1">
              Test Identity, raw prompt intent, and tool arguments against Cut, Hue, Nova, Echo, and Flow.
            </p>
          </div>
        </button>
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === 'checkpoint1' && <ArtifactScanner />}
        {activeTab === 'checkpoint2' && <ActionGatewaySim />}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[60vh] flex items-center justify-center font-mono text-xs text-secondary">
          Loading Niyantra Checkpoints...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
