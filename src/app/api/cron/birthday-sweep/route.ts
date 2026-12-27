import { NextRequest, NextResponse } from "next/server";
import { isAuthorizedCronRequest } from "@/lib/cron-auth";
import { runBirthdaySweep } from "@/server/services/campaign.service";
import { logger } from "@/lib/logger";

async function handleSweep(req: NextRequest) {
  if (!isAuthorizedCronRequest(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await runBirthdaySweep();
    logger.info({ summary }, "Completed birthday sweep");
    return NextResponse.json({ ok: true, ...summary });
  } catch (err) {
    logger.error({ err }, "Birthday sweep failed");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export const GET = handleSweep;
export const POST = handleSweep;
