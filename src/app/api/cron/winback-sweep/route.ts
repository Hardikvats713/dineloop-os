import { NextRequest, NextResponse } from "next/server";
import { isAuthorizedCronRequest } from "@/lib/cron-auth";
import { runWinbackSweep } from "@/server/services/campaign.service";
import { logger } from "@/lib/logger";

async function handleSweep(req: NextRequest) {
  if (!isAuthorizedCronRequest(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await runWinbackSweep(30);
    logger.info({ summary }, "Completed winback sweep");
    return NextResponse.json({ ok: true, ...summary });
  } catch (err) {
    logger.error({ err }, "Winback sweep failed");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const GET = handleSweep;
export const POST = handleSweep;
