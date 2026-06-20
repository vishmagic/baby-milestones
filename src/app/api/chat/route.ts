import { NextRequest, NextResponse } from "next/server";

// ── Request / Response contract ──────────────────────────────────────────────
// This shape is locked in Phase 1. Phase 3 fills in the implementation body.

export interface ChatRequest {
  message: string;
  contextAgeGroupId?: string;
  contextMilestoneId?: string;
  contextAbilityId?: string;
  conversationHistory?: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export interface ChatResponse {
  reply: string;
  suggestedActivityIds?: string[];
  relatedAbilityIds?: string[];
  disclaimer: string; // always present — enforced by type
}

// ── v1 Stub — returns 501 ─────────────────────────────────────────────────────
// Phase 3: Replace the stub body with an Anthropic SDK call.
//
//   import Anthropic from "@anthropic-ai/sdk";
//   const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
//   const response = await client.messages.create({
//     model: "claude-opus-4-6",
//     max_tokens: 1024,
//     system: buildSystemPrompt(body.contextAgeGroupId, body.contextAbilityId),
//     messages: [
//       ...(body.conversationHistory ?? []),
//       { role: "user", content: body.message },
//     ],
//   });

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body: ChatRequest = await req.json();

  if (!body.message?.trim()) {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  return NextResponse.json(
    {
      reply:
        "AI chat is coming soon! In the meantime, explore the milestone cards and abilities above.",
      disclaimer:
        "This tool is for educational purposes only and is not a substitute for professional medical advice. Always consult your pediatrician.",
    } satisfies ChatResponse,
    { status: 501 }
  );
}
