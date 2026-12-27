import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";

const createTableSchema = z.object({
  label: z.string().trim().min(1, "Table name is required").max(40),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createTableSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid table label is required" }, { status: 400 });
  }

  try {
    const table = await db.table.create({
      data: {
        restaurantId: session.restaurantId,
        label: parsed.data.label,
      },
      select: { id: true, label: true, qrToken: true },
    });
    return NextResponse.json({ ok: true, table }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "A table with that name already exists" },
      { status: 409 },
    );
  }
}
