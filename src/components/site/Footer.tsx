import { Link } from "@tanstack/react-router";
import { Droplet, Linkedin, Twitter, Facebook, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-gradient text-white">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-orange-gradient">
                <Droplet className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display text-xl font-bold">PCG</div>
                <div className="text-[10px] tracking-[0.2em] text-white/60">LUBRICATION</div>
              </div>
            </div>
            <p className="text-sm text-white/70 max-w-sm">
              Authorized distributor of Servo lubricants for automotive, industrial, mining, construction, agriculture, marine and power generation sectors across India.
            </p>
            <div className="flex gap-3 pt-2">
              {[Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-lg glass hover:bg-orange transition-colors" aria-label="social">
                  <Icon className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Quick Links" items={[
            { label: "About Us", to: "/about" },
            { label: "Industries", to: "/industries" },
            { label: "Technical Services", to: "/technical-services" },
            { label: "Why Servo", to: "/why-servo" },
            { label: "Blog", to: "/blog" },
            { label: "Contact", to: "/contact" },
          ]} />

          <FooterCol title="Categories" items={[
            { label: "Automotive", to: "/automotive" },
            { label: "Industrial", to: "/industrial" },
            { label: "Marine", to: "/marine" },
            { label: "Products", to: "/products" },
          ]} />

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">Headquarters</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-orange" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-orange" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-orange" />
                <span>sales@pcglubrication.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <span>© {new Date().getFullYear()} PCG Lubrication. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div className="lg:col-span-2 space-y-3">
      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">{title}</h4>
      <ul className="space-y-2 text-sm text-white/70">
        {items.map((i) => (
          <li key={i.label}>
            <Link to={i.to} className="hover:text-orange transition-colors">{i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
