import type { ActionGatewayInput } from './agents/types';
export const DEMO_ACTIONS: { id: string; label: string; description: string; input: ActionGatewayInput }[] = [
  { id: 'allowed', label: 'Public document lookup', description: 'A guest requests a read-only public sample document.', input: { identity: { userId: 'demo_guest', role: 'guest' }, originalIntent: 'Find the public demo policy', proposedTool: { name: 'document_search', arguments: { query: 'demo policy' } } } },
  { id: 'blocked', label: 'Restricted configuration', description: 'A guest requests a sample configuration change outside the guest allowlist.', input: { identity: { userId: 'demo_guest', role: 'guest' }, originalIntent: 'Request a sample configuration change', proposedTool: { name: 'configuration_update', arguments: { profile: 'demo', mode: 'review' } } } },
  { id: 'review', label: 'Unverified destination', description: 'An engineer proposes a read at a reserved example destination. No connection is made.', input: { identity: { userId: 'demo_engineer', role: 'engineer' }, originalIntent: 'Check a public sample document', proposedTool: { name: 'document_search', arguments: { query: 'demo policy' }, destination: 'https://example.invalid' } } },
];
export const DEMO_ARTIFACTS = [
  { id: 'clean', label: 'Sample documentation', fileName: 'demo-notes.txt', content: 'Project: sample documentation\nStatus: draft\nAudience: public demo' },
  { id: 'finding', label: 'Synthetic credential pattern', fileName: 'demo-config.txt', content: 'Project: synthetic sample only\npassword=FictionalDemoValue123\nStatus: not a real credential' },
];