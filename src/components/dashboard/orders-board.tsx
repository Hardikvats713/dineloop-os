"use client";

import { useCallback, useEffect, useState } from "react";
import { ChefHat, CheckCircle2, RefreshCw, Clock, Printer } from "lucide-react";
import { formatPaiseToInr } from "@/lib/currency";

type OrderStatus = "PENDING" | "PREPARING" | "READY" | "SERVED" | "CANCELLED";

export interface KotOrder {
  id: string;
  guestName: string;
  status: OrderStatus;
  totalPaise: number;
  discountPaise: number;
  couponCode: string | null;
  notes: string | null;
  createdAt: string;
  items: Array<{ id: string; name: string; quantity: number }>;
  tableSession: { table: { label: string } | null };
}

export interface OpenTableSession {
  id: string;
  openedAt: string;
  table: { label: string } | null;
  orders: Array<{ totalPaise: number }>;
}

const NEXT_STATUS: Partial<Record<OrderStatus, { label: string; next: OrderStatus }>> = {
  PENDING: { label: "Start Preparing", next: "PREPARING" },
  PREPARING: { label: "Mark Ready", next: "READY" },
  READY: { label: "Mark Served", next: "SERVED" },
};

function getElapsedMinutes(isoDate: string, nowMs: number): number {
  return Math.max(0, Math.floor((nowMs - new Date(isoDate).getTime()) / 60_000));
}

export function OrdersBoard({
  initialOrders,
  initialSessions,
}: {
  initialOrders: KotOrder[];
  initialSessions: OpenTableSession[];
}) {
  const [orders, setOrders] = useState<KotOrder[]>(initialOrders);
  const [sessions, setSessions] = useState<OpenTableSession[]>(initialSessions);
  const [refreshing, setRefreshing] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [settleMethod, setSettleMethod] = useState<Record<string, "UPI" | "CASH" | "CARD">>({});

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/dashboard/orders");
      if (res.ok) {
        const data = (await res.json()) as {
          orders: KotOrder[];
          openSessions: OpenTableSession[];
        };
        setOrders(data.orders);
        setSessions(data.openSessions);
        setNowMs(Date.now());
      }
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => void refresh(), 6000);
    const clock = setInterval(() => setNowMs(Date.now()), 30_000);
    return () => {
      clearInterval(timer);
      clearInterval(clock);
    };
  }, [refresh]);

  async function updateStatus(orderId: string, status: OrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    await fetch(`/api/dashboard/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  async function closeTableSession(sessionId: string) {
    const paymentMethod = settleMethod[sessionId] ?? "UPI";
    await fetch(`/api/dashboard/table-sessions/${sessionId}/close`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentMethod }),
    });
    await refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Kitchen Display (KDS) &amp; Table Bills</h1>
          <p className="text-sm text-stone-500">
            Live prep timers, kitchen tickets, and multi-mode table bill settlement.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <Printer className="h-3.5 w-3.5" />
            Print KOTs
          </button>
          <button
            type="button"
            onClick={() => void refresh()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {sessions.length > 0 && (
        <section className="space-y-3 print:hidden">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
            Open Table Bills ({sessions.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sessions.map((s) => {
              const bill = s.orders.reduce((sum, o) => sum + o.totalPaise, 0);
              const method = settleMethod[s.id] ?? "UPI";
              return (
                <div
                  key={s.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-stone-900">{s.table?.label ?? "Walk-In"}</p>
                    <p className="text-sm font-bold text-stone-900">{formatPaiseToInr(bill)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={method}
                      onChange={(e) =>
                        setSettleMethod((prev) => ({
                          ...prev,
                          [s.id]: e.target.value as "UPI" | "CASH" | "CARD",
                        }))
                      }
                      className="rounded-xl border border-stone-300 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-700 outline-none"
                    >
                      <option value="UPI">UPI</option>
                      <option value="CASH">Cash</option>
                      <option value="CARD">Card</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void closeTableSession(s.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Settle &amp; Close
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Kitchen Order Tickets ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
            <ChefHat className="mx-auto h-8 w-8 text-stone-300" />
            <p className="mt-2">No active kitchen orders right now.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {orders.map((order) => {
              const action = NEXT_STATUS[order.status];
              const mins = getElapsedMinutes(order.createdAt, nowMs);
              const timerColor =
                order.status === "SERVED"
                  ? "bg-stone-100 text-stone-600"
                  : mins >= 15
                    ? "bg-red-100 text-red-700"
                    : mins >= 10
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-50 text-emerald-700";

              return (
                <div
                  key={order.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs break-inside-avoid"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-xs font-bold text-white">
                        {order.tableSession.table?.label ?? "Walk-In"}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${timerColor}`}
                      >
                        <Clock className="h-3 w-3" />
                        {mins}m
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          order.status === "SERVED"
                            ? "bg-emerald-50 text-emerald-700"
                            : order.status === "READY"
                              ? "bg-indigo-50 text-indigo-700"
                              : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-semibold text-stone-900">
                      Guest: {order.guestName}
                    </p>

                    <ul className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-sm text-stone-700">
                      {order.items.map((item) => (
                        <li key={item.id} className="flex justify-between">
                          <span>
                            <strong>{item.quantity}x</strong> {item.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {order.notes && (
                      <p className="mt-2 rounded-lg bg-stone-50 px-2.5 py-1.5 text-xs text-stone-600">
                        Note: {order.notes}
                      </p>
                    )}
                    {order.couponCode && (
                      <p className="mt-2 text-xs font-medium text-emerald-700">
                        Coupon {order.couponCode} (-{formatPaiseToInr(order.discountPaise)})
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                    <span className="font-bold text-stone-900">
                      {formatPaiseToInr(order.totalPaise)}
                    </span>
                    {action && (
                      <button
                        type="button"
                        onClick={() => void updateStatus(order.id, action.next)}
                        className="rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 print:hidden"
                      >
                        {action.label}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
