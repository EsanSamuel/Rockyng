import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Phone } from "lucide-react";
import { contact } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-16 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.3em] text-orange-400">Rockyng Enterprises</p>
          <h3 className="text-2xl font-semibold text-white">Built for every customer, every day.</h3>
          <p className="max-w-md leading-7 text-slate-400">
            Our mission is to be the most customer-focused company on Earth. Every decision, project, and product starts and ends with your needs in mind.
          </p>
          <div className="flex items-center gap-3 text-white">
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-white/10"><Facebook size={18} /></a>
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-white/10"><Instagram size={18} /></a>
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-white/10"><Twitter size={18} /></a>
            <a href="#" className="rounded-full bg-white/5 p-3 transition hover:bg-white/10"><Linkedin size={18} /></a>
          </div>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <a href={contact.phoneHref} className="flex items-center gap-2 transition hover:text-white">
              <Phone size={16} />
              <span>{contact.phone}</span>
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="block transition hover:text-white">
              WhatsApp: {contact.whatsapp}
            </a>
            <a href={contact.emailHref} className="block transition hover:text-white">
              {contact.email}
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Company</h4>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li><Link href="#about" className="transition hover:text-white">About</Link></li>
            <li><Link href="#contact" className="transition hover:text-white">Contact</Link></li>
            <li><Link href="#shop" className="transition hover:text-white">Careers</Link></li>
            <li><Link href="#" className="transition hover:text-white">Press</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Shop</h4>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li><Link href="#categories" className="transition hover:text-white">Categories</Link></li>
            <li><Link href="#shop" className="transition hover:text-white">Best Sellers</Link></li>
            <li><Link href="#" className="transition hover:text-white">New Arrivals</Link></li>
            <li><Link href="#" className="transition hover:text-white">Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Support</h4>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li><Link href="#faq" className="transition hover:text-white">FAQ</Link></li>
            <li><Link href="#" className="transition hover:text-white">Shipping</Link></li>
            <li><Link href="#" className="transition hover:text-white">Returns</Link></li>
            <li><Link href="#" className="transition hover:text-white">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
        <p>Copyright © 2026 Rockyng Enterprises. All rights reserved.</p>
      </div>
    </footer>
  );
}
