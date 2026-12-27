import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BarChart3, ChefHat, Check, Clock3,
  CreditCard, QrCode, ReceiptText, ShieldCheck, Smartphone,
  Users, Utensils, WalletCards, Zap,
} from "lucide-react";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingFooter } from "@/components/landing/footer";

const features = [
  { icon: CreditCard, title: "Counter POS", desc: "Take dine-in, takeaway and delivery orders from one quick billing screen.", tag: "Front of house" },
  { icon: ChefHat, title: "Kitchen display", desc: "Send clear KOTs to the kitchen and keep every order moving.", tag: "Kitchen" },
  { icon: QrCode, title: "Table QR ordering", desc: "Let guests browse the menu and order from their own phones.", tag: "Guest experience" },
  { icon: Users, title: "Guest CRM", desc: "Keep customer details and visit history together in one place.", tag: "Relationships" },
  { icon: Smartphone, title: "WhatsApp campaigns", desc: "Reach opted-in guests with birthday and win-back messages.", tag: "Retention" },
  { icon: BarChart3, title: "Sales reports", desc: "Review sales, tax and payment breakdowns without juggling sheets.", tag: "Operations" },
];

const steps = [
  ["01", "A guest places an order", "At the counter or from a table QR menu."],
  ["02", "The kitchen gets the ticket", "Orders move to the kitchen display for preparation."],
  ["03", "Your team closes the bill", "Settle by UPI, cash or card and keep the table status current."],
  ["04", "The visit becomes a relationship", "With consent, guest details can support relevant follow-ups."],
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5f0] text-[#242720]">
      <LandingNavbar />

      <section className="relative border-b border-[#e6e2d9]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 border border-[#ded8ca] bg-[#f0ede5] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#62675a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b85f3d]" />
              Restaurant operations, connected
            </div>
            <h1 className="max-w-2xl text-[clamp(3.2rem,6.5vw,6.2rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-[#252820]">
              A calmer way to run your <span className="font-serif font-normal italic text-[#a9573b]">restaurant.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#66695f] sm:text-lg">
              Bring billing, table ordering, kitchen tickets and guest follow-ups into one practical workspace. Spend less time switching tools and more time looking after the room.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/login" className="inline-flex items-center gap-3 bg-[#a9573b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#91472f]">
                Open the dashboard <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/r/brew-house-cafe" className="inline-flex items-center gap-2 border border-[#d8d3c8] px-6 py-4 text-sm font-semibold text-[#34382f] transition hover:border-[#a9573b] hover:text-[#a9573b]">
                Explore guest ordering <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e3dfd6] pt-5 text-xs font-medium text-[#74776d]">
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#a9573b]" /> GST-ready billing</span>
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#a9573b]" /> UPI, cash and card</span>
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#a9573b]" /> Guest opt-in controls</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-10 -top-12 h-64 w-64 rounded-full bg-[#e9dfcf] blur-3xl" />
            <div className="relative border border-[#ded9ce] bg-[#fffefa] p-3 shadow-[0_28px_80px_rgba(49,43,31,0.10)] sm:p-5">
              <div className="flex items-center justify-between border-b border-[#ece8df] px-2 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#929286]">DineLoop / Overview</p>
                  <p className="mt-1 text-sm font-semibold text-[#30342c]">Today at your restaurant</p>
                </div>
                <span className="inline-flex items-center gap-2 bg-[#edf1e8] px-3 py-1.5 text-[10px] font-semibold text-[#586b4c]"><span className="h-1.5 w-1.5 rounded-full bg-[#6d8a5b]" /> Workspace preview</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-4 sm:gap-3">
                {[
                  ["Orders", "Live queue"],
                  ["Tables", "Floor status"],
                  ["Payments", "UPI · Cash · Card"],
                ].map(([label, sub]) => (
                  <div key={label} className="bg-[#f5f3ed] p-3 sm:p-4">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#85877d]">{label}</p>
                    <p className="mt-2 text-xs font-semibold text-[#34382f] sm:text-sm">{sub}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                <div className="border border-[#ebe7de] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#383c33]">Kitchen queue</p>
                    <span className="text-[10px] text-[#929286]">Order status</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {[
                      ["#1042", "2 × Masala Dosa", "Preparing", "bg-[#f4ead7] text-[#93672d]"],
                      ["#1043", "1 × Cold Coffee", "New order", "bg-[#e8eee4] text-[#5c7651]"],
                      ["#1044", "1 × Paneer Wrap", "Ready", "bg-[#e8ecef] text-[#566c7b]"],
                    ].map(([id, item, status, tone]) => (
                      <div key={id} className="flex items-center justify-between gap-2 border-b border-[#f0ede7] pb-3 last:border-0 last:pb-0">
                        <div><p className="text-[10px] text-[#99998f]">{id}</p><p className="mt-0.5 text-xs font-medium text-[#3a3d35]">{item}</p></div>
                        <span className={`px-2 py-1 text-[9px] font-semibold ${tone}`}>{status}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border border-[#ebe7de] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#383c33]">Table plan</p>
                    <span className="text-[10px] text-[#929286]">Floor view</span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {[
                      ["T01", "Occupied", "bg-[#f2e4d9] border-[#e6c9b7]"],
                      ["T02", "Available", "bg-[#edf1e8] border-[#d8e2d0]"],
                      ["T03", "Available", "bg-[#edf1e8] border-[#d8e2d0]"],
                      ["T04", "Occupied", "bg-[#f2e4d9] border-[#e6c9b7]"],
                    ].map(([table, state, tone]) => (
                      <div key={table} className={`border p-3 ${tone}`}>
                        <p className="text-xs font-semibold text-[#41443b]">{table}</p>
                        <p className="mt-1 text-[9px] text-[#77796f]">{state}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-3 text-[9px] text-[#85877d]"><span className="h-2 w-2 bg-[#c78b69]" /> Occupied <span className="h-2 w-2 bg-[#9eaf91]" /> Available</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#ece8df] pt-4">
                <span className="text-[10px] text-[#85877d]">A single view for the front and back of house</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#a9573b]">DineLoop OS <ArrowUpRight className="h-3 w-3" /></span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 border border-[#e1dace] bg-[#fffefa] px-4 py-3 shadow-lg sm:flex">
              <span className="flex h-9 w-9 items-center justify-center bg-[#f3e7dd] text-[#a9573b]"><Zap className="h-4 w-4" /></span>
              <div><p className="text-xs font-semibold text-[#373a32]">One connected workflow</p><p className="mt-0.5 text-[10px] text-[#85877d]">From first order to final bill</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e6e2d9] bg-[#eeece5]">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3"><ReceiptText className="h-5 w-5 text-[#a9573b]" /><div><p className="text-sm font-semibold">Billing that stays simple</p><p className="mt-1 text-xs text-[#77796f]">GST and payment modes together</p></div></div>
          <div className="flex items-center gap-3"><Utensils className="h-5 w-5 text-[#a9573b]" /><div><p className="text-sm font-semibold">A smoother service floor</p><p className="mt-1 text-xs text-[#77796f]">Tables, QR orders and kitchen tickets</p></div></div>
          <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-[#a9573b]" /><div><p className="text-sm font-semibold">Guest-first follow-ups</p><p className="mt-1 text-xs text-[#77796f]">Built around customer opt-in</p></div></div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a9573b]">The platform</p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">The details of service, <span className="font-serif font-normal italic text-[#a9573b]">taken care of.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#6e7167]">A set of focused tools for the moments that make a restaurant run: taking an order, preparing it, serving it and welcoming guests back.</p>
            <Link href="/login" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#a9573b] hover:gap-3">See the owner workspace <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-px border border-[#e3dfd6] bg-[#e3dfd6] sm:grid-cols-2">
            {features.map(({ icon: Icon, title, desc, tag }, i) => (
              <article key={title} className="group bg-[#fbfaf6] p-6 transition-colors hover:bg-white sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center border border-[#e6e0d5] bg-[#f3f0e8] text-[#a9573b]"><Icon className="h-[18px] w-[18px]" /></span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#99998f]">{tag}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold tracking-[-0.02em] text-[#30342c]">{title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#77796f]">{desc}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#a9573b] opacity-0 transition group-hover:opacity-100">Explore module <ArrowUpRight className="h-3.5 w-3.5" /></span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-[#252a23] text-[#f7f5f0]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d08a69]">How it works</p>
              <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">One service flow. <span className="font-serif font-normal italic text-[#d08a69]">Fewer loose ends.</span></h2>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#b8b9ae]">Keep the hand-offs between your team and your guests clear, from the first tap to the end of the visit.</p>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {steps.map(([num, title, desc]) => (
                <div key={num} className="grid gap-3 py-6 sm:grid-cols-[64px_1fr] sm:gap-6">
                  <span className="font-serif text-2xl italic text-[#d08a69]">{num}</span>
                  <div><h3 className="text-lg font-medium">{title}</h3><p className="mt-1.5 text-sm leading-6 text-[#b8b9ae]">{desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="formats" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-[#e2ded4] pb-8 sm:flex-row sm:items-end">
          <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a9573b]">Made for hospitality</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Fits the way your team works.</h2></div>
          <p className="max-w-md text-sm leading-6 text-[#77796f]">From a neighbourhood café to a busy quick-service counter, keep everyday operations in one place.</p>
        </div>
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Cafés & bakeries", "Counter orders, table QR and guest rewards."],
            ["02", "Dine-in restaurants", "Table visibility, shared carts and kitchen tickets."],
            ["03", "QSR & takeaways", "Quick billing and clear order hand-offs."],
            ["04", "Cloud kitchens", "A focused queue for incoming kitchen orders."],
          ].map(([num, title, desc]) => (
            <div key={num} className="border-b border-[#e2ded4] py-7 sm:border-r sm:px-5 sm:first:pl-0 lg:first:pl-0">
              <span className="font-serif text-xl italic text-[#a9573b]">{num}</span>
              <h3 className="mt-5 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#77796f]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 bg-[#e9e2d6] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a9573b]">Ready when you are</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Give your team one clear place to run the day.</h2><p className="mt-3 text-sm text-[#6e7167]">Explore the owner workspace or try the guest ordering experience.</p></div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/login" className="inline-flex items-center gap-2 bg-[#a9573b] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#91472f]">Open dashboard <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/r/brew-house-cafe" className="inline-flex items-center gap-2 border border-[#c9bfb0] px-5 py-3.5 text-sm font-semibold text-[#34382f] transition hover:border-[#a9573b]">Try QR menu <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <LandingFooter />
    </main>
  );
}
