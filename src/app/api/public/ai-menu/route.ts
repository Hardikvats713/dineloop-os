import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { answerMenuQuestion } from "@/server/services/ai-menu.service";
import { logger } from "@/lib/logger";

const aiMenuSchema = z.object({
  restaurantSlug: z.string().min(2).max(80),
  question: z.string().trim().min(2).max(300),
});

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(`ai-menu:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many questions. Please wait a moment." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = aiMenuSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter a valid question" }, { status: 400 });
  }

  try {
    const result = await answerMenuQuestion(parsed.data);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    logger.error({ err }, "AI menu assistant error");
    return NextResponse.json({ error: "Could not answer right now" }, { status: 500 });
  }
}
