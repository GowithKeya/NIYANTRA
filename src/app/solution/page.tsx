import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ShieldAlert,
  Eye,
  Lock,
  Globe,
  Users,
  FileCode,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { RISK_INDEX_DISCLAIMER } from '@/lib/scanner/risk-calculator';

const INNOVATIONS = [
  {
    tag: '01 · Pre-Flight Execution Barrier',
    title: 'Allow / Block / Review Before Tools Run',
    summary:
      'Conversational guardrails only filter generated text. NIYANTRA sits in front of tool invocation, gating database queries, shell calls, file reads, and outbound HTTP requests before any side effect occurs.',
    highlights: [
      'Deterministic policy verdicts: ALLOW, BLOCK, or REVIEW',
      'Evaluates caller identity, raw prompt, tool schema, and target URL together',
      'Fails closed on unauthorized roles, SSRF, and destructive payloads',
    ],
  },
  {
    tag: '02 · Intent Laundering Defense',
    title: 'Cut + Hue Cross-Reference Intent vs. Schema',
    summary:
      'Adversaries cloak destructive actions inside benign-sounding tools such as document_search or read_faq. Hue cross-analyzes raw user intent against JSON tool arguments while Cut enforces RBAC least-privilege.',
    highlights: [
      'Blocks destructive SQL/shell payloads inside read-only tool wrappers',
      'Enforces strict guest, engineer, and admin tool boundaries',
      'Detects prompt-injection and system-override directives inline',
    ],
  },
  {
    tag: '03 · Zero-Execution Artifact Pipeline',
    title: '0 Uploaded Files Executed Guarantee',
    summary:
      'Checkpoint 1 inspects 21 registered file formats strictly in memory using static text/AST decoding—never executing uploaded scripts—and explicitly tags coverage as FULL, EXPERIMENTAL, or UNSUPPORTED.',
    highlights: [
      '7 deterministic local AST & DLP rules with Luhn/IIN card verification',
      'Strict opt-in Server-Side Gemini review with runnable model discovery',
      'Reconciles benign documentation false positives without overriding hard secrets',
    ],
  },
  {
    tag: '04 · Tamper-Proof Governance & Exports',
    title: 'Flow HITL Escalation & SARIF v2.1.0',
    summary:
      'Ambiguous or high-impact requests enter Flow’s Human-in-the-Loop queue with cryptographic action fingerprints, four-eyes reviewer sign-off, and one-click SARIF v2.1.0, Markdown, and JSON compliance exports.',
    highlights: [
      'Diminishing-returns Risk Index (Critical=85, High=60, Medium=35, Low=15, Info=5)',
      'Auto-redacted evidence across findings, clean text, and exports',
      'GitHub / GitLab Code Scanning compatible SARIF v2.1.0 output',
    ],
  },
];

const AGENT_MATRIX = [
  {
    name: 'Cut',
    role: 'Access Boundaries & RBAC',
    icon: ShieldCheck,
    detail: 'Enforces guest, engineer, and admin least-privilege tool allowlists and production environment guards.',
  },
  {
    name: 'Hue',
    role: 'Prompt & Intent Laundering',
    icon: Eye,
    detail: 'Detects jailbreaks, instruction overrides, and destructive intent disguised inside benign tool schemas.',
  },
  {
    name: 'Nova',
    role: 'DLP & Auto-Redaction',
    icon: Lock,
    detail: 'Identifies AWS/GCP keys, private keys, JWT/Bearer tokens, SSNs, and Luhn-valid cards, redacting all traces.',
  },
  {
    name: 'Echo',
    role: 'Destinations & Egress',
    icon: Globe,
    detail: 'Blocks cloud metadata SSRF (169.254.169.254) and exfiltration tunnels (webhook.site, ngrok.io, pipedream.net).',
  },
  {
    name: 'Flow',
    role: 'HITL Approvals & Audit',
    icon: Users,
    detail: 'Stages REVIEW actions for human sign-off and records SHA-like action fingerprints in an audit ledger.',
  },
];

export default function SolutionPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background">
      {/* Hero Header */}
      <section className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
          <div className="max-w-3xl min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle border border-border text-secondary text-xs font-medium mb-4">
              <Sparkles className="w-3.5 h-3.5 text-foreground shrink-0" />
              <span>Why NIYANTRA · Problem, Differentiation &amp; Innovation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-[50px] font-normal tracking-[-0.03em] md:tracking-[-0.06em] text-foreground leading-[1.08] mb-4">
              Checking What Autonomous Agents Are Permitted to Execute
            </h1>
            <p className="text-base sm:text-lg text-secondary leading-relaxed">
              Modern AI systems no longer just draft text—they call APIs, query databases, and inspect untrusted files. NIYANTRA adds a deterministic pre-flight security checkpoint between model intent and real-world execution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/field-evidence"
              className="h-10 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs sm:text-sm font-medium transition flex items-center gap-1.5"
            >
              <span>View Field Evidence</span>
            </Link>
            <Link
              href="/dashboard"
              className="h-10 px-5 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover text-xs sm:text-sm font-medium transition flex items-center gap-1.5"
            >
              <span>Launch Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Problem vs Solution Contrast */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-6 rounded-md bg-surface border border-border space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#dc2626] dark:text-red-400">
              <ShieldAlert className="w-4 h-4" />
              <span>The Gap in Existing AI Guardrails</span>
            </div>
            <h2 className="text-xl font-normal text-foreground">
              Text moderation cannot govern runtime side effects
            </h2>
            <p className="text-sm text-secondary leading-relaxed">
              Standard prompt filters inspect natural language tone, not tool parameters, RBAC scopes, or network destinations. When an agent launders a destructive query through a safe-looking tool name, or reads an untrusted artifact containing hidden overrides and cloud keys, text-only guardrails pass it straight to execution.
            </p>
          </div>

          <div className="p-6 rounded-md bg-surface border border-border space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#15803d] dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>The NIYANTRA Approach</span>
            </div>
            <h2 className="text-xl font-normal text-foreground">
              Dual-checkpoint governance with deterministic guarantees
            </h2>
            <p className="text-sm text-secondary leading-relaxed">
              NIYANTRA pairs a <strong className="text-foreground font-medium">static pre-deployment Artifact Review (Checkpoint 1)</strong> with a <strong className="text-foreground font-medium">runtime Action Gateway (Checkpoint 2)</strong>. Local deterministic rules always run first in under 4ms, while optional Gemini review adds semantic context without ever bypassing hard credential or destructive checks.
            </p>
          </div>
        </div>
      </section>

      {/* Core Innovations Grid */}
      <section className="border-t border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <span className="text-xs font-mono text-secondary block mb-2">WHAT MAKES IT INNOVATIVE</span>
            <h2 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
              Four Core Security &amp; Governance Innovations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {INNOVATIONS.map((item) => (
              <div
                key={item.tag}
                className="p-6 rounded-md bg-surface-subtle border border-border flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-mono text-secondary block">{item.tag}</span>
                  <h3 className="text-lg sm:text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{item.summary}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-border">
                  {item.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d] dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Agent Architecture Matrix */}
      <section id="architecture" className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-mono text-secondary block mb-2">SPECIALIST PIPELINE</span>
              <h2 className="text-2xl sm:text-3xl md:text-[39px] font-normal text-foreground tracking-tight leading-tight">
                Five Specialist Agents in Sequence
              </h2>
            </div>
            <Link
              href="/action-gateway"
              className="h-9 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition inline-flex items-center gap-1.5 self-start md:self-auto"
            >
              <span>Test Live in Action Gateway</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AGENT_MATRIX.map((agent) => {
              const Icon = agent.icon;
              return (
                <div key={agent.name} className="p-5 rounded-md bg-surface border border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-medium text-foreground">{agent.name}</span>
                    <div className="p-2 rounded-md bg-surface-subtle border border-border text-foreground">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-xs font-medium text-foreground">{agent.role}</div>
                  <p className="text-xs text-secondary leading-relaxed">{agent.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Risk Index Math Summary */}
          <div className="p-6 rounded-md bg-surface border border-border flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-secondary">
                <Layers className="w-3.5 h-3.5 text-foreground" />
                <span>RISK INDEX SCORING MODEL</span>
              </div>
              <h3 className="text-base sm:text-lg font-medium text-foreground">
                Diminishing-Returns Composite Scoring (Capped at 100)
              </h3>
              <p className="text-xs text-secondary leading-relaxed">
                Each finding contributes <code className="text-foreground">w_i = severity_i × confidence_i</code> using weights{' '}
                <span className="font-mono text-foreground">Critical=85 · High=60 · Medium=35 · Low=15 · Info=5</span>, combined as{' '}
                <code className="text-foreground">round(100 × (1 - ∏(1 - w_i / 100)))</code>. {RISK_INDEX_DISCLAIMER}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/artifact-review"
                className="h-10 px-4 rounded-full bg-surface border border-border text-foreground hover:border-foreground/50 text-xs font-medium transition flex items-center gap-1.5"
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>Try Checkpoint 1</span>
              </Link>
              <Link
                href="/dashboard"
                className="h-10 px-5 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover text-xs font-medium transition flex items-center gap-1.5"
              >
                <span>Open Dual Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
