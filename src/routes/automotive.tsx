import { createFileRoute, Link } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/PageBanner";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/products";
import type { ProductCategory } from "@/data/products";

type SectorMeta = {
  banner: { eyebrow: string; title: string; highlight: string; description: string };
  intro: string;
};

const meta: Record<ProductCategory, SectorMeta> = {
  automotive: {
    banner: {
      eyebrow: "Automotive",
      title: "Premium automotive",
      highlight: "engine oils",
      description: "Formulated under rigorous laboratory supervision to optimize combustion, suppress soot dispersion, and deliver long-lasting thermal resilience.",
    },
    intro: "Whether you ride a 125cc commuter or service a 4,000-unit logistics fleet, our automotive range is engineered for the friction conditions of modern combustion engines.",
  },
  industrial: {
    banner: {
      eyebrow: "Industrial",
      title: "Heavy-duty industrial",
      highlight: "lubrication",
      description: "Hydraulic, gear, compressor and turbine oils built for continuous-duty plants in steel, mining, manufacturing and energy.",
    },
    intro: "Engineered for the most demanding industrial environments — long drain intervals, high oxidation life, anti-wear protection.",
  },
  marine: {
    banner: {
      eyebrow: "Marine",
      title: "Marine engine",
      highlight: "lubricants",
      description: "Cylinder, trunk piston and biodegradable hydraulic fluids approved for international maritime fleets.",
    },
    intro: "Protect propulsion systems through salt-water exposure, high TBN demand and 8,000+ hour service intervals.",
  },
};

export const Route = createFileRoute("/automotive")({
  head: () => ({ meta: [{ title: "Automotive Lubricants — PCG" }, { name: "description", content: meta.automotive.banner.description }] }),
  component: () => <SectorPage category="automotive" />,
});

export function SectorPage({ category }: { category: ProductCategory }) {
  const m = meta[category];
  const list = products.filter((p) => p.category === category);
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: m.banner.eyebrow }]}
        eyebrow={m.banner.eyebrow}
        title={m.banner.title}
        highlight={m.banner.highlight}
        description={m.banner.description}
      />
      <section className="py-20">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-muted-foreground max-w-3xl">{m.intro}</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
          <div className="text-center mt-14">
            <Link to="/products" className="inline-flex items-center rounded-full bg-orange-gradient px-7 py-3 text-sm font-semibold text-white shadow-orange-glow">
              See more formulations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
