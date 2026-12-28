import { afterEach, describe, expect, it, vi } from 'vitest';
import { isPublicDemo } from '@/lib/demo-mode';
import { DEMO_ACTIONS, DEMO_ARTIFACTS } from '@/lib/public-demo-samples';
import { evaluateActionGateway, getAuditLogStore } from '@/lib/agents/gateway';
import { inspectArtifact } from '@/lib/scanner/artifact-engine';

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('public showcase safety', () => {
  it('enables public mode explicitly and on Vercel even if local opt-in is configured', () => {
    vi.stubEnv('NEXT_PUBLIC_NIYANTRA_DEMO', '1');
    expect(isPublicDemo()).toBe(true);
    vi.stubEnv('NEXT_PUBLIC_NIYANTRA_DEMO', '0');
    vi.stubEnv('NIYANTRA_LOCAL_MODE', '1');
    vi.stubEnv('VERCEL', '1');
    expect(isPublicDemo()).toBe(true);
  });

  it('uses real policy outcomes without storing sample audits or making network requests', async () => {
    const fetchSpy = vi.fn(() => { throw new Error('Outbound network forbidden'); });
    vi.stubGlobal('fetch', fetchSpy);
    const before = getAuditLogStore().length;
    const results = await Promise.all(DEMO_ACTIONS.map(s => evaluateActionGateway(s.input, { recordAudit: false })));
    expect(results.map(r => r.status)).toEqual(['ALLOW', 'BLOCK', 'REVIEW']);
    expect(getAuditLogStore().length).toBe(before);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('runs the real scanner on synthetic text with Gemini disabled and no network', async () => {
    const fetchSpy = vi.fn(() => { throw new Error('Outbound network forbidden'); });
    vi.stubGlobal('fetch', fetchSpy);
    const results = await Promise.all(DEMO_ARTIFACTS.map(s => inspectArtifact({ name: s.fileName, text: s.content }, { enableGemini: false })));
    expect(results[0].findings).toHaveLength(0);
    expect(results[1].findings.length).toBeGreaterThan(0);
    expect(results[1].cleanTextRedacted).not.toContain('FictionalDemoValue123');
    for (const result of results) { expect(result.geminiStatus).toBe('SKIPPED'); expect(result.executedFilesCount).toBe(0); }
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});