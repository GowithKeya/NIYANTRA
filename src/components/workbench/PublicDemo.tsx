'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, FileCode, Activity, Lock, CheckCircle2, AlertTriangle, Eye } from 'lucide-react';
import { DEMO_ACTIONS, DEMO_ARTIFACTS } from '@/lib/public-demo-samples';
import { evaluateActionGateway } from '@/lib/agents/gateway';
import type { ActionGatewayDecision } from '@/lib/agents/types';
import { inspectArtifact, type ArtifactInspectionResult } from '@/lib/scanner/artifact-engine';
import { RISK_INDEX_DISCLAIMER } from '@/lib/scanner/risk-calculator';

const badge = (status: string) => status === 'BLOCK' ? 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900' : status === 'REVIEW' ? 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900' : 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900';

export default function PublicDemo() {
  const pathname = usePathname();
  const tab = pathname === '/artifact-review' ? 'artifact' : 'action';
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedArtifact, setSelectedArtifact] = useState<string | null>(null);
  const [decision, setDecision] = useState<ActionGatewayDecision | null>(null);
  const [artifact, setArtifact] = useState<ArtifactInspectionResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function runAction(id: string) {
    const sample = DEMO_ACTIONS.find(x => x.id === id);
    if (!sample || busy) return;
    setBusy(true); setError(''); setDecision(null); setSelectedAction(id);
    try { setDecision(await evaluateActionGateway(sample.input, { recordAudit: false })); }
    catch { setError('The sample evaluation could not finish. Please try again.'); }
    finally { setBusy(false); }
  }

  async function runArtifact(id: string) {
    const sample = DEMO_ARTIFACTS.find(x => x.id === id);
    if (!sample || busy) return;
    setBusy(true); setError(''); setArtifact(null); setSelectedArtifact(id);
    try { setArtifact(await inspectArtifact({ name: sample.fileName, text: sample.content }, { enableGemini: false })); }
    catch { setError('The sample inspection could not finish. Please try again.'); }
    finally { setBusy(false); }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8 bg-background">
      <section className="grid lg:grid-cols-[1fr_0.85fr] gap-8 items-center border-b border-border pb-9">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-mono text-secondary bg-surface border border-border rounded-full px-3 py-1"><ShieldCheck className="w-4 h-4"/> PUBLIC SAMPLE DEMO</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.05em] leading-[1.08] text-foreground mt-5">Pre-flight safety for autonomous agents.</h1>
          <p className="text-sm sm:text-lg text-secondary leading-relaxed mt-4 max-w-xl">Explore NIYANTRA's real deterministic action policy and artifact review engines with fixed synthetic examples. No agent action, code, or uploaded file is executed.</p>
        </div>
        <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground"><Lock className="w-4 h-4"/> Safe public demonstration</div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-surface-subtle border border-border rounded-md p-3"><span className="text-secondary block">Evaluation</span><strong className="text-foreground font-medium">Browser-only</strong></div>
            <div className="bg-surface-subtle border border-border rounded-md p-3"><span className="text-secondary block">Inputs</span><strong className="text-foreground font-medium">Synthetic samples</strong></div>
            <div className="bg-surface-subtle border border-border rounded-md p-3"><span className="text-secondary block">External AI</span><strong className="text-foreground font-medium">Disabled</strong></div>
            <div className="bg-surface-subtle border border-border rounded-md p-3"><span className="text-secondary block">Shared audit</span><strong className="text-foreground font-medium">Disabled</strong></div>
          </div>
          <p className="text-xs text-secondary">Results stay in this browser view. Public mode has no real file uploads, API keys or approvals.</p>
        </div>
      </section>
      <nav aria-label="Sample checkpoints" className="bg-surface border border-border rounded-lg p-2 flex flex-wrap gap-2">
        <Link href="/action-gateway" aria-current={tab === 'action' ? 'page' : undefined} className={`px-4 py-2.5 rounded-md text-sm flex gap-2 items-center ${tab === 'action' ? 'bg-accent text-accent-foreground' : 'text-secondary hover:bg-surface-hover'}`}><Activity className="w-4 h-4"/> Action policy</Link>
        <Link href="/artifact-review" aria-current={tab === 'artifact' ? 'page' : undefined} className={`px-4 py-2.5 rounded-md text-sm flex gap-2 items-center ${tab === 'artifact' ? 'bg-accent text-accent-foreground' : 'text-secondary hover:bg-surface-hover'}`}><FileCode className="w-4 h-4"/> Artifact review</Link>
      </nav>
      {error && <p role="alert" className="border border-red-300 rounded-md p-3 text-red-600 dark:text-red-400 text-sm">{error}</p>}
      {tab === 'action' ? <section className="grid lg:grid-cols-[0.8fr_1.2fr] gap-5 items-start">
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
          <div><h2 className="text-xl font-medium text-foreground">Choose an action sample</h2><p className="text-sm text-secondary mt-1">Select a harmless, fixed policy scenario. The proposed action is never performed.</p></div>
          {DEMO_ACTIONS.map(sample => <button type="button" data-sample={sample.id} key={sample.id} disabled={busy} onClick={()=>runAction(sample.id)} aria-pressed={selectedAction === sample.id} className={`w-full text-left p-4 border rounded-md transition disabled:opacity-60 ${selectedAction === sample.id ? 'border-foreground bg-surface-subtle' : 'border-border hover:bg-surface-hover'}`}><span className="block text-sm font-medium text-foreground">{sample.label}</span><span className="block text-xs leading-relaxed text-secondary mt-1">{sample.description}</span></button>)}
        </div>
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4" aria-live="polite">
          <h2 className="text-xl font-medium text-foreground">Policy verdict</h2>
          {decision ? <><div className="border border-border rounded-md p-4 bg-surface-subtle"><span id="demo-verdict" className={`px-3 py-1 text-xs font-mono rounded-full border ${badge(decision.status)}`}>{decision.status}</span><p className="text-sm text-foreground mt-3">{decision.primaryReason}</p><p className="text-xs text-secondary mt-1">Risk index: {decision.riskScore} / 100. Sample result only; not an authorization. {decision.status === 'REVIEW' && 'Public demo cannot approve any action.'}</p></div>
          <h3 className="text-sm font-medium text-foreground">Five checks</h3><div className="space-y-2">{Object.values(decision.agentTraces).map(trace => <div key={trace.agent} className="rounded-md border border-border p-3 flex flex-col sm:flex-row sm:items-start gap-3"><div className="min-w-[90px]"><strong className="text-sm text-foreground">{trace.agent}</strong><span className={`block w-fit mt-1 px-2 py-0.5 rounded-full border font-mono text-[10px] ${badge(trace.status)}`}>{trace.status}</span></div><p className="text-xs text-secondary leading-relaxed">{trace.reason}</p></div>)}</div></> : <div className="border border-dashed border-border rounded-lg p-10 text-center text-secondary"><Eye className="w-9 h-9 mx-auto mb-3"/><p>{busy ? 'Evaluating sample…' : 'Select a sample to run the real policy checks.'}</p></div>}
        </div>
      </section> : <section className="grid lg:grid-cols-[0.8fr_1.2fr] gap-5 items-start">
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4"><div><h2 className="text-xl font-medium text-foreground">Choose an artifact sample</h2><p className="text-sm text-secondary mt-1">Inspect fixed synthetic text locally. No file picker or arbitrary text is accepted.</p></div>{DEMO_ARTIFACTS.map(sample => <button type="button" data-sample={sample.id} key={sample.id} onClick={()=>runArtifact(sample.id)} disabled={busy} aria-pressed={selectedArtifact === sample.id} className={`w-full text-left p-4 border rounded-md transition disabled:opacity-60 ${selectedArtifact === sample.id ? 'border-foreground bg-surface-subtle' : 'border-border hover:bg-surface-hover'}`}><span className="block text-sm font-medium text-foreground">{sample.label}</span><span className="block text-xs font-mono text-secondary mt-1">{sample.fileName}</span></button>)}</div>
        <div className="bg-surface border border-border rounded-lg p-5 space-y-4" aria-live="polite"><h2 className="text-xl font-medium text-foreground">Inspection results</h2>{artifact ? <><div className="bg-surface-subtle border border-border rounded-md p-4"><div className="text-sm font-medium text-foreground flex items-center gap-2">{artifact.findings.length ? <AlertTriangle className="w-4 h-4 text-amber-500"/> : <CheckCircle2 className="w-4 h-4 text-emerald-500"/>}<span id="demo-findings">{artifact.findings.length} findings</span></div><p className="text-xs text-secondary mt-2">Risk index: {artifact.riskIndex}/100 · Coverage: {artifact.coverageStatus} · Files executed: {artifact.executedFilesCount} · Gemini: disabled</p></div>{artifact.findings.map(f=><div key={f.id+f.lineNumber} className="border border-border rounded-md p-3"><strong className="text-sm font-medium text-foreground">{f.title}</strong><p className="text-xs text-secondary mt-1">{f.severity} · {f.remediation}</p><pre className="mt-2 text-xs text-secondary overflow-x-auto whitespace-pre-wrap break-all bg-surface-subtle p-2 rounded-md">{f.redactedEvidence}</pre></div>)}<h3 className="text-sm font-medium text-foreground">Redacted sample text</h3><pre className="text-xs text-secondary bg-surface-subtle border border-border p-4 rounded-md whitespace-pre-wrap break-all">{artifact.cleanTextRedacted}</pre></> : <div className="border border-dashed border-border rounded-lg p-10 text-center text-secondary"><FileCode className="w-9 h-9 mx-auto mb-3"/><p>{busy ? 'Inspecting sample…' : 'Select a sample to run the real text inspection.'}</p></div>}</div>
      </section>}
      <p className="text-xs text-secondary">{RISK_INDEX_DISCLAIMER} This showcase demonstrates research-prototype behavior using synthetic inputs only.</p>
    </div>
  );
}