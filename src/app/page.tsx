import Link from "next/link";
import {
  ArrowRight,
  UtensilsCrossed,
  Coffee,
  Store,
  Flame,
  Building2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Hero3dPos } from "@/components/landing/hero-3d-pos";
import { CursorGlowBg } from "@/components/landing/cursor-glow-bg";
import { LandingNavbar } from "@/components/landing/navbar";
import { RotatingHeadline } from "@/components/landing/rotating-headline";
import { RepeatGuestGrowth } from "@/components/landing/repeat-guest-growth";
import { OrderJourney } from "@/components/landing/order-journey";
import { FiveProducts } from "@/components/landing/five-products";
import { ProductsSolutionsTabs } from "@/components/landing/products-solutions-tabs";
import { LandingFooter } from "@/components/landing/footer";

const MODULES = [
  "GST Billing",
  "KOT & KDS",
  "Table Floor Plan",
  "Smart QR Menu",
  "Shared Table Cart",
  "CRM & Loyalty",
  "WhatsApp Campaigns",
  "Hinglish Menu AI",
  "Sales Reports",
  "Staff & Roles",
];

const FORMATS = [
  { name: "Cafés & Bakeries", icon: Coffee, glow: "from-orange-500 to-amber-500 shadow-orange-500/25" },
  { name: "Fine Dine", icon: UtensilsCrossed, glow: "from-indigo-600 to-violet-600 shadow-indigo-600/25" },
  { name: "QSR & Takeaways", icon: Store, glow: "from-emerald-500 to-teal-500 shadow-emerald-500/25" },
  { name: "Cloud Kitchens", icon: Flame, glow: "from-rose-500 to-pink-500 shadow-rose-500/25" },
  { name: "Multi-Outlet Chains", icon: Building2, glow: "from-sky-500 to-blue-600 shadow-sky-500/25" },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-indigo-50 via-white to-orange-50 pt-20 text-slate-900">
      {/* Interactive Cursor-Reactive Mesh & Dot-Grid Background */}
      <CursorGlowBg />

      {/* TMBill-Style Frosted Glass Mega-Menu Navbar */}
      <LandingNavbar />

      {/* Hero section — editorial hospitality direction */}
      <section className="relative z-10 overflow-hidden border-b border-[#e7dfd5] bg-[#f8f5ef] py-14 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#e8c8b6]/35 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#d8a184]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 border border-[#e5d4c8] bg-[#f1e7de] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#925039]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ad5c40]" />
              One workspace for your restaurant
            </span>
            <h1 className="mt-7 max-w-2xl text-[clamp(3.1rem,6.1vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-[#272a23]">
              Good service starts <span className="font-serif font-normal italic text-[#a9573b]">behind the scenes.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#686b61] sm:text-lg">
              Bring billing, table ordering, kitchen tickets and guest relationships into one practical restaurant workspace. Keep the day moving without switching between disconnected tools.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/login" className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#a9573b] to-[#c47756] px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(169,87,59,0.18)] transition hover:-translate-y-0.5 hover:from-[#91472f] hover:to-[#b76749]">
                Open owner workspace <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/r/brew-house-cafe" className="inline-flex items-center gap-2 border border-[#d8cfc3] bg-[#fffdf9]/80 px-6 py-4 text-sm font-semibold text-[#34382f] transition hover:border-[#b56a4d] hover:text-[#9c5037]">
                Explore guest QR menu
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#e5ddd2] pt-5 text-xs font-semibold text-[#74766d]">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#a9573b]" /> GST-ready billing</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#a9573b]" /> UPI, cash &amp; card</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#a9573b]" /> Kitchen order flow</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[690px]">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#d9b49d]/45 via-[#eaded0]/20 to-[#a9573b]/20 blur-2xl" />
            <div className="relative overflow-hidden border border-[#e4d8ca] bg-[#e8dfd3] p-2 shadow-[0_28px_70px_rgba(56,42,30,0.18)] sm:p-3">
              <div className="relative aspect-[5/4] overflow-hidden bg-[#c6a78f]">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1500&q=88"
                  alt="Warmly lit contemporary restaurant dining room with wooden tables and ambient pendant lighting"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201a16]/65 via-[#201a16]/5 to-[#201a16]/10" />
                <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/35 bg-[#241f1b]/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm sm:left-7 sm:top-7">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d7a17d]" /> Restaurant operations, in sync
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7 sm:right-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">Front of house to kitchen</p>
                  <p className="mt-2 max-w-md font-serif text-3xl leading-tight sm:text-4xl">A better rhythm for every service.</p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-[#e9e1d6] bg-[#fffdf8]">
                <div className="px-3 py-4 sm:px-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#89877d]">Take orders</p><p className="mt-1.5 text-xs font-semibold text-[#34382f] sm:text-sm">POS &amp; QR menu</p></div>
                <div className="px-3 py-4 sm:px-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#89877d]">Prepare</p><p className="mt-1.5 text-xs font-semibold text-[#34382f] sm:text-sm">Live kitchen tickets</p></div>
                <div className="px-3 py-4 sm:px-5"><p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#89877d]">Reconnect</p><p className="mt-1.5 text-xs font-semibold text-[#34382f] sm:text-sm">Guest relationships</p></div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 border border-[#e4d8ca] bg-[#fffdf8] px-4 py-3 shadow-[0_12px_30px_rgba(56,42,30,0.12)] sm:flex">
              <span className="flex h-9 w-9 items-center justify-center bg-[#f2e4d9] text-[#a9573b]"><UtensilsCrossed className="h-4 w-4" /></span>
              <div><p className="text-xs font-semibold text-[#34382f]">One connected workflow</p><p className="mt-0.5 text-[10px] text-[#858277]">Less admin between every order</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Repeat Guest Growth Showcase */}
      <RepeatGuestGrowth />

      {/* Every Module. One Platform. */}
      <section className="relative z-10 py-6">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-white/80 bg-white/55 p-6 shadow-[0_8px_32px_rgba(31,38,135,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500">
              Every Module. Every App. One Platform.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {MODULES.map((m) => (
                <span
                  key={m}
                  className="rounded-xl border border-white/90 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-2xs"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Playing 7-Step Order Journey (Middle of Landing Page) */}
      <OrderJourney />

      {/* Five Products. Every Screen Your Restaurant Runs On. */}
      <FiveProducts />

      {/* Interactive Products & Solutions Tabs + Changing Spotlight */}
      <ProductsSolutionsTabs />

      {/* Whatever You Serve, DineLoop Fits the Way You Run */}
      <section id="formats" className="relative z-10 py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-3xl border border-white/80 bg-white/55 p-8 shadow-[0_8px_32px_rgba(31,38,135,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
            <h2 className="text-center text-2xl font-extrabold text-slate-900">
              Whatever You Serve, DineLoop Fits the Way You Run.
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {FORMATS.map((fmt) => {
                const Icon = fmt.icon;
                return (
                  <div
                    key={fmt.name}
                    className="inline-flex items-center gap-2.5 rounded-2xl border border-white/90 bg-white/85 px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm backdrop-blur-md transition hover:-translate-y-0.5"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-md ${fmt.glow}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{fmt.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Luminous Glass CTA Banner */}
      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 p-8 text-white shadow-2xl shadow-indigo-600/20 sm:p-12">
            <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Ready to run your restaurant on DineLoop OS?
                </h2>
                <p className="mt-2 text-sm text-indigo-100">
                  Sign in with the demo owner account or scan a table QR to experience the full flow.
                </p>
              </div>
              <Link
                href="/login"
                className="shrink-0 rounded-2xl border border-white/70 bg-white/90 px-6 py-3.5 text-sm font-extrabold text-indigo-700 shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white"
              >
                Launch Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Glassmorphic Footer */}
      <LandingFooter />
    </div>
  );
}
