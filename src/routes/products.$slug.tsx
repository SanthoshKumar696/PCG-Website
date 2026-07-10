import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { FileDown, CheckCircle2, Leaf, ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { ProductCard } from "@/components/site/ProductCard";
import { MixingCalculator } from "@/components/site/MixingCalculator";
import { InquiryForm } from "@/components/site/InquiryForm";
import heroBottle from "@/assets/hero-bottle.jpg";
import { products } from "@/data/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — PCG Lubricants` },
          { name: "description", content: loaderData.product.tagline },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="pt-32 pb-20 text-center">
      <h1 className="font-display text-3xl font-bold text-navy">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-orange font-semibold">← Back to catalogue</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="pt-32 text-center text-muted-foreground">{error.message}</div>,
});

const tabs = ["Description", "Specifications", "Applications"] as const;

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: typeof products[number] };
  const [tab, setTab] = useState<(typeof tabs)[number]>("Description");
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const imageSrc = product.image ?? heroBottle;

  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: product.name }]}
        eyebrow={product.series}
        title={product.name}
        description={product.tagline}
      />

      <section className="py-20">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_420px] gap-12">
          <div>
            {/* Spec headline */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge>{product.series.toUpperCase()}</Badge>
              {product.standards.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
              {product.ecoFriendly && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-bold">
                  <Leaf className="h-3 w-3" /> Eco Certified
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <SpecPill label="Performance Standard" value={product.standards.join(" / ")} />
              <SpecPill label="Viscosity @ 100°C" value={product.viscosity} accent />
            </div>

            {/* Tabs */}
            <div className="mt-10 border-b border-border flex gap-1">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-3 text-sm font-semibold transition-colors relative ${
                    tab === t ? "text-orange" : "text-muted-foreground hover:text-navy"
                  }`}
                >
                  {t}
                  {tab === t && <motion.div layoutId="tab-ind" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-gradient" />}
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[180px]">
              {tab === "Description" && (
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {product.benefits.map((b) => (
                      <div key={b} className="flex items-start gap-2 rounded-xl bg-muted/50 p-3">
                        <CheckCircle2 className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                        <span className="text-sm text-navy">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {tab === "Specifications" && (
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map((s, i) => (
                      <tr key={s.label} className={i % 2 ? "bg-muted/40" : ""}>
                        <td className="py-3 px-4 font-semibold text-navy">{s.label}</td>
                        <td className="py-3 px-4 text-muted-foreground">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {tab === "Applications" && (
                <ul className="space-y-2">
                  {product.applications.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-sm">
                      <ArrowRight className="h-3 w-3 text-orange" /> {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Mixing calculator (only relevant for 2T) */}
            {product.mixRatio && (
              <div className="mt-10">
                <MixingCalculator ratio={product.mixRatio} />
              </div>
            )}
          </div>

          {/* Right column: visual + CTA */}
          <aside className="lg:sticky lg:top-24 self-start space-y-4">
            <div className="rounded-3xl bg-navy-gradient p-10 aspect-[3/4] relative overflow-hidden flex items-center justify-center shadow-premium">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_oklch(0.7_0.19_45_/_0.35),_transparent_60%)]" />
              <motion.img
                src={imageSrc}
                alt={product.name}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-[260px] h-full object-contain p-4"
              />
            </div>
            <Link to="/contact" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-orange-glow">
              Request Quote / Bulk <ArrowRight className="h-4 w-4" />
            </Link>
            <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-navy hover:bg-muted transition-colors">
              <FileDown className="h-4 w-4" /> Download Technical PDF
            </button>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 bg-muted/40">
          <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">Related <span className="text-gradient-orange">formulations</span></h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>
    </>
  );
}

function Badge({ children, variant }: { children: React.ReactNode; variant?: "outline" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${
        variant === "outline"
          ? "border border-orange/30 text-orange bg-orange/5"
          : "bg-orange-gradient text-white"
      }`}
    >
      {children}
    </span>
  );
}

function SpecPill({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border border-border p-4 ${accent ? "bg-navy text-white" : "bg-card"}`}>
      <div className={`text-[10px] uppercase tracking-wider ${accent ? "text-white/60" : "text-muted-foreground"}`}>{label}</div>
      <div className={`font-display font-bold mt-1 ${accent ? "text-orange" : "text-navy"}`}>{value}</div>
    </div>
  );
}
