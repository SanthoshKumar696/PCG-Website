import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Lightbulb, Leaf, Award, Recycle, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import sustHero from "@/assets/sustainability-hero.jpg";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability — PCG Lubricants" },
      { name: "description", content: "Driving a greener industrial future through biodegradable formulations, renewable base oils and carbon-neutral plants." },
    ],
  }),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Sustainability" }]}
        eyebrow="Sustainability"
        title="Our path to"
        highlight="a cleaner future"
        description="Revolutionizing the industrial landscape with state-of-the-art lubricants and green technologies that meaningfully reduce environmental impact."
      />

      {/* Pillars */}
      <section className="py-24">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Core sustainable pillars" title="Driving green" highlight="mechanical evolution" />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { icon: Lightbulb, tag: "Innovation", title: "Molecular formulation", desc: "Lab-engineered base oils that extend service life and reduce friction at the molecular level.", badge: "Fully Synthetic Ester Technology" },
              { icon: Leaf, tag: "Eco-Friendly", title: "Carbon-aware packaging", desc: "100% recyclable HDPE containers and biodegradable hydraulic fluid lines.", badge: "100% Recyclable Packaging" },
              { icon: Award, tag: "Excellence", title: "Operational rigor", desc: "Plants audited annually against ISO 14001 and ISO 50001 environmental management systems.", badge: "Certified OEM Backing" },
            ].map((p, i) => (
              <motion.div
                key={p.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-card border border-border shadow-card overflow-hidden hover:shadow-premium transition-shadow"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-eco/30 to-emerald-300/30 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_oklch(0.68_0.16_160_/_0.5),_transparent)]" />
                  <span className="absolute top-3 left-3 rounded-full bg-navy/90 backdrop-blur px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-white">{p.tag}</span>
                </div>
                <div className="p-6">
                  <p.icon className="h-6 w-6 text-eco mb-3" />
                  <h3 className="font-display font-bold text-lg text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-eco">
                    <Recycle className="h-3.5 w-3.5" /> {p.badge}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-up: reports + green products */}
      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-card border border-border p-8 shadow-card">
            <span className="inline-flex rounded-full bg-muted px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-navy">Corporate Transparency</span>
            <h3 className="font-display text-2xl font-bold text-navy mt-4">Sustainability reports</h3>
            <p className="text-muted-foreground text-sm mt-2">Annual ESG disclosures aligned with GRI Standards and the UN Global Compact.</p>
            <div className="mt-6 rounded-xl border border-border p-4 bg-muted/50">
              <div className="font-display font-bold text-navy">2025 ESG Disclosure</div>
              <div className="text-xs text-muted-foreground mt-1">Updated quarterly — operational, scope-1/2/3, water and waste KPIs.</div>
            </div>
            <button className="mt-6 w-full rounded-xl bg-navy text-white py-3 font-semibold text-sm hover:bg-orange transition-colors">
              Visit Investor Portal
            </button>
          </div>
          <div className="rounded-3xl bg-navy-gradient text-white p-8 shadow-premium relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-eco/30 blur-3xl" />
            <span className="inline-flex rounded-full glass px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-eco">New in our line-up</span>
            <h3 className="font-display text-2xl font-bold mt-4 relative">PCG Green lubricants</h3>
            <p className="text-white/70 text-sm mt-2 relative">Our line of premium green lubricants engineered to reduce carbon footprint for fleet and industrial operations.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 relative">
              {["PCG Greenmile", "PCG Refluxx"].map((n) => (
                <div key={n} className="rounded-xl glass p-3">
                  <div className="font-bold text-sm">{n}</div>
                  <div className="text-[10px] text-white/60 mt-1">Bio-formulated</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2 relative">
              <Link to="/products" className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-orange-gradient py-2.5 text-sm font-semibold">
                Browse green products <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Future energy */}
      <section className="py-24">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <img src={sustHero} alt="Sustainability" loading="lazy" className="rounded-3xl shadow-premium aspect-[4/3] object-cover" />
          <div>
            <span className="inline-flex rounded-full bg-eco/15 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-eco">Decarbonising infrastructure</span>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3">Our future in green energy</h3>
            <p className="text-muted-foreground mt-4">
              We are committed to a cleaner, more sustainable future. As demand for renewable energy grows, we recognize the urgent need for reliable and efficient hydrogen-compatible lubrication solutions for the transition.
            </p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 text-white px-6 py-3 font-semibold text-sm hover:bg-emerald-600 transition-colors">
              <Leaf className="h-4 w-4" /> Chat with us
            </button>
          </div>
        </div>
      </section>

      {/* Impact stats */}
      <section className="py-20 bg-navy-gradient text-white">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Impact in numbers</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Together we're building a cleaner, more efficient world — one lubricant at a time.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { v: 42, s: "%", l: "Carbon reduction" },
              { v: 100, s: "%", l: "Recyclable packs" },
              { v: 8, s: "M L", l: "Bio lubricants shipped" },
              { v: 26, s: "K t", l: "CO₂ avoided / year" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <AnimatedCounter value={s.v} suffix={s.s} />
                <div className="mt-2 text-sm text-white/70 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
