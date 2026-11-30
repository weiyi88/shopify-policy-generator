// ─── Agent Configuration ──────────────────────────────────────────────────────
// Wires the "Generate Policy Text" button to an LLM agent instead of (or in
// addition to) the local template engine in app/lib/policies.ts.
//
// Set AGENT_ENABLED=true in .env to route generation through the API.
// The agent endpoint lives at /api/agent (app/api/agent/route.ts).

import type { StoreInfo } from '@/app/lib/policies';

export const AGENT_ENABLED = process.env.NEXT_PUBLIC_AGENT_ENABLED === 'true';

export type AgentPolicyType = 'privacy' | 'refund' | 'tos';

export interface AgentRequest {
  type: AgentPolicyType;
  storeInfo: StoreInfo;
}

export interface AgentResponse {
  html: string;
}

// Calls the Next.js API route which proxies the LLM request server-side so
// API keys are never exposed to the browser.
export async function generatePolicyViaAgent(request: AgentRequest): Promise<AgentResponse> {
  const res = await fetch('/api/agent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Agent error ${res.status}: ${text}`);
  }

  return res.json() as Promise<AgentResponse>;
}
