import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function PageBanner({
  eyebrow,
  title,
  highlight,
  description,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  crumbs?: { label: string; to?: string }[];
}) {
  return (
    <section className="relative bg-hero-gradient text-white pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy-soft/40 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-full px-4 sm:px-6 lg:px-8">
        {crumbs && (
          <nav className="flex items-center gap-1.5 text-xs text-white/60 mb-4">
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {c.to ? <Link to={c.to} className="hover:text-orange">{c.label}</Link> : <span className="text-orange">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="inline-flex items-center rounded-full glass px-3 py-1 text-xs font-semibold tracking-wider uppercase text-orange mb-4">
            {eyebrow}
          </div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl font-bold max-w-4xl"
        >
          {title} {highlight && <span className="text-gradient-orange">{highlight}</span>}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 max-w-2xl text-lg text-white/75"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
