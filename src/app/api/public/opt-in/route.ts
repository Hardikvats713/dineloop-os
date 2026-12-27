import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { optInSchema } from "@/lib/validators/opt-in";
import {
  captureCustomerOptIn,
  RestaurantNotFoundError,
} from "@/server/services/customer.service";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = checkRateLimit(`optin:${ip}`, 15, 60_000);

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = optInSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const result = await captureCustomerOptIn(parsed.data);
    return NextResponse.json({ ok: true, ...result }, { status: result.isNewCustomer ? 201 : 200 });
  } catch (err) {
    if (err instanceof RestaurantNotFoundError) {
      return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
    }
    logger.error({ err }, "Unexpected error in /api/public/opt-in");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
