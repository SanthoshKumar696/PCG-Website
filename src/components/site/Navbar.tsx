import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Droplet, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/industries", label: "Industries" },
  { to: "/technical-services", label: "Technical Services" },
  { to: "/why-servo", label: "Why Servo" },
  { to: "/blog", label: "Blog" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/partners", label: "Partners" },
  { to: "/contact", label: "Contact" },
] as const;

const productsMenuItems = [
  { to: "/automotive", label: "Automotive" },
  { to: "/industrial", label: "Industrial" },
  { to: "/marine", label: "Marine" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b backdrop-blur-xl ${
        scrolled
          ? "bg-white/80 text-navy shadow-[0_8px_30px_rgba(8,27,54,0.12)] border-white/70"
          : "bg-slate-950/20 text-white border-white/10"
      }`}
    >
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src="/pcglogo.png" alt="PCG" className="h-30 w-38" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-orange" }}
                activeOptions={{ exact: l.to === "/" }}
                className={`px-3 py-2 text-sm font-medium transition-colors ${scrolled ? "text-navy/80 hover:text-orange" : "text-white/90 hover:text-orange"}`}
              >
                {l.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                to="/products"
                activeProps={{ className: "text-orange" }}
                className={`px-3 py-2 text-sm font-medium transition-colors ${scrolled ? "text-navy/80 hover:text-orange" : "text-white/90 hover:text-orange"}`}
              >
                Products
              </Link>
              {productsOpen && (
                <div className="absolute right-0 z-50 mt-2 w-48 rounded-2xl border border-border bg-card shadow-card backdrop-blur-xl">
                  {productsMenuItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setProductsOpen(false)}
                      className="block px-4 py-3 text-sm text-navy hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center rounded-full bg-orange-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-orange-glow hover:scale-[1.02] transition-transform"
            >
              Get a Quote
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden grid h-10 w-10 place-items-center rounded-lg border transition-colors ${scrolled ? "border-border bg-background text-navy" : "border-white/20 bg-white/10 text-white backdrop-blur-sm"}`}
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden pb-4"
          >
            <div className="grid grid-cols-2 gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${scrolled ? "text-navy hover:bg-muted" : "text-white hover:bg-white/10"}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <Link
                  to="/products"
                  onClick={() => {
                    setOpen(false);
                    setProductsOpen(false);
                  }}
                  className="flex-1 rounded-lg px-3 py-2.5 text-sm font-medium text-navy hover:bg-muted"
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => setProductsOpen((value) => !value)}
                  aria-expanded={productsOpen}
                  aria-controls="mobile-products-submenu"
                  className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-navy hover:bg-muted"
                >
                  <span className="sr-only">Toggle products submenu</span>
                  <span className="text-orange">{productsOpen ? "−" : "+"}</span>
                </button>
              </div>
              {productsOpen && (
                <div id="mobile-products-submenu" className="mt-2 space-y-1">
                  {productsMenuItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => {
                        setOpen(false);
                        setProductsOpen(false);
                      }}
                      className="block rounded-lg px-3 py-2 text-sm text-navy hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
