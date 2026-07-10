import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Globe2, Award, TrendingUp, Handshake, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { partners } from "@/data/products";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners — PCG Lubricants" },
      { name: "description", content: "Become a PCG partner — distribution, OEM and reseller programs across 50+ countries." },
    ],
  }),
  component: PartnersPage,
});

const regions = [
  { name: "Asia Pacific", count: 24 },
  { name: "Middle East & Africa", count: 18 },
  { name: "Europe", count: 21 },
  { name: "Americas", count: 14 },
];

function PartnersPage() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<{
    company: string; contact: string; email: string; region: string; volume: string; notes: string;
  }>();

  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Partners" }]}
        eyebrow="Partner network"
        title="Grow with"
        highlight="PCG"
        description="Join 200+ authorized distributors and channel partners delivering PCG formulations to industries worldwide."
      />

      {/* Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why partner" title="A program built for" highlight="long-term growth" />
          <div className="mt-14 grid md:grid-cols-4 gap-6">
            {[
              { icon: Globe2, t: "Global brand equity", d: "Sell formulations trusted by OEMs in 50+ countries." },
              { icon: TrendingUp, t: "Margin protection", d: "Tier-based pricing with marketing development funds." },
              { icon: Award, t: "Technical co-selling", d: "Access to certified application engineers." },
              { icon: Handshake, t: "Exclusive territories", d: "Geographic protection for committed partners." },
            ].map((b, i) => (
              <motion.div
                key={b.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-premium hover:-translate-y-1 transition-all"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient mb-4">
                  <b.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-navy">{b.t}</h3>
                <p className="text-sm text-muted-foreground mt-2">{b.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner grid */}
      <section className="py-20 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Authorized partners" title="Trusted by leaders" highlight="worldwide" />
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {partners.map((partner) => (
              <div key={partner.name} className="flex items-center justify-center rounded-3xl bg-white border border-border p-4 transition duration-300 hover:shadow-premium hover:-translate-y-1">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-16 w-full object-contain transition duration-300 ease-in-out hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Distribution network */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.map((r) => (
              <div key={r.name} className="rounded-2xl bg-navy-gradient text-white p-6 shadow-premium">
                <div className="font-display text-4xl font-bold text-gradient-orange">{r.count}</div>
                <div className="font-display font-bold mt-2">{r.name}</div>
                <div className="text-xs text-white/60 uppercase tracking-wider mt-1">Authorized partners</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a partner form */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Apply" title="Become a" highlight="PCG partner" />
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(async (d) => {
              await new Promise((r) => setTimeout(r, 700));
              console.log(d);
              toast.success("Application submitted — channel team will reach out shortly.");
              reset();
            })}
            className="mt-10 rounded-3xl bg-card border border-border p-8 shadow-card space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Company name" {...register("company", { required: true })} />
              <Field label="Contact person" {...register("contact", { required: true })} />
              <Field label="Email" type="email" {...register("email", { required: true })} />
              <Field label="Region" {...register("region")} placeholder="e.g. Southeast Asia" />
            </div>
            <Field label="Expected annual volume" {...register("volume")} placeholder="e.g. 500,000 litres" />
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-navy/70">Tell us about your business</label>
              <textarea
                rows={4}
                {...register("notes")}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-orange-glow hover:scale-[1.01] transition-transform disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"} <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-navy/70">{label}</label>
      <input {...rest} className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange" />
    </div>
  );
}
