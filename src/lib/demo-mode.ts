/** Hosted deployments are sample-only by default. Local dev keeps the full workspace. */
export function isPublicDemo(): boolean {
  return process.env.NEXT_PUBLIC_NIYANTRA_DEMO === '1' || process.env.VERCEL === '1' ||
    (process.env.NODE_ENV === 'production' && process.env.NIYANTRA_LOCAL_MODE !== '1');
}