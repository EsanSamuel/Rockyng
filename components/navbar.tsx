"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { navigationLinks } from "@/lib/data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="#home" className="text-lg font-semibold tracking-tight text-white">
          Rockyng
          <span className="ml-2 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-950">
            Soon
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-200 transition hover:text-white">
              {item.label}
            </a>
          ))}
          <a href="#shop" className="hidden text-sm font-medium text-slate-200 transition hover:text-white md:inline-flex">
            Shop Now
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/10">
            <Search size={18} />
          </button>
          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/10">
            <ShoppingCart size={18} />
          </button>
          <Button href="#shop" variant="secondary" size="sm" className="hidden md:inline-flex">
            Shop Now
          </Button>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/10 md:hidden">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-slate-950/95 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {navigationLinks.map((item) => (
              <a key={item.href} href={item.href} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/5">
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/10">
                <Search size={18} />
              </button>
              <button className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-slate-200 transition hover:bg-white/10">
                <ShoppingCart size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
