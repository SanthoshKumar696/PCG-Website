import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Leaf, Zap, Globe2, Factory, Ship, Car, CheckCircle2, PackageCheck, BadgeCheck, Handshake, Truck, Wrench } from "lucide-react";
import heroBottle from "@/assets/hero-bottle.jpg";
import automotive from "@/assets/sector-automotive.jpg";
import industrial from "@/assets/sector-industrial.jpg";
import marine from "@/assets/sector-marine.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { InquiryForm } from "@/components/site/InquiryForm";
import { ProductCard } from "@/components/site/ProductCard";
import { products, partners } from "@/data/products";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PCG Lubrication — Authorized Distributor of Servo Lubricants" },
      { name: "description", content: "PCG Lubrication supplies genuine Servo lubricants for automotive, industrial, mining, construction, agriculture, marine and power generation sectors across India." },
      { name: "keywords", content: "Servo lubricants distributor India, industrial lubricants supplier, hydraulic oil supplier, gear oil supplier" },
    ],
  }),
  component: HomePage,
});

const sectors = [
  { icon: Car, title: "Automotive", desc: "Engine oils, transmission fluids and brake fluids for passenger vehicles, fleets and two-wheelers.", img: automotive, to: "/automotive" as const },
  { icon: Factory, title: "Industrial", desc: "Hydraulic, gear, compressor and turbine lubricants for continuous-duty industrial operations.", img: industrial, to: "/industrial" as const },
  { icon: Ship, title: "Marine", desc: "Robust lubrication solutions for marine engines, decks and onboard equipment in demanding conditions.", img: marine, to: "/marine" as const },
];

const whyChoose = [
  { icon: BadgeCheck, title: "Genuine Servo products", text: "We work with genuine Servo lubricants for dependable performance and consistent quality." },
  { icon: Wrench, title: "Industrial lubrication experts", text: "Our technical team recommends the right lubricant for every application and operating condition." },
  { icon: PackageCheck, title: "Bulk supply capability", text: "From single orders to annual contracts, we support large-scale and recurring requirements." },
  { icon: Globe2, title: "Pan India distribution", text: "Reliable supply coverage across India with prompt dispatch and support." },
  { icon: Handshake, title: "Technical support", text: "We help customers select, validate and maintain the most suitable lubrication solutions." },
  { icon: ShieldCheck, title: "Competitive pricing", text: "Value-driven procurement support for operational efficiency and maintenance planning." },
  { icon: Truck, title: "Fast delivery", text: "Quick turnaround for urgent maintenance and production needs." },
  { icon: Factory, title: "Corporate supply solutions", text: "Dedicated support for OEMs, plant maintenance teams and large organizations." },
];

const industriesServe = ["Manufacturing", "Cement", "Steel", "Mining", "Automotive", "Construction", "Agriculture", "Power Plants", "Marine", "Logistics", "Textile", "Food Processing"];
const productCategories = ["Engine Oils", "Hydraulic Oils", "Gear Oils", "Compressor Oils", "Turbine Oils", "Greases", "Transformer Oils", "Metal Working Fluids", "Coolants", "Industrial Specialty Oils"];
const services = [
  { title: "Bulk lubricant supply", text: "Reliable stocking and regular replenishment for plants and workshops." },
  { title: "OEM recommended lubricants", text: "Application-specific recommendations aligned to equipment requirements." },
  { title: "Annual supply contracts", text: "Scheduled procurement plans for long-term industrial operations." },
  { title: "Industrial maintenance support", text: "Technical guidance to improve uptime and reduce maintenance surprises." },
  { title: "Inventory management", text: "Support for forecasting, planning and smoother procurement cycles." },
  { title: "Doorstep delivery", text: "Efficient distribution for plants, depots and service centres." },
  { title: "Technical assistance", text: "Product selection help from experienced lubrication professionals." },
  { title: "Product training", text: "Practical sessions on handling, storage and application best practices." },
];

const faqItems = [
  { question: "Do you supply genuine Servo lubricants?", answer: "Yes. We supply genuine Servo lubricant products and support customers with trusted product recommendations." },
  { question: "Can you recommend lubricants for our machinery?", answer: "Yes. Our technical team can help recommend suitable lubricants based on your equipment and application requirements." },
  { question: "Do you supply in bulk?", answer: "Yes. We support bulk orders, recurring supply and annual contract requirements." },
  { question: "Do you serve industries across India?", answer: "Yes. We serve customers across India through our distribution network and supply support." },
  { question: "Can businesses sign annual supply contracts?", answer: "Yes. We offer annual supply arrangements for ongoing industrial requirements." },
];

const galleryItems = [
  { title: "Factory", image: "/gear-oils/Servo Syngear HP 75W-90.jfif" },
  { title: "Mining", image: "/gear-oils/servo-gear-axle-85w-140.jfif" },
  { title: "Construction", image: "/gear-oils/Servo Syngear HP 75W-90.jfif" },
  { title: "Agriculture", image: "/automotive-engine-oils/servo-pride-supreme-15w-40.jfif" },
  { title: "Marine", image: "/automotive-engine-oils/Servo_Boat_Engine_Oil_15W-40.jfif" },
  { title: "Trucks", image: "/transmission-fluids/servo-transfluid-a-transmission-oil.jpeg" },
  { title: "Manufacturing", image: "/Greases/Servo Grease Molex.jfif" },
  { title: "Power Plant", image: "/automotive-engine-oils/servo-xee-sl-20w-50.jfif" },
];

function HomePage() {
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="relative overflow-hidden min-h-[85vh] text-white">
        <video autoPlay muted loop playsInline poster={heroBottle} className="absolute inset-0 h-full w-full object-cover">
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-[#081B36]/75" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 -right-20 h-[28rem] w-[28rem] rounded-full bg-orange/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-[24rem] w-[24rem] rounded-full bg-navy-soft/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                <span className="font-semibold tracking-wider uppercase text-orange">Authorized Distributor of Servo Lubricants</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-5xl md:text-7xl font-bold leading-[1.05]">
                Powering industries with <span className="text-gradient-orange">trusted lubrication</span> solutions.
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-white/75 max-w-xl">
                Delivering premium Servo lubricants for automotive, industrial, mining, construction, agriculture, marine and power generation sectors across India.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-orange-gradient px-7 py-3.5 font-semibold shadow-orange-glow hover:scale-[1.03] transition-transform">
                  Request Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-semibold hover:bg-white/10 transition-colors">
                  Contact Sales
                </Link>
              </motion.div>
              <div className="flex flex-wrap gap-6 pt-4 text-sm">
                {[
                  { icon: ShieldCheck, label: "Genuine Servo Products" },
                  { icon: Leaf, label: "Technical Guidance" },
                  { icon: Globe2, label: "Pan India Supply" },
                ].map((i) => (
                  <div key={i.label} className="flex items-center gap-2 text-white/70">
                    <i.icon className="h-4 w-4 text-orange" />
                    <span>{i.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="relative">
                <div className="absolute inset-0 bg-orange/30 blur-3xl rounded-full" />
                <motion.img animate={{ y: [0, -16, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} src={heroBottle} alt="Servo premium lubricant" width={1280} height={1280} className="relative w-full max-w-md mx-auto rounded-3xl shadow-premium" />
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="absolute -left-4 lg:-left-10 bottom-10 rounded-2xl glass p-4 max-w-[14rem]">
                  <div className="text-[10px] font-semibold tracking-wider uppercase text-orange">Servo Range</div>
                  <div className="font-display text-lg font-bold mt-1">Engine, Gear & Industrial Oils</div>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-300 px-2 py-0.5 text-[10px] font-bold">
                    <Leaf className="h-3 w-3" /> APPLICATION-READY
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute -right-2 lg:-right-6 top-6 rounded-2xl glass p-4">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-orange" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-white/60">Support</div>
                      <div className="font-bold text-sm">Product Selection & Delivery</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">About PCG Lubrication</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3">Committed to supplying genuine Servo lubricants with technical confidence.</h2>
            <p className="mt-5 text-muted-foreground leading-7">
              PCG Lubrication is committed to providing world-class lubrication solutions through genuine Servo lubricants. We help industries maximize equipment life, reduce downtime, improve efficiency and lower maintenance costs.
            </p>
            <p className="mt-4 text-muted-foreground leading-7">
              Our experienced technical team works closely with customers to recommend the right lubricant for every application, whether it is a plant, fleet, workshop or marine operation.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
            <div className="grid sm:grid-cols-2 gap-4">
              {whyChoose.slice(0, 4).map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-background p-4">
                  <item.icon className="h-5 w-5 text-orange" />
                  <h3 className="mt-3 font-display font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why choose PCG" title="Trusted for" highlight="industrial lubrication" description="A focused approach to genuine products, fast supply and practical technical support." />
          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {whyChoose.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <item.icon className="h-6 w-6 text-orange" />
                <h3 className="mt-4 font-display font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Industries we serve" title="Serving critical" highlight="operations" description="We support businesses across diverse sectors with dependable lubrication solutions and supply planning." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {industriesServe.map((industry) => (
              <div key={industry} className="rounded-2xl border border-border bg-card px-4 py-5 text-sm font-semibold text-navy shadow-sm">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Product categories" title="A broad portfolio for" highlight="modern equipment" description="From engine oils to specialty industrial fluids, we help customers source the right product range for their applications." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {productCategories.map((category) => (
              <div key={category} className="rounded-2xl border border-border bg-background px-4 py-5 text-sm font-medium text-navy shadow-sm">
                {category}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Technical services" title="Supporting equipment" highlight="reliability" description="Our services go beyond product supply to include planning, consultation and maintenance support." />
          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.title} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <CheckCircle2 className="h-6 w-6 text-orange" />
                <h3 className="mt-4 font-display font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Servo lubricants" title="Developed for" highlight="diverse operating conditions" description="Servo lubricants are designed to meet the requirements of modern automotive and industrial equipment across a wide range of applications." />
          <div className="mt-14 grid lg:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-card">
              <h3 className="font-display text-2xl font-bold text-navy">Benefits include</h3>
              <ul className="mt-6 space-y-3">
                {[
                  "Wide product portfolio",
                  "Consistent quality",
                  "Products meeting major industry specifications",
                  "Nationwide availability",
                  "Solutions for automotive and industrial applications",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-border bg-navy-gradient p-8 text-white shadow-premium">
              <h3 className="font-display text-2xl font-bold">A practical approach to lubrication</h3>
              <p className="mt-4 text-white/75 leading-7">
                Our focus is on helping customers keep equipment running efficiently through reliable products, measured supply support and technical guidance grounded in real operating conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Industries served gallery" title="Applications across" highlight="heavy-duty environments" description="A quick view of the sectors and equipment we support through our lubrication solutions." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                <img src={item.image} alt={item.title} className="h-40 w-full object-cover" loading="lazy" />
                <div className="p-4 font-display font-semibold text-navy">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our services" title="The support behind" highlight="every order" description="From bulk supply to annual planning, we make procurement and technical support easier for our customers." />
          <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={`service-${service.title}`} className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <h3 className="font-display font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-10">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">FAQ</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mt-3">Common questions about our supply and support.</h2>
            <p className="mt-4 text-muted-foreground leading-7">We help customers source genuine lubricants, plan supply and receive technical guidance for everyday operations.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item) => (
              <AccordionItem key={item.question} value={item.question} className="rounded-2xl border border-border bg-white px-4 mb-3 shadow-sm">
                <AccordionTrigger className="text-left text-navy font-semibold">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="mx-auto max-w-full px-6">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.3em] text-orange text-sm font-semibold">Trusted partners</span>
            <h2 className="mt-4 text-4xl font-bold text-navy">Our OEM & Industrial Partners</h2>
            <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">Trusted by leading automotive, industrial and marine manufacturers worldwide.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-10 gap-y-14 items-center">
            {partners.map((partner) => (
              <div key={partner.name} className="flex h-28 items-center justify-center rounded-3xl bg-white border border-border p-4 transition duration-300 hover:shadow-premium hover:-translate-y-1">
                <img src={partner.logo} alt={partner.name} className="max-h-20 w-full object-contain transition duration-300 ease-in-out hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase text-orange">Let's talk</div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-navy mt-3">Need the right lubricant for your machinery?</h2>
            <p className="mt-4 text-muted-foreground max-w-md">Get expert recommendations today from our team of lubrication specialists.</p>
            <div className="mt-8 space-y-4">
              {[
                { t: "Average response time", v: "< 2 hours" },
                { t: "Bulk supply", v: "Available" },
                { t: "Technical support", v: "24/7" },
              ].map((s) => (
                <div key={s.t} className="flex justify-between items-center rounded-xl border border-border bg-card p-4">
                  <span className="text-sm text-muted-foreground">{s.t}</span>
                  <span className="font-display font-bold text-navy">{s.v}</span>
                </div>
              ))}
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
