'use client';

import React, { useState } from 'react';
import { Download, Copy, Check, FileCode, FileText, Code2 } from 'lucide-react';
import { ArtifactInspectionResult } from '@/lib/scanner/artifact-engine';
import { buildSarifReport, buildMarkdownReport } from '@/lib/scanner/sarif-builder';

interface ReportExporterProps {
  result: ArtifactInspectionResult;
}

export default function ReportExporter({ result }: ReportExporterProps) {
  const [activeFormat, setActiveFormat] = useState<'sarif' | 'json' | 'markdown'>('sarif');
  const [copied, setCopied] = useState(false);

  const getReportContent = () => {
    if (activeFormat === 'sarif') {
      return JSON.stringify(buildSarifReport(result), null, 2);
    }
    if (activeFormat === 'markdown') {
      return buildMarkdownReport(result);
    }
    return JSON.stringify(result, null, 2);
  };

  const handleCopy = () => {
    const text = getReportContent();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const text = getReportContent();
    const baseName = (result.fileName || 'artifact').replace(/[^a-zA-Z0-9_-]/g, '_');
    const extension = activeFormat === 'sarif' ? 'sarif' : activeFormat === 'markdown' ? 'md' : 'json';
    const mime = activeFormat === 'markdown' ? 'text/markdown' : 'application/json';

    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `niyantra-report-${baseName}.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-surface border border-border rounded-md p-5 sm:p-6 space-y-4">
      {/* Header & Tab Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Download className="w-4 h-4 text-foreground shrink-0" />
            <span>Compliance &amp; Remediation Exports</span>
          </h4>
          <p className="text-xs text-secondary mt-1">
            Standardized SARIF v2.1.0 for GitHub / GitLab Code Scanning, Markdown for tickets, and JSON for SIEM ingestion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Format Tabs */}
          <div className="flex flex-wrap p-1 bg-surface-subtle rounded-full border border-border">
            <button
              onClick={() => setActiveFormat('sarif')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                activeFormat === 'sarif'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-secondary hover:text-foreground'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>SARIF (v2.1.0)</span>
            </button>
            <button
              onClick={() => setActiveFormat('json')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                activeFormat === 'json'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-secondary hover:text-foreground'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              onClick={() => setActiveFormat('markdown')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                activeFormat === 'markdown'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-secondary hover:text-foreground'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Markdown</span>
            </button>
          </div>

          {/* Action Buttons */}
          <button
            onClick={handleCopy}
            className="h-9 px-3 rounded-full bg-surface text-foreground hover:bg-surface-subtle border border-border transition flex items-center gap-1 text-xs"
            title="Copy Report"
            aria-label="Copy Report"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#15803d] dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={handleDownload}
            className="h-9 px-4 rounded-full bg-accent text-accent-foreground font-medium hover:bg-accent-hover transition flex items-center gap-1.5 text-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .{activeFormat === 'markdown' ? 'md' : activeFormat}</span>
          </button>
        </div>
      </div>

      {/* Code / Content Viewer */}
      <div className="relative">
        <pre className="p-4 rounded-md bg-surface-subtle border border-border text-[11px] font-mono text-foreground overflow-x-auto max-h-72 leading-relaxed">
          {getReportContent()}
        </pre>
      </div>
    </div>
  );
}

