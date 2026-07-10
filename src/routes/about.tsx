import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Compass, CheckCircle2, Globe2 } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InquiryForm } from "@/components/site/InquiryForm";
import aboutHero from "@/assets/about-hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About PCG Lubrication — Servo Lubricants Distributor" },
      { name: "description", content: "PCG Lubrication is an authorized distributor of Servo lubricants committed to reliable supply, technical support and long-term industrial partnerships." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
        eyebrow="About PCG Lubrication"
        title="A trusted partner for"
        highlight="industrial lubrication"
        description="PCG Lubrication is a leading industrial lubricant distributor dedicated to supplying genuine Servo lubricants across India."
      />

      <section className="py-24">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.img initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} src={aboutHero} alt="PCG Lubrication operations" loading="lazy" className="rounded-3xl shadow-premium aspect-[4/3] object-cover w-full" />
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Company overview</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-2">Reliable lubrication solutions for modern industry.</h2>
            <p className="mt-4 text-muted-foreground leading-7">
              PCG Lubrication is a leading industrial lubricant distributor dedicated to supplying genuine Servo lubricants across India. Our mission is to provide reliable lubrication solutions that improve machine performance and reduce operating costs.
            </p>
            <p className="mt-4 text-muted-foreground leading-7">
              We combine technical expertise with a strong supply network to serve industries of every scale, from manufacturing plants to large fleet operations.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { v: "Pan India", l: "Distribution" },
                { v: "Technical", l: "Consultation" },
                { v: "Bulk", l: "Supply" },
                { v: "Long-term", l: "Partnerships" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-border bg-card p-4">
                  <div className="font-display text-2xl font-bold text-gradient-orange">{s.v}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our purpose" title="Vision and" highlight="mission" />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {[
              { icon: Compass, label: "Our Vision", text: "To become India’s most trusted lubrication solutions provider." },
              { icon: Target, label: "Our Mission", text: "To deliver genuine products, provide technical consultation, ensure timely supply and build long-term customer relationships." },
            ].map((v) => (
              <div key={v.label} className="rounded-2xl bg-navy-gradient text-white p-8 shadow-premium relative overflow-hidden">
                <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-orange/20 blur-3xl" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient mb-4">
                    <v.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">{v.label}</h3>
                  <p className="mt-3 text-white/75">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Core values" title="What guides" highlight="our work" />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Integrity",
              "Reliability",
              "Customer First",
              "Technical Excellence",
              "Innovation",
              "Sustainability",
            ].map((value) => (
              <div key={value} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <CheckCircle2 className="h-6 w-6 text-orange" />
                <h3 className="mt-4 font-display font-semibold text-navy">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-navy-gradient text-white">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Why choose PCG</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Practical support for every lubrication requirement.</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { t: "Genuine Servo offerings", d: "A dependable source for trusted products across multiple industrial applications." },
              { t: "Technical guidance", d: "Support for product selection, maintenance planning and application fit." },
              { t: "Reliable supply", d: "Production support and distribution planning built around customer needs." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl glass p-6">
                <CheckCircle2 className="h-6 w-6 text-orange mb-3" />
                <h4 className="font-display font-bold text-lg">{c.t}</h4>
                <p className="mt-2 text-sm text-white/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Globe2 className="h-10 w-10 text-orange" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">Let us help you choose the right lubricant.</h2>
            <p className="text-muted-foreground">Tell us about your application and we will connect you with the right technical support and product guidance.</p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
