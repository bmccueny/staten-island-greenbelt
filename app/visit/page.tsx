import Image from "next/image";
import { SITE } from "@/data/site";

export const metadata = {
  title: "Plan Your Visit — Staten Island Greenbelt",
  description: "Everything you need to know to visit the Staten Island Greenbelt — hours, directions, parking, and what to bring.",
};

const ENTRANCES = [
  {
    name: "High Rock Park",
    address: "200 Nevada Avenue, Staten Island, NY 10306",
    note: "Main entrance, Nature Center, restrooms, accessible parking",
    directions: "From the Staten Island Expressway (I-278), take Exit 13 (Richmond Ave). Head south on Richmond Ave, turn left on Rockland Ave, right on Nevada Ave.",
  },
  {
    name: "Greenbelt Nature Center",
    address: "700 Rockland Avenue, Staten Island, NY 10314",
    note: "Education programs, exhibits, trail maps available",
    directions: "Same exit as High Rock. Continue on Rockland Ave past Nevada Ave intersection.",
  },
  {
    name: "Egbertville Ravine",
    address: "Rockland Ave at Egbertville Ravine, Staten Island",
    note: "Trailhead for Buck's Hollow and challenging terrain",
    directions: "Rockland Ave heading south from Victory Blvd. Small shoulder parking.",
  },
  {
    name: "Willowbrook Park",
    address: "4 Richmond Avenue, Staten Island, NY 10314",
    note: "Northern Greenbelt access, paved path, restrooms",
    directions: "Exit 13 from I-278, head north on Richmond Ave. Park on right.",
  },
];

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end pb-16 pt-40 min-h-[50vh] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/338936/pexels-photo-338936.jpeg?auto=compress&cs=tinysrgb&w=1400&h=700&fit=crop"
          alt="Sunlit forest path"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.2), rgba(10,20,5,0.75))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Getting Here
          </p>
          <h1 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Plan Your Visit
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            Free to enter, open year-round. Here&apos;s everything you need to know before you go.
          </p>
        </div>
      </section>

      {/* Hours + Quick Info */}
      <section style={{ background: "var(--forest)", color: "white" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: "🕐",
              label: "Park Hours",
              value: "Dawn to Dusk",
              note: "Every day, year-round",
            },
            {
              icon: "🏛️",
              label: "Nature Center",
              value: "Tue – Sun",
              note: "10:00 AM – 5:00 PM",
            },
            {
              icon: "🎫",
              label: "Admission",
              value: "Free",
              note: "Always and forever",
            },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.6)", fontFamily: "system-ui, sans-serif" }}>
                {item.label}
              </div>
              <div className="font-bold text-xl mb-0.5" style={{ fontFamily: "Georgia, serif" }}>{item.value}</div>
              <div className="text-sm" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "system-ui, sans-serif" }}>{item.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Entrances */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <p className="section-label mb-3">Entrances &amp; Parking</p>
        <h2 className="font-bold mb-10" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
          How to Get Here
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {ENTRANCES.map((e) => (
            <div key={e.name} className="card p-6">
              <h3 className="font-bold mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.2rem" }}>
                {e.name}
              </h3>
              <p className="text-sm mb-1" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>📍 {e.address}</p>
              <p
                className="text-xs px-3 py-1.5 rounded mb-3 inline-block"
                style={{ background: "var(--sage-light)", color: "var(--forest)", fontFamily: "system-ui, sans-serif" }}
              >
                {e.note}
              </p>
              <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.7" }}>
                {e.directions}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 rounded-xl" style={{ background: "var(--parchment)", border: "1px solid var(--border)" }}>
          <h3 className="font-bold mb-3" style={{ fontFamily: "Georgia, serif", color: "var(--forest)" }}>By Public Transit</h3>
          <p className="text-sm mb-2" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
            <strong>From St. George Ferry Terminal:</strong> Take the S74 bus south along Richmond Ave to Nevada Ave. Walk east on Nevada Ave to High Rock Park (approx. 10 min).
          </p>
          <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
            <strong>Staten Island Railway:</strong> Take the SIR to New Dorp station. Walk or take S78 bus west to the park.
          </p>
        </div>
      </section>

      {/* What to Bring */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="section-label mb-3">Be Prepared</p>
          <h2 className="font-bold mb-10" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
            What to Bring
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { icon: "💧", item: "Water", note: "No drinking fountains on trails. Bring at least 16 oz per hour of hiking." },
              { icon: "🥾", item: "Sturdy Footwear", note: "Closed-toe shoes or hiking boots. Trails can be muddy and uneven." },
              { icon: "🧴", item: "Bug Spray & Sunscreen", note: "Ticks are present year-round. Check yourself after every visit." },
              { icon: "🗺️", item: "Trail Map", note: "Pick one up at the Nature Center or download from our website before you go." },
              { icon: "📱", item: "Charged Phone", note: "Cell service is limited inside the park. Download offline maps if needed." },
              { icon: "🎒", item: "Snacks", note: "No food vendors in the park. Pack what you need and pack out what you don't eat." },
            ].map((item) => (
              <div key={item.item} className="flex gap-4">
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="font-bold mb-1" style={{ fontFamily: "system-ui, sans-serif", color: "var(--text)" }}>{item.item}</div>
                  <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <p className="section-label mb-3">Accessibility</p>
        <h2 className="font-bold mb-6" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
          Accessible Facilities
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <p className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
              The Greenbelt is committed to providing meaningful access to all visitors. High Rock Park features accessible parking,
              paved pathways to the Nature Center, and accessible restrooms.
            </p>
            <p style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
              The Swamp Trail and portions of the High Rock Loop are accessible via boardwalk sections. Many natural surface trails
              are not ADA-compliant but are navigable for visitors with varying mobility levels.
            </p>
          </div>
          <div className="space-y-3">
            {[
              "♿ Accessible parking at High Rock and Willowbrook",
              "🚻 Accessible restrooms at Nature Center",
              "🪵 Boardwalk sections on Swamp Trail",
              "📞 Call ahead for group accommodations: (718) 667-2165",
            ].map((item) => (
              <div key={item} className="text-sm p-3 rounded-lg" style={{ background: "var(--parchment)", color: "var(--muted)", fontFamily: "system-ui, sans-serif", border: "1px solid var(--border)" }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
