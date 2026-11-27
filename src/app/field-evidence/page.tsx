import React from 'react';
import Link from 'next/link';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import FieldEvidenceTimeline from '@/components/landing/FieldEvidenceTimeline';
import ChatbotVsNiyantra from '@/components/landing/ChatbotVsNiyantra';

export default function FieldEvidencePage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background">
      {/* Header Banner */}
      <div className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle border border-border text-secondary text-xs font-medium mb-3">
              <ShieldAlert className="w-3.5 h-3.5 text-[#dc2626] dark:text-red-400 shrink-0" />
              <span>Incident Intelligence &amp; Architectural Contrast</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
              Field Evidence &amp; Threat Benchmarks
            </h1>
            <p className="text-sm text-secondary mt-1.5 max-w-2xl">
              Explore documented autonomous agent incidents and see how NIYANTRA’s deterministic pre-flight checkpoints differ from general conversational chatbots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/action-gateway"
              className="h-10 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs sm:text-sm font-medium transition flex items-center gap-1.5"
            >
              <span>Simulate Attacks</span>
            </Link>
            <Link
              href="/dashboard"
              className="h-10 px-5 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover text-xs sm:text-sm font-medium transition flex items-center gap-1.5"
            >
              <span>Open Dual Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-surface border-b border-border">
        <FieldEvidenceTimeline />
      </div>

      <div className="bg-background">
        <ChatbotVsNiyantra />
      </div>
    </div>
  );
}
