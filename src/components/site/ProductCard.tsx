import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Leaf } from "lucide-react";
import type { Product } from "@/data/products";
import heroBottle from "@/assets/hero-bottle.jpg";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const imageSrc = product.image ?? heroBottle;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.04 }}
      className="group rounded-2xl bg-card border border-border shadow-card overflow-hidden hover:shadow-premium transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-navy to-navy-deep flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_30%,_oklch(0.7_0.19_45_/_0.4),_transparent_60%)]" />
        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          className="relative w-full h-full max-w-[220px] p-5 object-contain transition-transform duration-500 group-hover:scale-110"
        />
        {product.ecoFriendly && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2 py-1 text-[10px] font-bold text-white">
            <Leaf className="h-3 w-3" /> ECO
          </span>
        )}
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase">
          <span className="text-orange">{product.series}</span>
          <span className="text-muted-foreground">{product.viscosity}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-navy leading-tight">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{product.tagline}</p>
        <div className="flex flex-wrap gap-1">
          {product.standards.slice(0, 2).map((s) => (
            <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-semibold text-navy">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-2">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white hover:bg-orange transition-colors"
          >
            View Details <ArrowRight className="h-3 w-3" />
          </Link>
          <button className="grid h-9 w-9 place-items-center rounded-lg border border-border hover:bg-muted" aria-label="Datasheet">
            <FileText className="h-4 w-4 text-navy" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
