import Image from "next/image";
import { trails } from "@/data/trails";

export const metadata = {
  title: "Trails — Staten Island Greenbelt",
  description: "Explore 35+ miles of trails through forest, wetlands, and meadows in the Staten Island Greenbelt.",
};

const DIFFICULTY_COLORS = {
  Easy: { bg: "#e8f4e8", text: "#166534" },
  Moderate: { bg: "#fef3c7", text: "#92400e" },
  Challenging: { bg: "#fee2e2", text: "#991b1b" },
};

export default function TrailsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end pb-16 pt-40 min-h-[50vh] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1400&h=700&fit=crop"
          alt="Forest trail path with sunlight"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.2), rgba(10,20,5,0.75))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Explore
          </p>
          <h1 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Trails &amp; Hiking
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            35+ miles of marked trails through forest, wetlands, and ridgelines. Something for every ability.
          </p>
        </div>
      </section>

      {/* Quick tips bar */}
      <div style={{ background: "var(--forest)", color: "white" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap gap-6 justify-between text-sm" style={{ fontFamily: "system-ui, sans-serif" }}>
          {[
            { icon: "🥾", text: "Wear sturdy, closed-toe footwear" },
            { icon: "💧", text: "Bring water — no fountains on trails" },
            { icon: "🐕", text: "Dogs welcome, leashed at all times" },
            { icon: "📵", text: "Cell service limited in the interior" },
          ].map((tip) => (
            <div key={tip.text} className="flex items-center gap-2" style={{ color: "rgba(255,255,255,0.85)" }}>
              <span>{tip.icon}</span>
              <span className="text-sm">{tip.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trail Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {trails.map((trail) => {
            const diff = DIFFICULTY_COLORS[trail.difficulty];
            return (
              <div key={trail.name} className="card">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-bold mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.4rem" }}>
                        {trail.name}
                      </h2>
                      <div className="flex items-center gap-3 text-sm" style={{ fontFamily: "system-ui, sans-serif", color: "var(--muted)" }}>
                        <span className="font-semibold">{trail.length}</span>
                        <span>·</span>
                        <span>{trail.duration}</span>
                      </div>
                    </div>
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: diff.bg, color: diff.text, fontFamily: "system-ui, sans-serif" }}
                    >
                      {trail.difficulty}
                    </span>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
                    {trail.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                      Highlights
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {trail.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-xs px-2.5 py-1 rounded-full"
                          style={{ background: "var(--sage-light)", color: "var(--forest)", fontFamily: "system-ui, sans-serif" }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Trailhead */}
                  <div
                    className="flex items-start gap-2 text-sm pt-4"
                    style={{ borderTop: "1px solid var(--border)", color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}
                  >
                    <span>📍</span>
                    <span>{trail.trailhead}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trail Rules */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="font-bold mb-8 text-center" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
            Trail Rules &amp; Guidelines
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: "🔇", rule: "Leave No Trace", desc: "Pack out all trash. Leave rocks, plants, and wildlife undisturbed." },
              { icon: "🚫", rule: "No Motorized Vehicles", desc: "Trails are for foot travel and mountain bikes only where marked." },
              { icon: "🔥", rule: "No Fires or Camping", desc: "Open fires and overnight camping are strictly prohibited." },
              { icon: "🎵", rule: "Keep Noise Down", desc: "Respect wildlife and other visitors. Keep music and noise minimal." },
              { icon: "🌿", rule: "Stay on Marked Trails", desc: "Protect sensitive habitats by staying on established paths." },
              { icon: "🌅", rule: "Dawn to Dusk Only", desc: "All trails close at sunset. Plan your hike accordingly." },
            ].map((item) => (
              <div key={item.rule} className="flex gap-4">
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-bold mb-1" style={{ fontFamily: "system-ui, sans-serif", color: "var(--text)" }}>
                    {item.rule}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
