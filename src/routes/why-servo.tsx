import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Leaf, ShieldCheck, TrendingUp } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/why-servo")({
  head: () => ({
    meta: [
      { title: "Why Servo Lubricants — PCG Lubrication" },
      {
        name: "description",
        content: "Discover why Servo lubricants are trusted for performance, reliability and broad application coverage across industrial and automotive operations.",
      },
    ],
  }),
  component: WhyServoPage,
});

const benefits = [
  {
    title: "Wide product coverage",
    description: "Servo offers a broad range of engine oils, industrial oils, gearbox lubricants and specialty fluids for varied applications.",
  },
  {
    title: "Consistent quality",
    description: "Formulated to meet demanding operating conditions and support dependable equipment performance.",
  },
  {
    title: "Application support",
    description: "We help match the right product to the right machine, environment and maintenance objective.",
  },
  {
    title: "Operational efficiency",
    description: "Better lubrication selection can help reduce friction, wear and unplanned maintenance intervals.",
  },
];

function WhyServoPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Why Servo" }]}
        eyebrow="Why Servo lubricants"
        title="Trusted for reliable"
        highlight="industrial performance"
        description="Servo lubricants are chosen by customers who need dependable products, strong application support and long-term operational confidence."
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why customers choose Servo"
            title="Built around"
            highlight="performance and reliability"
            description="Servo products are designed to support a wide range of automotive and industrial needs with dependable results."
          />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-3xl border border-border bg-card p-8 shadow-card">
                <CheckCircle2 className="h-6 w-6 text-orange" />
                <h3 className="mt-4 font-display text-2xl font-bold text-navy">{benefit.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-7">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="rounded-3xl bg-navy-gradient p-8 text-white shadow-premium">
            <div className="flex items-center gap-3 text-orange">
              <TrendingUp className="h-6 w-6" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">Performance advantage</span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold">A practical lubricant choice for demanding applications.</h2>
            <p className="mt-4 text-white/75 leading-7">
              Servo lubricants help support efficient operation across engines, gearboxes, hydraulics and industrial systems where reliability matters most.
            </p>
          </div>
          <div className="space-y-5 rounded-3xl border border-border bg-card p-8 shadow-card">
            {[
              { icon: ShieldCheck, title: "Trusted range", text: "A dependable product lineup for known industry requirements." },
              { icon: Leaf, title: "Sustainable operations", text: "Support for more efficient maintenance practices and equipment care." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-border bg-background p-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-orange-gradient">
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">Need help selecting the right Servo product?</h2>
            <p className="text-muted-foreground leading-7">
              Our team can guide you based on equipment type, service conditions and the performance expectations of your operation.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
