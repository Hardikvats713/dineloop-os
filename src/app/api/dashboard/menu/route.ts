import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";

const createMenuItemSchema = z.object({
  category: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(240).optional(),
  priceRupees: z.number().positive().max(100_000),
  isVeg: z.boolean().default(true),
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

  const parsed = createMenuItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid menu item data" }, { status: 400 });
  }

  const item = await db.menuItem.create({
    data: {
      restaurantId: session.restaurantId,
      category: parsed.data.category,
      name: parsed.data.name,
      description: parsed.data.description || null,
      pricePaise: Math.round(parsed.data.priceRupees * 100),
      isVeg: parsed.data.isVeg,
    },
  });

  return NextResponse.json({ ok: true, item }, { status: 201 });
}
