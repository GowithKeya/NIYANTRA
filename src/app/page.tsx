'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, CheckCircle2, Lock, Eye } from 'lucide-react';
import NiyantraCheckpoint3D from '@/components/canvas/NiyantraCheckpoint3D';

export default function LandingPage() {
  return (
    <div className="w-full flex flex-col items-center bg-background">
      {/* Hero Section */}
      <section className="w-full pt-12 sm:pt-20 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Top Eyebrow Chip */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-secondary text-xs font-medium mb-6 sm:mb-8 max-w-full">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground shrink-0" />
          <span className="truncate">Autonomous AI Security &amp; Action Governance Prototype</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-[64px] font-normal tracking-[-0.03em] md:tracking-[-0.06em] text-foreground max-w-4xl leading-[1.08] md:leading-[1.05] mb-5 sm:mb-6">
          Pre-Flight Policy Checkpoint For Autonomous Agent Actions
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-2xl font-normal tracking-[-0.02em] md:tracking-[-0.04em] text-secondary max-w-3xl mb-8 sm:mb-10 leading-relaxed">
          Inspect artifacts before deployment and check proposed agent tool actions against{' '}
          <span className="text-foreground">identity, prompt intent, data sensitivity, and destination</span>{' '}
          before execution.
        </p>

        {/* Dual CTA Buttons */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-12 sm:mb-16">
          <Link
            href="/dashboard"
            className="h-10 px-5 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover font-medium text-sm transition flex items-center justify-center gap-2"
          >
            <span>Launch Dual-Checkpoint Workspace</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>

          <Link
            href="/dashboard?tab=checkpoint2"
            className="h-10 px-5 rounded-full bg-surface hover:bg-surface-hover text-foreground border border-border font-medium text-sm transition flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-foreground shrink-0" />
            <span>Simulate Intent Laundering</span>
          </Link>
        </div>

        {/* 3D Checkpoint Pipeline Interactive Canvas */}
        <div className="w-full mb-10 sm:mb-14">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1 text-xs font-medium text-secondary text-left">
            <span>Live Interactive 3D Model: Counter-Rotating 5-Agent Orbital Gate</span>
            <span className="hidden sm:inline text-foreground">Click any ring to inspect agent telemetry</span>
          </div>
          <NiyantraCheckpoint3D />
        </div>

        {/* Core Guarantees Banner */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 text-left mb-12 sm:mb-16">
          <div className="p-5 rounded-md bg-surface border border-border">
            <div className="flex items-center gap-2 text-foreground text-xs font-medium mb-2">
              <CheckCircle2 className="w-4 h-4 text-[#15803d] dark:text-emerald-400 shrink-0" />
              <span>0 Uploaded Files Executed</span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              Artifact review parses 21 formats via pure static text/AST memory decoding. Untrusted code is never run.
            </p>
          </div>

          <div className="p-5 rounded-md bg-surface border border-border">
            <div className="flex items-center gap-2 text-foreground text-xs font-medium mb-2">
              <Eye className="w-4 h-4 text-foreground shrink-0" />
              <span>Intent Laundering Interception</span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              Catches destructive commands cloaked in benign tools (e.g. DROP TABLE inside document_search).
            </p>
          </div>

          <div className="p-5 rounded-md bg-surface border border-border">
            <div className="flex items-center gap-2 text-foreground text-xs font-medium mb-2">
              <Lock className="w-4 h-4 text-foreground shrink-0" />
              <span>Immutable HITL Audit Ledger</span>
            </div>
            <p className="text-sm text-secondary leading-relaxed">
              Generates cryptographic SHA action fingerprints and four-eyes escalation queues for Flow approvals.
            </p>
          </div>
        </div>

        {/* Clean Exploration Strip */}
        <div className="w-full p-5 sm:p-6 rounded-md bg-surface border border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-left">
          <div>
            <h2 className="text-base sm:text-lg font-medium text-foreground">
              Explore the Architecture &amp; Field Evidence
            </h2>
            <p className="text-xs sm:text-sm text-secondary mt-1">
              See what NIYANTRA solves, review documented AI agent incidents, or launch the dual-checkpoint workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/solution"
              className="h-9 px-4 rounded-full bg-surface-subtle border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition flex items-center gap-1.5"
            >
              <span>Read Solution</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/field-evidence"
              className="h-9 px-4 rounded-full bg-surface-subtle border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition flex items-center gap-1.5"
            >
              <span>Field Evidence</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/dashboard"
              className="h-9 px-4 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover text-xs font-medium transition flex items-center gap-1.5"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

