import Image from "next/image";
import { events } from "@/data/events";

export const metadata = {
  title: "Events — Staten Island Greenbelt",
  description: "Guided hikes, family programs, volunteer days, and conservation events at the Staten Island Greenbelt.",
};

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  "Guided Hike": { bg: "#2D5016", text: "white" },
  Education:     { bg: "#5A8A2E", text: "white" },
  Volunteer:     { bg: "#7A5C3A", text: "white" },
  Family:        { bg: "#8FAF6A", text: "#1C1C1A" },
  Conservation:  { bg: "#3D6B1F", text: "white" },
};

export default function EventsPage() {
  const categories = Array.from(new Set(events.map((e) => e.category)));

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end pb-16 pt-40 min-h-[45vh] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=1400&h=600&fit=crop"
          alt="Group in the forest"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.3), rgba(10,20,5,0.75))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            What&apos;s On
          </p>
          <h1 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Events &amp; Programs
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            Guided hikes, nature education, volunteer days, and family programs — there&apos;s always something happening in the Greenbelt.
          </p>
        </div>
      </section>

      {/* Category legend */}
      <div style={{ background: "var(--parchment)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap gap-3">
          {categories.map((cat) => {
            const c = CATEGORY_COLORS[cat];
            return (
              <span
                key={cat}
                className="text-xs font-bold px-3 py-1.5 rounded-full"
                style={{ background: c.bg, color: c.text, fontFamily: "system-ui, sans-serif" }}
              >
                {cat}
              </span>
            );
          })}
        </div>
      </div>

      {/* Events list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) => {
            const c = CATEGORY_COLORS[event.category];
            return (
              <div key={event.id} className="card flex flex-col">
                {/* Category bar */}
                <div
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  style={{ background: c.bg, color: c.text, fontFamily: "system-ui, sans-serif" }}
                >
                  {event.category}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Date + time */}
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className="text-xs font-semibold px-3 py-1 rounded"
                      style={{ background: "var(--parchment)", color: "var(--earth)", fontFamily: "system-ui, sans-serif", border: "1px solid var(--border)" }}
                    >
                      {event.date}
                    </div>
                    <div className="text-xs" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                      {event.time}
                    </div>
                  </div>

                  <h2 className="font-bold mb-2" style={{ fontFamily: "Georgia, serif", color: "var(--text)", fontSize: "1.25rem" }}>
                    {event.title}
                  </h2>

                  <div className="flex items-center gap-1.5 mb-3 text-sm" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                    <span>📍</span>
                    <span>{event.location}</span>
                  </div>

                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
                    {event.description}
                  </p>

                  {/* Footer */}
                  <div
                    className="flex items-center justify-between pt-4"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <div>
                      <span
                        className="font-bold text-sm"
                        style={{ color: event.fee === "Free" ? "var(--forest)" : "var(--earth)", fontFamily: "system-ui, sans-serif" }}
                      >
                        {event.fee}
                      </span>
                      {event.capacity && (
                        <span className="text-xs ml-2" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                          (Max {event.capacity})
                        </span>
                      )}
                    </div>
                    {event.registration ? (
                      <button
                        className="btn-forest"
                        style={{ padding: "0.5rem 1.25rem", fontSize: "0.8rem" }}
                      >
                        Register
                      </button>
                    ) : (
                      <span className="text-xs" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                        No registration required
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Host an event CTA */}
      <section style={{ background: "var(--forest)", color: "white" }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Group Programs
          </p>
          <h2 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "2rem" }}>
            Bring Your Group to the Greenbelt
          </h2>
          <p className="mb-8" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "system-ui, sans-serif" }}>
            We offer custom programs for school groups, corporate teams, and organizations. Guided hikes,
            environmental education sessions, and volunteer work days available year-round.
          </p>
          <a href="/contact" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.6)", color: "white" }}>
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
}
