'use client';

import React, { useState } from 'react';
import { Bot, ShieldCheck, XCircle, CheckCircle2, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface ComparisonRow {
  dimension: string;
  chatbot: string;
  chatbotStatus: 'weak' | 'none';
  niyantra: string;
  niyantraStatus: 'strong';
  niyantraAgent?: string;
}

const COMPARISON_DATA: ComparisonRow[] = [
  {
    dimension: 'Primary Objective',
    chatbot: 'Generate text, assist conversations, summarize text ("Help me think and write").',
    chatbotStatus: 'weak',
    niyantra: 'Pre-flight action governance checkpoint ("Check what an agent may do").',
    niyantraStatus: 'strong'
  },
  {
    dimension: 'Execution Boundary',
    chatbot: 'Stateless output generation; no control over tool dispatch or side-effects.',
    chatbotStatus: 'none',
    niyantra: 'Deterministic barrier: Allow / Block / Review before any tool executes.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Cut & Flow'
  },
  {
    dimension: 'Intent Laundering Defense',
    chatbot: 'Vulnerable: easily fooled if tool name sounds benign (e.g., document_search).',
    chatbotStatus: 'none',
    niyantra: 'Cross-analyzes user prompt intent against tool schemas to intercept laundered attacks.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Hue'
  },
  {
    dimension: 'DLP & Credential Leakage',
    chatbot: 'Prints API keys, private keys, and passwords verbatim into chat context.',
    chatbotStatus: 'weak',
    niyantra: 'Scans 7 baseline secret patterns and auto-redacts tokens ([REDACTED]) in all outputs.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Nova'
  },
  {
    dimension: 'Network Egress & SSRF',
    chatbot: 'No awareness of outbound destination or cloud metadata IPs (169.254.169.254).',
    chatbotStatus: 'none',
    niyantra: 'Validates destinations against allowlists; strictly terminates metadata and webhook tunnels.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Echo'
  },
  {
    dimension: 'Artifact Safety Pipeline',
    chatbot: 'Uploads are sent to remote models without size, format, or zero-execution guarantees.',
    chatbotStatus: 'weak',
    niyantra: 'Guarantees 0 uploaded files executed. Sandboxes 21 registered extensions safely.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Checkpoint 1'
  },
  {
    dimension: 'Auditability & Compliance',
    chatbot: 'Ephemeral chat history without cryptographic integrity or compliance reports.',
    chatbotStatus: 'none',
    niyantra: 'Cryptographic SHA action fingerprint, immutable audit ledger, SARIF v2.1.0 exports.',
    niyantraStatus: 'strong',
    niyantraAgent: 'Flow'
  }
];

export default function ChatbotVsNiyantra() {
  const [activeTab, setActiveTab] = useState<'all' | 'security' | 'governance'>('all');

  return (
    <section className="w-full py-14 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-secondary text-xs font-medium mb-4">
          <Sparkles className="w-3.5 h-3.5 text-foreground shrink-0" />
          <span>Architectural Differentiation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight mb-4">
          Two Completely Different Jobs
        </h2>
        <p className="text-secondary text-sm md:text-base leading-relaxed">
          A conversational chatbot helps humans think and write. <strong className="text-foreground font-medium">NIYANTRA</strong> governs what autonomous agents are permitted to execute in production environments.
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="bg-surface border border-border rounded-md overflow-hidden shadow-hairline">
        <div className="hidden md:grid md:grid-cols-12 border-b border-border bg-surface-subtle">
          <div className="p-4 md:col-span-3 text-xs font-medium text-secondary">
            Evaluation Dimension
          </div>
          <div className="p-4 md:col-span-4 md:border-l border-border flex items-center gap-2 text-sm font-medium text-secondary">
            <Bot className="w-4 h-4 text-secondary" />
            <span>General Purpose Chatbot</span>
          </div>
          <div className="p-4 md:col-span-5 md:border-l border-border flex items-center gap-2 text-sm font-medium text-foreground">
            <ShieldCheck className="w-4 h-4 text-foreground" />
            <span>NIYANTRA Security Checkpoint</span>
          </div>
        </div>

        <div className="divide-y divide-border">
          {COMPARISON_DATA.map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 hover:bg-surface-subtle transition-colors"
            >
              {/* Dimension Name */}
              <div className="p-4 sm:p-5 md:col-span-3 flex flex-col justify-center bg-surface-subtle/60 md:bg-transparent">
                <span className="text-sm font-medium text-foreground">{row.dimension}</span>
                {row.niyantraAgent && (
                  <span className="text-xs font-mono text-secondary mt-1">
                    Enforced by {row.niyantraAgent}
                  </span>
                )}
              </div>

              {/* Chatbot Column */}
              <div className="p-4 sm:p-5 md:col-span-4 border-t md:border-t-0 md:border-l border-border flex items-start gap-3">
                <XCircle className="w-4 h-4 text-[#dc2626] dark:text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <span className="md:hidden text-[11px] font-medium text-secondary block">
                    General Purpose Chatbot
                  </span>
                  <p className="text-xs text-secondary leading-relaxed">{row.chatbot}</p>
                </div>
              </div>

              {/* Niyantra Column */}
              <div className="p-4 sm:p-5 md:col-span-5 border-t md:border-t-0 md:border-l border-border flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#15803d] dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <span className="md:hidden text-[11px] font-medium text-foreground block">
                    NIYANTRA Security Checkpoint
                  </span>
                  <p className="text-xs text-foreground leading-relaxed">{row.niyantra}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive CTA to Dashboard */}
      <div className="mt-10 sm:mt-12 text-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center w-full sm:w-auto gap-2 h-10 px-6 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover font-medium text-sm transition"
        >
          <span>Launch Dual-Checkpoint Governance Workspace</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>
      </div>
    </section>
  );
}

