"use client";
import { useState } from "react";
import Image from "next/image";
import { SITE } from "@/data/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end pb-16 pt-40 min-h-[40vh] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=1400&h=500&fit=crop"
          alt="Greenbelt pond"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.3), rgba(10,20,5,0.75))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Get in Touch
          </p>
          <h1 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Contact Us
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            Questions, volunteer inquiries, group bookings, and more.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div>
          <p className="section-label mb-3">Reach Out</p>
          <h2 className="font-bold mb-6" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
            We&apos;d Love to Hear From You
          </h2>
          <p className="mb-8" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
            Whether you have a question about trails, want to volunteer, are planning a group visit,
            or just want to share a wildlife sighting — we&apos;re here.
          </p>

          <div className="space-y-5">
            {[
              { icon: "📍", label: "Address", value: SITE.address },
              { icon: "📞", label: "Phone", value: SITE.phone },
              { icon: "✉️", label: "Email", value: SITE.email },
              { icon: "🕐", label: "Nature Center Hours", value: "Tuesday – Sunday, 10:00 AM – 5:00 PM" },
              { icon: "🌿", label: "Park Hours", value: SITE.hours },
            ].map((item) => (
              <div key={item.label} className="flex gap-4">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                    {item.label}
                  </div>
                  <div className="text-sm" style={{ color: "var(--text)", fontFamily: "system-ui, sans-serif" }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
              Follow the Greenbelt
            </p>
            <div className="flex gap-3">
              {["Instagram", "Facebook", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs px-4 py-2 rounded border transition-colors no-underline"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--forest)",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-xl p-8" style={{ background: "white", border: "1px solid var(--border)" }}>
          {submitted ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="font-bold mb-2" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.5rem" }}>
                Message Received
              </h3>
              <p style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
                Thank you for reaching out. We typically respond within 2 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-bold mb-6" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.35rem" }}>
                Send a Message
              </h3>

              {[
                { name: "name", label: "Your Name", type: "text", required: true },
                { name: "email", label: "Email Address", type: "email", required: true },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    required={field.required}
                    className="w-full rounded-lg px-4 py-2.5 text-sm outline-none transition-all"
                    style={{
                      border: "1px solid var(--border)",
                      fontFamily: "system-ui, sans-serif",
                      color: "var(--text)",
                      background: "var(--cream)",
                    }}
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                  Subject
                </label>
                <select
                  className="w-full rounded-lg px-4 py-2.5 text-sm outline-none"
                  style={{ border: "1px solid var(--border)", fontFamily: "system-ui, sans-serif", color: "var(--text)", background: "var(--cream)" }}
                >
                  {["General Inquiry", "Volunteer Inquiry", "Group Visit", "Events", "Trail Report", "Press / Media", "Other"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full rounded-lg px-4 py-2.5 text-sm outline-none resize-none"
                  style={{ border: "1px solid var(--border)", fontFamily: "system-ui, sans-serif", color: "var(--text)", background: "var(--cream)" }}
                />
              </div>

              <button type="submit" className="btn-forest w-full text-center">
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
