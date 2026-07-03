"use client";

import Image from "@/components/ui/fallback-image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, MapPin, Mail, Phone, Search, ShoppingBag, Star, ShieldCheck, RefreshCcw, Headphones } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/category-card";
import { ProductCard } from "@/components/product-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { FAQAccordion } from "@/components/faq-accordion";
import {
  navigationLinks,
  trustedBrands,
  featuredCategories,
  bestSellers,
  promotionalFeature,
  benefits,
  testimonials,
  statistics,
  faqs,
} from "@/lib/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020714] text-slate-100">
      <Navbar />
      <main id="home" className="relative overflow-hidden">
        <section className="relative isolate overflow-hidden px-6 pb-16 pt-10 sm:px-8 lg:px-10">
          <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.2),transparent_45%),linear-gradient(180deg,rgba(15,23,42,0.9),transparent)]" />
          <div className="mx-auto flex max-w-7xl flex-col gap-12 xl:flex-row xl:items-center xl:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="mx-auto w-full max-w-2xl space-y-8 text-center xl:mx-0 xl:text-left"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-orange-300 shadow-sm shadow-orange-500/10">
                Premium launch offer
              </p>
              <div className="space-y-6">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Rockyng Enterprises brings premium shopping to every customer.
                </h1>
                <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  Our mission is to be the most customer-focused company on Earth. Discover a refined collection built to feel effortless, luxurious, and made for real life.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href="#shop" className="rounded-full px-8 py-4 text-sm font-semibold" size="default">
                  Shop Now
                </Button>
                <Button variant="secondary" href="#about" className="rounded-full px-8 py-4 text-sm font-semibold" size="default">
                  Learn more
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-left shadow-[0_20px_80px_-70px_rgba(249,115,22,0.6)]">
                  <p className="text-2xl font-semibold text-white">81%</p>
                  <p className="mt-2 text-sm text-slate-400">More conversions from first-time visitors.</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-left">
                  <p className="text-2xl font-semibold text-white">24/7</p>
                  <p className="mt-2 text-sm text-slate-400">Support ready to help every customer, every day.</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-left">
                  <p className="text-2xl font-semibold text-white">30-day</p>
                  <p className="mt-2 text-sm text-slate-400">Hassle-free returns on every order.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-xl xl:mr-0"
            >
              <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
              <div className="absolute right-0 top-24 h-52 w-52 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/95 shadow-[0_60px_120px_-80px_rgba(15,23,42,0.65)]">
                <Image
                  src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80"
                  alt="Premium product display"
                  width={900}
                  height={900}
                  className="h-[520px] w-full object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent px-6 py-8">
                  <div className="max-w-md text-white">
                    <p className="text-sm uppercase tracking-[0.35em] text-orange-300">Exclusive curation</p>
                    <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Designed to feel elevated from the first glance.</h2>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4">
            {trustedBrands.map((brand) => (
              <div key={brand.name} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center text-sm font-semibold text-slate-200 shadow-[0_20px_60px_-55px_rgba(249,115,22,0.5)]">
                <Image src={brand.logo} alt={brand.name} width={120} height={35} className="mx-auto h-10 w-auto object-contain" />
              </div>
            ))}
          </div>
        </section>

        <section id="categories" className="px-6 pb-20 sm:px-8 lg:px-10">
          <SectionHeading
            title="Discover the categories that make every day feel premium."
            subtitle="Browse our signature collections and experience design that makes every purchase feel essential."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredCategories.map((category) => (
              <CategoryCard key={category.title} title={category.title} description={category.description} image={category.image} />
            ))}
          </div>
        </section>

        <section id="shop" className="bg-slate-950/80 px-6 pb-20 pt-14 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Our best sellers are selected for everyday performance." 
              subtitle="Shop the pieces that customers love for comfort, style, and effortless quality."
              align="center"
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-6 pb-20 pt-16 sm:px-8 lg:px-10">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(251,146,60,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,121,63,0.12),transparent_25%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2.5rem] border border-white/10 bg-slate-900/90 p-10 shadow-[0_60px_120px_-90px_rgba(249,115,22,0.55)] lg:grid-cols-[1.2fr_1fr] lg:p-14">
            <div className="space-y-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-orange-300">Launch campaign</p>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Save up to 25% on curated gear built for modern life.</h2>
              <p className="max-w-xl text-base leading-8 text-slate-300">This limited-time promotion highlights the essentials that deliver style, performance, and the confidence customers trust.</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button href="#shop" className="rounded-full px-8 py-4">Claim the offer</Button>
                <Button variant="secondary" href="#categories" className="rounded-full px-8 py-4">Browse collections</Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-slate-950/90 p-4">
                  <div className="flex items-center gap-3 text-orange-300">
                    <ShoppingBag size={18} />
                    <span className="text-sm font-semibold uppercase tracking-[0.25em]">Shop with ease</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">Selected essentials delivered with fast, reliable service.</p>
                </div>
                <div className="rounded-[1.75rem] bg-slate-950/90 p-4">
                  <div className="flex items-center gap-3 text-orange-300">
                    <ShieldCheck size={18} />
                    <span className="text-sm font-semibold uppercase tracking-[0.25em]">Confidence guaranteed</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">Trusted checkout, secure payment, and customer-first policies.</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-slate-950/80 p-6 shadow-2xl">
              <Image src={promotionalFeature.image} alt={promotionalFeature.title} width={900} height={900} className="h-full w-full rounded-[1.75rem] object-cover" />
              <div className="absolute inset-x-0 bottom-0 rounded-b-[1.75rem] bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-transparent p-8 text-white">
                <p className="text-sm uppercase tracking-[0.28em] text-orange-300">Featured advantage</p>
                <h3 className="mt-3 text-3xl font-semibold">{promotionalFeature.title}</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 sm:px-8 lg:px-10">
          <SectionHeading title="Why customers choose Rockyng." subtitle="Luxury service, thoughtful delivery, and support built around every purchase." align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-[0_30px_60px_-50px_rgba(15,23,42,0.5)]"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-500/10 text-orange-300">
                  {benefit.icon === "rocket" ? <ArrowRight size={24} /> : null}
                  {benefit.icon === "shield" ? <ShieldCheck size={24} /> : null}
                  {benefit.icon === "refresh-cw" ? <RefreshCcw size={24} /> : null}
                  {benefit.icon === "headphones" ? <Headphones size={24} /> : null}
                </div>
                <h3 className="text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{benefit.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="bg-slate-950/80 px-6 pb-20 pt-16 sm:px-8 lg:px-10">
          <SectionHeading title="Trusted by customers who expect more." subtitle="Real feedback from people who love the Rockyng experience." align="center" />
          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </section>

        <section className="px-6 pb-20 pt-16 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300 px-8 py-14 text-white shadow-[0_60px_120px_-90px_rgba(249,115,22,0.65)] sm:px-12">
            <div className="grid gap-8 md:grid-cols-4">
              {statistics.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-100/90">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-6 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/90 p-10 shadow-[0_50px_120px_-90px_rgba(15,23,42,0.6)]">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-orange-300">Stay updated</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Get launch updates and exclusive offers.</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">Join the list for early access to new collections, event invitations, and priority support.</p>
              </div>
              <form className="space-y-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_60px_-45px_rgba(0,0,0,0.4)]">
                <label className="block text-sm font-medium text-slate-200" htmlFor="email">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-950/90 px-5 py-4 text-sm text-white outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-300/30"
                  />
                  <Button type="submit" className="rounded-full px-8 py-4 text-sm font-semibold">Subscribe</Button>
                </div>
                <p className="text-xs leading-6 text-slate-400">We’ll only send you launch news and exclusive offers. No spam, ever.</p>
              </form>
            </div>
          </div>
        </section>

        <section id="faq" className="px-6 pb-24 sm:px-8 lg:px-10">
          <SectionHeading title="Frequently asked questions." subtitle="Clear answers for the details that matter most." align="center" />
          <div className="mt-12 mx-auto max-w-4xl">
            <FAQAccordion items={faqs} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
