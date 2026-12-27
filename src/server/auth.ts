import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME, verifySessionToken, type SessionPayload } from "@/lib/auth";
import { db } from "@/server/db";

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

/**
 * Verifies session and active membership in PostgreSQL.
 * Redirects to /login for server components when unauthenticated.
 */
export async function requireTenantSession(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  try {
    const membership = await db.restaurantMember.findUnique({
      where: {
        restaurantId_userId: {
          restaurantId: session.restaurantId,
          userId: session.userId,
        },
      },
      select: { role: true },
    });

    if (!membership) {
      redirect("/login");
    }

    return { ...session, role: membership.role };
  } catch {
    redirect("/login");
  }
}
