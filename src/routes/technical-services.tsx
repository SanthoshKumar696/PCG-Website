import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BarChart3, BookOpen, ShieldCheck, Wrench, Sparkles } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/technical-services")({
  head: () => ({
    meta: [
      { title: "Technical Services — PCG Lubrication" },
      {
        name: "description",
        content: "Technical lubrication services including audits, oil analysis, reliability programs and application support for industrial customers.",
      },
    ],
  }),
  component: TechnicalServicesPage,
});

const services = [
  {
    icon: Wrench,
    title: "Lubrication audits",
    description: "We review existing lubrication practices, identify application gaps and recommend improvements that support equipment uptime.",
  },
  {
    icon: BarChart3,
    title: "Oil analysis support",
    description: "Condition-based insights help customers track lubricant health and make better maintenance decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability programs",
    description: "We support long-term equipment care plans with application matching, product planning and maintenance alignment.",
  },
  {
    icon: BookOpen,
    title: "Training and guidance",
    description: "Practical sessions and product guidance help teams operate more efficiently and reduce avoidable lubricant failures.",
  },
];

function TechnicalServicesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Technical Services" }]}
        eyebrow="Technical services"
        title="Practical support for"
        highlight="equipment reliability"
        description="From audits to product guidance, our team supports customers at every stage of lubrication planning and maintenance."
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we offer"
            title="Focused services for"
            highlight="industrial performance"
            description="Our technical approach helps customers make the most of their lubrication program with expert input and dependable supply support."
          />
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-border bg-card p-8 shadow-card">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-navy">{service.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-7">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Why it matters</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3">
              Better lubrication support means fewer breakdowns and stronger operational confidence.
            </h2>
            <p className="mt-4 text-muted-foreground leading-7">
              We help teams keep equipment running smoothly by aligning product selection, storage practices and maintenance planning with real operating conditions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Application-specific recommendations",
                "Improved maintenance planning",
                "Longer equipment life",
              ].map((item) => (
                <span key={item} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-navy">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-navy-gradient p-8 text-white shadow-premium">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold">Let us support your next maintenance plan.</h3>
            <p className="mt-3 text-white/75 leading-7">
              Share your operational needs and our team will help recommend the right lubrication approach for your site.
            </p>
            <a href="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-orange hover:text-orange/80">
              Discuss your requirements <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">Tell us about your equipment and operating conditions.</h2>
            <p className="text-muted-foreground leading-7">
              We can help you review lubricant requirements, build a supply plan and connect you with the right product recommendations.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
