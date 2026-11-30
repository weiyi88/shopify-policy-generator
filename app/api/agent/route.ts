// ─── Agent API Route ──────────────────────────────────────────────────────────
// POST /api/agent
//
// Receives { type, storeInfo } from the client and returns { html }.
// Currently falls back to the local template engine; replace the body of
// generateWithLLM() with your real LLM call (OpenAI, Anthropic, etc.).
//
// Environment variables to add in .env:
//   OPENAI_API_KEY=sk-...
//   ANTHROPIC_API_KEY=sk-ant-...
//   AGENT_MODEL=gpt-4o          (or claude-opus-4-5, etc.)

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

import { generatePrivacyPolicy, generateRefundPolicy, generateToS } from '@/app/lib/policies';
import type { AgentRequest } from '@/app/lib/agent';

// TODO: Replace this stub with a real LLM call.
async function generateWithLLM(req: AgentRequest): Promise<string> {
  // Example (OpenAI):
  //
  // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  // const completion = await openai.chat.completions.create({
  //   model: process.env.AGENT_MODEL ?? 'gpt-4o',
  //   messages: [
  //     { role: 'system', content: SYSTEM_PROMPT },
  //     { role: 'user',   content: JSON.stringify(req) },
  //   ],
  // });
  // return completion.choices[0].message.content ?? '';

  // Fallback: local template engine until LLM is wired up.
  switch (req.type) {
    case 'privacy':
      return generatePrivacyPolicy(req.storeInfo);
    case 'refund':
      return generateRefundPolicy(req.storeInfo);
    case 'tos':
      return generateToS(req.storeInfo);
    default:
      return '';
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: AgentRequest = await request.json();

    if (!body.type || !body.storeInfo) {
      return NextResponse.json(
        { error: 'Missing required fields: type, storeInfo' },
        { status: 400 },
      );
    }

    const html = await generateWithLLM(body);
    return NextResponse.json({ html });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
