import { db } from "@/server/db";
import { requireTenantSession } from "@/server/auth";
import {
  DEFAULT_CAMPAIGN_CONFIGS,
  type CampaignConfigDTO,
  type EditableCampaignType,
} from "@/lib/campaign-templates";
import { CampaignTemplatesEditor } from "@/components/dashboard/campaign-templates-editor";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  const session = await requireTenantSession(["OWNER", "MANAGER"]);

  const [restaurant, savedConfigs, logs] = await Promise.all([
    db.restaurant.findUnique({
      where: { id: session.restaurantId },
      select: { name: true },
    }),
    db.campaignConfig.findMany({
      where: { restaurantId: session.restaurantId },
      select: {
        type: true,
        enabled: true,
        offerLabel: true,
        validDays: true,
        messageTemplate: true,
      },
    }),
    db.messageLog.findMany({
      where: { restaurantId: session.restaurantId },
      include: {
        customer: { select: { name: true, phoneE164: true } },
      },
      orderBy: { sentAt: "desc" },
      take: 50,
    }),
  ]);

  const initialConfigs: Record<EditableCampaignType, CampaignConfigDTO> = {
    WELCOME: { ...DEFAULT_CAMPAIGN_CONFIGS.WELCOME },
    BIRTHDAY: { ...DEFAULT_CAMPAIGN_CONFIGS.BIRTHDAY },
    WINBACK: { ...DEFAULT_CAMPAIGN_CONFIGS.WINBACK },
  };

  for (const row of savedConfigs) {
    if (row.type === "WELCOME" || row.type === "BIRTHDAY" || row.type === "WINBACK") {
      initialConfigs[row.type] = {
        type: row.type,
        enabled: row.enabled,
        offerLabel: row.offerLabel,
        validDays: row.validDays,
        messageTemplate: row.messageTemplate,
      };
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Automated Campaigns</h1>
        <p className="text-sm text-slate-500">
          Customize Welcome, Birthday, and 30-day Win-Back offers and track recent WhatsApp dispatches.
        </p>
      </div>

      <CampaignTemplatesEditor
        restaurantName={restaurant?.name ?? "Your Restaurant"}
        initialConfigs={initialConfigs}
        canEdit={session.role === "OWNER" || session.role === "MANAGER"}
      />

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-4 py-3">
          <h2 className="text-sm font-bold text-slate-900">Recent Dispatches</h2>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Campaign</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Sent At</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                  No messages dispatched yet.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{log.customer.name}</div>
                    <div className="font-mono text-xs text-slate-500">{log.customer.phoneE164}</div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700">{log.campaignType}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        log.status === "FAILED"
                          ? "bg-red-50 text-red-700"
                          : log.status === "READ" || log.status === "DELIVERED"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {log.sentAt.toLocaleString("en-IN")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
