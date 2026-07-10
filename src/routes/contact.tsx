import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Headphones, Wrench } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact PCG Lubrication" },
      { name: "description", content: "Reach our sales and technical support team for Servo lubricant supply, product consultation and bulk requirements." },
    ],
  }),
  component: ContactPage,
});

const offices = [
  { city: "Mumbai Office", address: "Mumbai, Maharashtra", phone: "+91 98765 43210", mail: "sales@pcglubrication.in" },
  { city: "Delhi Office", address: "Delhi NCR", phone: "+91 98765 43211", mail: "support@pcglubrication.in" },
  { city: "Bengaluru Office", address: "Bengaluru, Karnataka", phone: "+91 98765 43212", mail: "operations@pcglubrication.in" },
];

function ContactPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Get in touch with"
        highlight="our team"
        description="From bulk inquiries to technical consultation, our sales and support team is ready to help."
      />

      <section className="py-16">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            { icon: Headphones, t: "Sales Team", d: "Bulk orders, procurement support and partnership queries.", c: "sales@pcglubrication.in", l: "+91 98765 43210" },
            { icon: Wrench, t: "Technical Support", d: "Product recommendations, application guidance and lubricant selection.", c: "support@pcglubrication.in", l: "+91 98765 43211" },
            { icon: Clock, t: "Working Hours", d: "Monday to Saturday, 9:00 AM to 6:00 PM.", c: "Mon-Sat", l: "9:00 AM - 6:00 PM" },
          ].map((s) => (
            <div key={s.t} className="rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-premium transition-shadow">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-gradient mb-4">
                <s.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-navy text-lg">{s.t}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.d}</p>
              <div className="mt-4 space-y-1 text-sm">
                <div className="flex items-center gap-2 text-navy"><Mail className="h-3.5 w-3.5 text-orange" /> {s.c}</div>
                <div className="flex items-center gap-2 text-navy"><Phone className="h-3.5 w-3.5 text-orange" /> {s.l}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy">Our offices</h2>
            <p className="text-muted-foreground mt-2">We support customers across major industrial and commercial locations in India.</p>
            <div className="mt-8 space-y-3">
              {offices.map((o) => (
                <div key={o.city} className="rounded-2xl bg-card border border-border p-5 flex items-start gap-4 hover:border-orange transition-colors">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-navy">{o.city}</div>
                    <div className="text-sm text-muted-foreground">{o.address}</div>
                    <div className="text-xs text-navy/80 mt-1">{o.phone} · {o.mail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden border border-border shadow-card aspect-square lg:aspect-auto min-h-[400px]">
            <iframe title="map" src="https://www.openstreetmap.org/export/embed.html?bbox=72.8%2C18.9%2C72.9%2C19.0&layer=mapnik" className="w-full h-full" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
