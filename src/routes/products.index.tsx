import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { ProductCard } from "@/components/site/ProductCard";
import { products, categories, subcategories } from "@/data/products";
import type { ProductCategory, ProductSubcategory } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — PCG Lubrication" },
      { name: "description", content: "Browse a focused range of automotive, industrial and specialty lubricants supplied by PCG Lubrication." },
    ],
  }),
  component: ProductListPage,
});

const categoryProducts = [
  {
    title: "Automotive",
    count: 8,
    items: ["Engine Oils", "EV Lubricants", "Green Lubricants", "Gear Oils", "Coolants", "Transmission Fluids", "Brake Fluids", "Greases"],
  },
  {
    title: "Industrial",
    count: 8,
    items: ["Turbine Oils", "Machinery Oils", "Textile Oils", "Gear Oils", "Compressor Oils", "Refrigeration Oils", "Multi-Purpose Greases", "Specialised Greases"],
  },
  {
    title: "Marine",
    count: 8,
    items: ["Hydraulic Oils", "Gear Oils", "Stern Tube Oils", "Refrigeration Oils", "Turbine Oils", "Engine Oils", "Specialised Greases", "Multi-Purpose Greases"],
  },
];

function ProductListPage() {
  const [cat, setCat] = useState<ProductCategory | "all">("all");
  const [sub, setSub] = useState<ProductSubcategory | "all">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"name" | "series">("name");
  const [limit, setLimit] = useState(8);

  const filtered = useMemo(() => {
    let r = products.slice();
    if (cat !== "all") r = r.filter((p) => p.category === cat);
    if (sub !== "all") r = r.filter((p) => p.subcategory === sub);
    if (search) r = r.filter((p) => (p.name + p.series + p.tagline).toLowerCase().includes(search.toLowerCase()));
    r.sort((a, b) => (sort === "name" ? a.name.localeCompare(b.name) : a.series.localeCompare(b.series)));
    return r;
  }, [cat, sub, search, sort]);

  const visible = filtered.slice(0, limit);

  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Products" }]}
        eyebrow="Products"
        title="Servo lubricant"
        highlight="solutions"
        description="A practical product range for automotive, industrial and specialty applications across India."
      />

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-orange">Category Products</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">Sector-focused product portfolios</h2>
            </div>
            <div className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              Total Entries <span className="ml-2 font-semibold text-navy">24</span>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {categoryProducts.map((card) => (
              <div key={card.title} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display font-semibold text-navy">{card.title}</h3>
                  <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-semibold text-orange">{card.count} items</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {card.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categoryProducts.map((card) => (
              <div key={`${card.title}-summary`} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
                <span className="font-semibold text-navy">{card.title}</span> <span className="ml-2 text-orange">{card.count}</span>
              </div>
            ))}
            <div className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <span className="font-semibold text-navy">Total Entries</span> <span className="ml-2 text-orange">24</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h4 className="font-display font-bold text-navy text-sm uppercase tracking-wider mb-3">Sector</h4>
              <ul className="space-y-1">
                <FilterRow label="All products" active={cat === "all"} onClick={() => { setCat("all"); setSub("all"); }} count={products.length} />
                {categories.map((c) => (
                  <FilterRow key={c.id} label={c.label} active={cat === c.id} onClick={() => { setCat(c.id); setSub("all"); }} count={products.filter((p) => p.category === c.id).length} />
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h4 className="font-display font-bold text-navy text-sm uppercase tracking-wider mb-3">Sub-category</h4>
              <ul className="space-y-1">
                <FilterRow label="All" active={sub === "all"} onClick={() => setSub("all")} />
                {subcategories.filter((s) => cat === "all" || s.parent === cat).map((s) => (
                  <FilterRow key={s.id} label={s.label} active={sub === s.id} onClick={() => setSub(s.id)} />
                ))}
              </ul>
            </div>
          </aside>

          <div>
            <div className="rounded-2xl bg-card border border-border p-4 flex flex-col md:flex-row md:items-center gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, series, application..." className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-input text-sm focus:outline-none focus:ring-2 focus:ring-orange" />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Sort:</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as "name" | "series")} className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange">
                  <option value="name">Name (A-Z)</option>
                  <option value="series">Series</option>
                </select>
              </div>
            </div>

            <div className="mb-4 text-sm text-muted-foreground">
              Showing <span className="font-semibold text-navy">{visible.length}</span> of <span className="font-semibold text-navy">{filtered.length}</span> products
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {visible.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>

            {visible.length < filtered.length && (
              <div className="text-center mt-12">
                <button onClick={() => setLimit((l) => l + 8)} className="inline-flex items-center rounded-full bg-orange-gradient px-7 py-3 text-sm font-semibold text-white shadow-orange-glow hover:scale-[1.03] transition-transform">
                  Load more
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterRow({ label, active, onClick, count }: { label: string; active: boolean; onClick: () => void; count?: number }) {
  return (
    <li>
      <button onClick={onClick} className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? "bg-orange-gradient text-white shadow-orange-glow" : "text-navy/80 hover:bg-muted"}`}>
        <span>{label}</span>
        {count !== undefined && <span className={`text-xs ${active ? "text-white/80" : "text-muted-foreground"}`}>{count}</span>}
      </button>
    </li>
  );
}
