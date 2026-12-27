import { db } from "@/server/db";
import { requireTenantSession } from "@/server/auth";
import { MenuManager } from "@/components/dashboard/menu-manager";

export const dynamic = "force-dynamic";

export default async function DashboardMenuPage() {
  const session = await requireTenantSession();

  const items = await db.menuItem.findMany({
    where: { restaurantId: session.restaurantId },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-2xl font-bold text-stone-900">Digital Menu</h1>
        <p className="text-sm text-stone-500">
          Add dishes or toggle availability in real time on your QR menu.
        </p>
      </div>
      <MenuManager items={items} />
    </main>
  );
}
