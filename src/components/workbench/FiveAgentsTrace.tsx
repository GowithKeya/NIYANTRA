'use client';

import React, { useState } from 'react';
import { Shield, Eye, Lock, Globe, Users, CheckCircle2, XCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { AgentEvaluationTrace, PolicyDecisionStatus } from '@/lib/agents/types';

interface FiveAgentsTraceProps {
  traces: {
    Cut: AgentEvaluationTrace;
    Hue: AgentEvaluationTrace;
    Nova: AgentEvaluationTrace;
    Echo: AgentEvaluationTrace;
    Flow: AgentEvaluationTrace;
  };
  overallStatus?: PolicyDecisionStatus;
}

const AGENT_META = {
  Cut: {
    name: 'Cut',
    fullName: 'Cut (Access Boundaries & RBAC)',
    role: 'Identity Verification & Tool Boundaries',
    icon: Shield,
    color: '#171717'
  },
  Hue: {
    name: 'Hue',
    fullName: 'Hue (Prompt & Instruction Checks)',
    role: 'Prompt Injection & Intent Laundering',
    icon: Eye,
    color: '#171717'
  },
  Nova: {
    name: 'Nova',
    fullName: 'Nova (Sensitive Data & Secrets)',
    role: 'DLP Engine & Automatic Redaction',
    icon: Lock,
    color: '#171717'
  },
  Echo: {
    name: 'Echo',
    fullName: 'Echo (Destinations & Data Egress)',
    role: 'Destinations, Webhooks & SSRF Egress',
    icon: Globe,
    color: '#171717'
  },
  Flow: {
    name: 'Flow',
    fullName: 'Flow (Human Review & Approvals)',
    role: 'HITL Escalation & Immutable Audit Ledger',
    icon: Users,
    color: '#171717'
  }
};

export default function FiveAgentsTrace({ traces, overallStatus }: FiveAgentsTraceProps) {
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);

  const getStatusBadge = (status: PolicyDecisionStatus) => {
    if (status === 'ALLOW') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
          <CheckCircle2 className="w-3 h-3" />
          <span>ALLOW</span>
        </span>
      );
    }
    if (status === 'BLOCK') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-red-50 dark:bg-red-950/50 text-[#dc2626] dark:text-red-400 border border-red-200 dark:border-red-900">
          <XCircle className="w-3 h-3" />
          <span>BLOCK</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-50 dark:bg-amber-950/50 text-[#b45309] dark:text-amber-400 border border-amber-200 dark:border-amber-900">
        <AlertTriangle className="w-3 h-3" />
        <span>REVIEW</span>
      </span>
    );
  };

  const agentKeys = ['Cut', 'Hue', 'Nova', 'Echo', 'Flow'] as const;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-medium text-foreground flex flex-wrap items-center gap-2">
          <span>The Five Specialist Agents Telemetry</span>
          <span className="text-xs text-secondary font-mono font-normal">(&lt; 4ms latency)</span>
        </h4>
        {overallStatus && (
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-secondary">Composite Gateway Decision:</span>
            {getStatusBadge(overallStatus)}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {agentKeys.map((key) => {
          const trace = traces[key];
          const meta = AGENT_META[key];
          const Icon = meta.icon;
          const isExpanded = expandedAgent === key;

          return (
            <div
              key={key}
              onClick={() => setExpandedAgent(isExpanded ? null : key)}
              className={`p-4 rounded-md bg-surface border transition-all cursor-pointer flex flex-col justify-between min-w-0 ${
                isExpanded ? 'border-foreground ring-1 ring-foreground' : 'border-border hover:border-foreground/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-md bg-surface-subtle border border-border text-foreground shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  {getStatusBadge(trace.status)}
                </div>

                <h5 className="text-sm font-medium text-foreground font-mono mb-1">{key}</h5>
                <p className="text-[11px] text-secondary leading-snug mb-2">{meta.role}</p>

                <p className="text-xs text-foreground line-clamp-3 mb-2 break-words">
                  {trace.reason}
                </p>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] font-mono text-secondary">
                <span>Conf: {Math.round(trace.confidence * 100)}%</span>
                <span className="text-foreground flex items-center gap-0.5">
                  {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Details Tray for active agent */}
      {expandedAgent && traces[expandedAgent as keyof typeof traces] && (
        <div className="p-5 rounded-md bg-surface border border-border shadow-hairline animate-in fade-in duration-150">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h5 className="text-sm font-medium text-foreground flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-foreground shrink-0" />
              <span className="truncate">{AGENT_META[expandedAgent as keyof typeof AGENT_META].fullName} — Detailed Inspection Trace</span>
            </h5>
            <button
              onClick={() => setExpandedAgent(null)}
              className="text-xs text-secondary hover:text-foreground shrink-0"
            >
              Close ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="min-w-0">
              <span className="text-secondary font-medium block mb-1.5">Policy Outcome Justification</span>
              <p className="text-foreground bg-surface-subtle p-3 rounded-md border border-border font-mono leading-relaxed break-words">
                {traces[expandedAgent as keyof typeof traces].reason}
              </p>
            </div>

            <div className="min-w-0">
              <span className="text-secondary font-medium block mb-1.5">Telemetry Indicators</span>
              <div className="space-y-1.5">
                {traces[expandedAgent as keyof typeof traces].indicators.map((ind, i) => (
                  <div key={i} className="text-foreground bg-surface-subtle p-2.5 rounded-md border border-border font-mono break-words">
                    • {ind}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

