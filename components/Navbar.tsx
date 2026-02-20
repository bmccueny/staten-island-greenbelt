"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "white" : "transparent",
        boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.08)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
            style={{ background: "var(--forest)" }}
          >
            🌿
          </div>
          <div>
            <div
              className="font-bold leading-tight text-sm"
              style={{ fontFamily: "Georgia, serif", color: scrolled ? "var(--forest)" : "white" }}
            >
              {SITE.name}
            </div>
            <div
              className="text-xs leading-none"
              style={{
                fontFamily: "system-ui, sans-serif",
                color: scrolled ? "var(--stone)" : "rgba(255,255,255,0.8)",
              }}
            >
              Staten Island, NY
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-widest transition-colors no-underline"
              style={{
                fontFamily: "system-ui, sans-serif",
                color: scrolled ? "var(--text)" : "rgba(255,255,255,0.9)",
                letterSpacing: "0.08em",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/visit" className="btn-forest" style={{ padding: "0.5rem 1.25rem", fontSize: "0.8rem" }}>
            Plan Your Visit
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: scrolled ? "var(--text)" : "white" }}
        >
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t" style={{ borderColor: "var(--border)" }}>
          <nav className="flex flex-col px-4 py-4 gap-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium uppercase tracking-widest no-underline py-1"
                style={{ fontFamily: "system-ui, sans-serif", color: "var(--text)" }}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/visit" className="btn-forest text-center mt-2" onClick={() => setOpen(false)}>
              Plan Your Visit
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
