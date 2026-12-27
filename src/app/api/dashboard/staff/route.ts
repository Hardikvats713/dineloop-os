import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { getSession } from "@/server/auth";
import { hashPassword } from "@/lib/auth";
import { emailSchema } from "@/lib/validators/common";

const addStaffSchema = z.object({
  name: z.string().trim().min(2, "Staff name must be at least 2 characters").max(80),
  email: emailSchema,
  password: z.string().min(6, "Password must be at least 6 characters").max(80),
  role: z.enum(["MANAGER", "STAFF"]),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "OWNER") {
    return NextResponse.json({ error: "Only owners can add staff" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = addStaffSchema.safeParse(body);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message ?? "Valid name, email, password, and role required";
    return NextResponse.json({ error: firstErr }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const user = await db.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: parsed.data.name,
      passwordHash: hashPassword(parsed.data.password),
    },
  });

  const membership = await db.restaurantMember.upsert({
    where: {
      restaurantId_userId: {
        restaurantId: session.restaurantId,
        userId: user.id,
      },
    },
    update: { role: parsed.data.role },
    create: {
      restaurantId: session.restaurantId,
      userId: user.id,
      role: parsed.data.role,
    },
    include: { user: { select: { id: true, name: true, email: true } } },
  });

  return NextResponse.json({ ok: true, member: membership }, { status: 201 });
}
