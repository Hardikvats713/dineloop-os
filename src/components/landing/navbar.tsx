"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, UtensilsCrossed, X } from "lucide-react";

const links = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#workflow" },
  { label: "Who it's for", href: "#formats" },
];

export function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e2d8] bg-[#f7f5f0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="DineLoop home">
          <span className="flex h-9 w-9 items-center justify-center bg-[#a9573b] text-white"><UtensilsCrossed className="h-[17px] w-[17px]" /></span>
          <span className="text-[17px] font-semibold tracking-[-0.04em] text-[#282c25]">dineloop<span className="text-[#a9573b]">.</span></span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-[13px] font-medium text-[#65695f] transition hover:text-[#a9573b]">{link.label}</Link>)}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link href="/login" className="text-[13px] font-semibold text-[#45493f] transition hover:text-[#a9573b]">Sign in</Link>
          <Link href="/login" className="inline-flex items-center gap-2 bg-[#a9573b] px-4 py-3 text-[13px] font-semibold text-white transition hover:bg-[#91472f]">Open workspace <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        </div>

        <button type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)} className="flex h-10 w-10 items-center justify-center border border-[#ded9ce] text-[#34382f] md:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#e7e2d8] bg-[#f7f5f0] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="py-3 text-sm font-medium text-[#45493f]">{link.label}</Link>)}
          </nav>
          <Link href="/login" onClick={() => setMobileOpen(false)} className="mt-4 flex items-center justify-center gap-2 bg-[#a9573b] px-4 py-3.5 text-sm font-semibold text-white">Open workspace <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      )}
    </header>
  );
}
