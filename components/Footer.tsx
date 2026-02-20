import Link from "next/link";
import { SITE, NAV_LINKS } from "@/data/site";

export default function Footer() {
  return (
    <footer style={{ background: "var(--forest)", color: "rgba(255,255,255,0.85)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-2xl">🌿</div>
            <div>
              <div className="font-bold text-white" style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem" }}>
                Staten Island Greenbelt
              </div>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                Natural Areas Conservancy
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "system-ui, sans-serif" }}>
            {SITE.description}
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "system-ui, sans-serif" }}>
            {SITE.address}
            <br />{SITE.phone}
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "system-ui, sans-serif" }}>
            Explore
          </h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm no-underline transition-colors"
                  style={{ color: "rgba(255,255,255,0.7)", fontFamily: "system-ui, sans-serif" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "system-ui, sans-serif" }}>
            Park Hours
          </h4>
          <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            {SITE.hours}
          </p>
          <p className="text-xs mb-6" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "system-ui, sans-serif" }}>
            Nature Center: Tue–Sun, 10AM–5PM
          </p>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-3" style={{ fontFamily: "system-ui, sans-serif" }}>
            Follow Us
          </h4>
          <div className="flex gap-3">
            {["Instagram", "Facebook", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs px-3 py-1 rounded no-underline transition-colors"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="border-t py-6 text-center text-xs"
        style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)", fontFamily: "system-ui, sans-serif" }}
      >
        © {new Date().getFullYear()} Staten Island Greenbelt Natural Areas Conservancy. All rights reserved. · Design & Development by <a href="https://mccuestudio.com" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", color: "inherit" }}>McCue Studios</a>
      </div>
    </footer>
  );
}
