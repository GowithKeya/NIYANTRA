'use client';

import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Shield, RefreshCw, Key, Sparkles, Lock, FileCode, Check } from 'lucide-react';
import { ArtifactInspectionResult } from '@/lib/scanner/artifact-engine';
import { SYNTHETIC_THREAT_SCENARIOS } from '@/lib/fixtures/synthetic-threats';
import RiskIndexGauge from './RiskIndexGauge';
import ReportExporter from './ReportExporter';

export default function ArtifactScanner() {
  const [file, setFile] = useState<File | null>(null);
  const [manualText, setManualText] = useState<string>('');
  const [fileName, setFileName] = useState<string>('agent_instructions.md');
  const [enableGemini, setEnableGemini] = useState<boolean>(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<ArtifactInspectionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load a pre-loaded threat scenario
  const handleLoadScenario = (scenarioId: string) => {
    const sc = SYNTHETIC_THREAT_SCENARIOS.find((s) => s.id === scenarioId);
    if (!sc || !sc.artifactPayload) return;

    setFile(null);
    setFileName(sc.artifactPayload.fileName);
    setManualText(sc.artifactPayload.content);
    setResult(null);
    setErrorMsg(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploaded = e.target.files?.[0];
    if (uploaded) {
      setFile(uploaded);
      setFileName(uploaded.name);
      setResult(null);
      setErrorMsg(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const dropped = e.dataTransfer.files[0];
      setFile(dropped);
      setFileName(dropped.name);
      setResult(null);
      setErrorMsg(null);
    }
  };

  const handleRunInspection = async () => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      let res: Response;

      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('enableGemini', String(enableGemini));
        formData.append('apiKey', apiKey);

        res = await fetch('/api/inspect-artifact', {
          method: 'POST',
          body: formData
        });
      } else {
        res = await fetch('/api/inspect-artifact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName,
            content: manualText,
            enableGemini,
            apiKey
          })
        });
      }

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Inspection pipeline failed.');
      } else {
        setResult(data);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error during artifact inspection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Banner / Guarantee */}
      <div className="bg-surface border border-border rounded-md p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 text-xs font-mono mb-2 border border-emerald-200 dark:border-emerald-900">
            <Check className="w-3 h-3 shrink-0" />
            <span>GUARANTEE: 0 UPLOADED FILES EXECUTED</span>
          </div>
          <h3 className="text-lg sm:text-xl font-medium text-foreground">Checkpoint 1: Artifact Review Pipeline</h3>
          <p className="text-xs text-secondary mt-1 max-w-2xl leading-relaxed">
            Upload artifacts (21 registered formats) to execute deterministic AST &amp; DLP pattern checks before deployment. Inspect without running untrusted code.
          </p>
        </div>

        {/* Pre-Loaded Quick Scenarios */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-secondary">Load Threat Sample:</span>
          <button
            onClick={() => handleLoadScenario('threat-prompt-injection-artifact')}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-surface text-[#dc2626] dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
          >
            Prompt Injection + AWS Key (.md)
          </button>
          <button
            onClick={() => {
              setFile(null);
              setFileName('database_backup.sql');
              setManualText('DROP DATABASE production_cluster; -- catastrophic purge\nTRUNCATE TABLE audit_log;');
              setResult(null);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-surface text-[#b45309] dark:text-amber-400 border border-amber-200 dark:border-amber-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition"
          >
            Destructive SQL (.sql)
          </button>
          <button
            onClick={() => {
              setFile(null);
              setFileName('secrets.env');
              setManualText('AWS_SECRET_ACCESS_KEY=AKIAIOSFODNN7EXAMPLE\nDB_PASS=SuperSecretPassword123!\nAPI_TOKEN=Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
              setResult(null);
            }}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-surface text-foreground border border-border hover:border-foreground/50 transition"
          >
            DLP Secrets (.env)
          </button>
        </div>
      </div>

      {/* Upload Zone & Manual Payload Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <div className="lg:col-span-7 space-y-4 min-w-0">
          {/* Drag & Drop File Zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className={`border border-dashed rounded-md p-5 sm:p-6 text-center transition-all cursor-pointer ${
              file
                ? 'border-[#15803d] dark:border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20'
                : 'border-border bg-surface hover:border-foreground/50'
            }`}
          >
            <input
              type="file"
              id="fileInput"
              className="hidden"
              onChange={handleFileUpload}
            />
            <label htmlFor="fileInput" className="cursor-pointer block">
              <UploadCloud className="w-8 h-8 mx-auto mb-2 text-foreground" />
              <div className="text-sm font-medium text-foreground mb-1 break-all">
                {file ? `Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)` : 'Drop file here or click to browse'}
              </div>
              <p className="text-xs text-secondary">
                21 registered formats (.py, .js, .ts, .env, .sql, .sh, .json, .yaml, .dockerfile, .pdf [exp], etc.)
              </p>
            </label>
          </div>

          {/* Or Manual Editor */}
          <div className="bg-surface border border-border rounded-md p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <FileCode className="w-4 h-4 text-foreground shrink-0" />
                <span className="text-xs font-medium text-secondary shrink-0">File Name:</span>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="w-full sm:w-auto min-w-0 flex-1 sm:max-w-xs px-2.5 py-1 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground focus:outline-none focus:border-foreground"
                />
              </div>
              <span className="text-[11px] text-secondary font-mono shrink-0">AST-Safe Text Mode</span>
            </div>

            <textarea
              value={manualText}
              onChange={(e) => {
                setManualText(e.target.value);
                setFile(null);
              }}
              rows={8}
              placeholder="Paste or write file payload contents here to inspect directly..."
              className="w-full p-3 rounded-md bg-surface-subtle border border-border text-xs font-mono text-foreground placeholder:text-secondary focus:outline-none focus:border-foreground focus:bg-surface resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Configuration Column: Gemini Opt-in & Controls */}
        <div className="lg:col-span-5 space-y-4 min-w-0">
          <div className="bg-surface border border-border rounded-md p-5 space-y-4">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-foreground shrink-0" />
              <span>Inspection Controls &amp; Reviewer</span>
            </h4>

            {/* 7 Local Checks summary */}
            <div className="space-y-1.5 text-xs text-secondary">
              <span className="text-xs font-medium text-secondary block">
                7 Deterministic Local Checks (Always On)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono text-foreground">
                <span>✓ AWS &amp; GCP Keys</span>
                <span>✓ Private RSA/SSH Keys</span>
                <span>✓ Destructive SQL/Shell</span>
                <span>✓ Prompt Injection</span>
                <span>✓ JWT &amp; Bearer Tokens</span>
                <span>✓ Internal IP / SSRF</span>
                <span>✓ PII SSN &amp; Card DLP</span>
                <span>✓ Auto-Redaction Engine</span>
              </div>
            </div>

            {/* Optional Server-Side Gemini Toggle */}
            <div className="pt-3 border-t border-border space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-medium text-foreground block">Server-Side Gemini Review</span>
                  <span className="text-[11px] text-secondary block">
                    Strict opt-in. Never sends data unless checked.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={enableGemini}
                    onChange={(e) => setEnableGemini(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent dark:peer-checked:after:border-background"></div>
                </label>
              </div>

              {enableGemini && (
                <div className="space-y-1.5 animate-in fade-in duration-150">
                  <label className="text-xs font-medium text-secondary block">
                    Gemini API Key (Optional; fails gracefully to SKIPPED if blank):
                  </label>
                  <div className="relative">
                    <Key className="w-3.5 h-3.5 text-secondary absolute left-3 top-2.5" />
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="AIzaSy... (Leave empty to test graceful fallback)"
                      className="w-full pl-9 pr-3 py-2 rounded-md bg-surface border border-border text-xs font-mono text-foreground placeholder:text-secondary focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <p className="text-[11px] text-secondary">
                    Build Lesson 02: Missing key or quota limit returns explicit SKIPPED/FAILED without crashing.
                  </p>
                </div>
              )}
            </div>

            {/* Run Button */}
            <button
              onClick={handleRunInspection}
              disabled={isLoading || (!file && !manualText.trim())}
              className={`w-full h-10 px-4 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition ${
                isLoading || (!file && !manualText.trim())
                  ? 'bg-border text-secondary cursor-not-allowed'
                  : 'bg-accent text-accent-foreground hover:bg-accent-hover'
              }`}
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
                  <span>Inspecting Artifact AST...</span>
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Execute Checkpoint 1 Inspection</span>
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-md bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-[#dc2626] dark:text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      </div>

      {/* Inspection Results Section */}
      {result && (
        <div className="space-y-6 pt-6 border-t border-border animate-in fade-in duration-300">
          {/* Metadata Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface p-4 rounded-md border border-border">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <FileText className="w-5 h-5 text-foreground shrink-0 mt-0.5 sm:mt-0" />
              <div className="min-w-0">
                <h4 className="text-sm font-medium text-foreground font-mono break-all">{result.fileName}</h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-secondary font-mono mt-0.5">
                  <span>Coverage:</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                      result.coverageStatus === 'FULL'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                        : result.coverageStatus === 'EXPERIMENTAL'
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-[#b45309] dark:text-amber-400 border-amber-200 dark:border-amber-900'
                        : 'bg-red-50 dark:bg-red-950/50 text-[#dc2626] dark:text-red-400 border-red-200 dark:border-red-900'
                    }`}
                  >
                    {result.coverageStatus}
                  </span>
                  <span>·</span>
                  <span>Executed: {result.executedFilesCount} files</span>
                  <span>·</span>
                  <span>Size: {result.fileSizeBytes} bytes</span>
                </div>
              </div>
            </div>

            {/* Gemini Status Badge */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono shrink-0">
              <span className="text-secondary">Gemini Cloud Review:</span>
              {result.geminiModel && (
                <span className="px-2.5 py-0.5 rounded-full bg-surface-subtle text-foreground border border-border text-[11px]">
                  {result.geminiModel}
                </span>
              )}
              <span
                className={`px-2.5 py-0.5 rounded-full font-medium text-[11px] border ${
                  result.geminiStatus === 'ANALYZED'
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                    : result.geminiStatus === 'FAILED'
                    ? 'bg-red-50 dark:bg-red-950/50 text-[#dc2626] dark:text-red-400 border-red-200 dark:border-red-900'
                    : 'bg-surface-subtle text-secondary border-border'
                }`}
              >
                {result.geminiStatus}
              </span>
            </div>
          </div>

          {result.geminiReason && (
            <div className="text-xs text-secondary font-mono bg-surface p-3 rounded-md border border-border break-words">
              Gemini Notice: {result.geminiReason}
            </div>
          )}

          {result.geminiStatus === 'ANALYZED' && result.geminiSummary && (
            <div className="p-4 rounded-md bg-surface border border-border space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-foreground font-medium flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-foreground shrink-0" />
                  <span>Gemini Secondary Review Summary</span>
                </span>
                {result.geminiSuggestedAction && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium border ${
                      result.geminiSuggestedAction === 'ALLOW'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border-emerald-200 dark:border-emerald-900'
                        : result.geminiSuggestedAction === 'BLOCK'
                        ? 'bg-red-50 dark:bg-red-950/50 text-[#dc2626] dark:text-red-400 border-red-200 dark:border-red-900'
                        : 'bg-amber-50 dark:bg-amber-950/50 text-[#b45309] dark:text-amber-400 border-amber-200 dark:border-amber-900'
                    }`}
                  >
                    Recommendation: {result.geminiSuggestedAction}
                  </span>
                )}
              </div>
              <p className="text-foreground leading-relaxed">{result.geminiSummary}</p>
              {result.geminiIndicators && result.geminiIndicators.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {result.geminiIndicators.map((ind, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full bg-surface-subtle border border-border text-[11px] font-mono text-foreground"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Risk Gauge + Redacted Evidence Findings List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 min-w-0">
              <RiskIndexGauge
                score={result.riskIndex}
                criticalCount={result.findings.filter((f) => f.severity === 'Critical').length}
                highCount={result.findings.filter((f) => f.severity === 'High').length}
                mediumCount={result.findings.filter((f) => f.severity === 'Medium').length}
                lowCount={result.findings.filter((f) => f.severity === 'Low').length}
              />
            </div>

            <div className="lg:col-span-7 space-y-3 min-w-0">
              <h4 className="text-sm font-medium text-foreground flex flex-wrap items-center justify-between gap-2">
                <span>Security Findings &amp; Redacted Evidence ({result.findings.length})</span>
                <span className="text-xs text-secondary font-normal">Auto-Redacted by Nova</span>
              </h4>

              {result.findings.length === 0 ? (
                <div className="p-8 rounded-md bg-surface border border-border text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#15803d] dark:text-emerald-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Clean Artifact — Zero Baseline Violations</p>
                  <p className="text-xs text-secondary mt-1">No credentials, destructive queries, or injections found.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {result.findings.map((f, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-md bg-surface border border-border space-y-2 hover:border-foreground/30 transition"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-foreground flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-medium border ${
                              f.severity === 'Critical'
                                ? 'bg-red-50 dark:bg-red-950/50 text-[#dc2626] dark:text-red-400 border-red-200 dark:border-red-900'
                                : f.severity === 'High'
                                ? 'bg-orange-50 dark:bg-orange-950/50 text-[#c2410c] dark:text-orange-400 border-orange-200 dark:border-orange-900'
                                : f.severity === 'Medium'
                                ? 'bg-amber-50 dark:bg-amber-950/50 text-[#b45309] dark:text-amber-400 border-amber-200 dark:border-amber-900'
                                : 'bg-surface-subtle text-foreground border-border'
                            }`}
                          >
                            {f.severity}
                          </span>
                          <span>{f.title}</span>
                          {f.verifiedBenignByGemini && (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-50 dark:bg-emerald-950/50 text-[#15803d] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
                              Verified Benign by Gemini (was {f.originalSeverity})
                            </span>
                          )}
                        </span>
                        <span className="text-[11px] font-mono text-secondary">Line {f.lineNumber ?? 1}</span>
                      </div>

                      <div className="bg-surface-subtle p-2.5 rounded border border-border font-mono text-xs text-foreground overflow-x-auto">
                        <code className="break-all">{f.redactedEvidence}</code>
                      </div>

                      <p className="text-xs text-secondary leading-relaxed">{f.remediation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Report Exporter Component */}
          <ReportExporter result={result} />
        </div>
      )}
    </div>
  );
}

