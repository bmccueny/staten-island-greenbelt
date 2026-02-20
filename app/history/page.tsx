import Image from "next/image";

const TIMELINE = [
  {
    year: "Pre-1600s",
    title: "Lenape Homeland",
    body: "The land now known as the Greenbelt was home to the Lenape people for thousands of years. They used the forests for hunting, gathering, and travel, following trails that still echo in some of the park's pathways today.",
    image: "https://images.pexels.com/photos/235621/pexels-photo-235621.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
  {
    year: "1600s–1800s",
    title: "Colonial and Agricultural Era",
    body: "Dutch and English settlers cleared portions of the island for farms and timber. The central highlands, too steep and rocky for cultivation, were largely left as woodlot. Grist mills, iron mines, and charcoal operations left subtle marks on the landscape still visible today.",
    image: "https://images.pexels.com/photos/917510/pexels-photo-917510.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
  {
    year: "1930s–1950s",
    title: "The Robert Moses Era",
    body: "New York City's powerful parks commissioner Robert Moses eyed Staten Island for major development. Plans were drawn for expressways that would have sliced through the heart of what is now the Greenbelt. The Richmond Parkway would have been the killing blow.",
    image: "https://images.pexels.com/photos/1122408/pexels-photo-1122408.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
  {
    year: "1960s",
    title: "The Conservation Fight",
    body: "Grassroots organizers, naturalists, and civic groups rallied to stop the Richmond Parkway. The Staten Island Greenbelt Natural Areas League led the charge, pushing the city to preserve the land instead. High Rock Park — formerly a Boy Scout camp — was acquired by NYC Parks in 1965, becoming the nucleus of the future Greenbelt.",
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
  {
    year: "1984",
    title: "The Greenbelt Is Born",
    body: "After years of advocacy and incremental land acquisition, the Staten Island Greenbelt was officially established as a 2,800-acre contiguous preserve — the largest park of its kind in New York City. The Richmond Parkway plan was shelved permanently.",
    image: "https://images.pexels.com/photos/167698/pexels-photo-167698.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
  {
    year: "1989–Present",
    title: "The Greenbelt Conservancy",
    body: "The Greenbelt Conservancy was founded as a non-profit partner to NYC Parks, raising funds for trail maintenance, ecological restoration, education programs, and land stewardship. Today the Conservancy manages the Nature Center, coordinates hundreds of volunteers, and continues expanding the park's protected lands.",
    image: "https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
  },
];

export const metadata = {
  title: "History — Staten Island Greenbelt",
  description: "From Lenape homeland to urban wilderness: the story of how the Staten Island Greenbelt was saved.",
};

export default function HistoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-end pb-16 pt-40 overflow-hidden min-h-[50vh]">
        <Image
          src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=1400&h=700&fit=crop"
          alt="Ancient forest in the Greenbelt"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.3), rgba(10,20,5,0.75))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Our Story
          </p>
          <h1 className="font-bold mb-4" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            History of the Greenbelt
          </h1>
          <p className="text-lg" style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}>
            A thousand years of human history — and the hard-won fight to preserve it.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <p className="text-xl leading-relaxed mb-6" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
          The Staten Island Greenbelt did not happen by accident. It exists because people cared — fiercely, persistently, and over
          many decades — about protecting a place that could easily have been paved over.
        </p>
        <p className="text-lg leading-relaxed" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>
          Here is the story of how 2,800 acres of urban wilderness came to be.
        </p>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "var(--border)", transform: "translateX(-50%)" }}
          />

          <div className="space-y-16">
            {TIMELINE.map((item, i) => (
              <div
                key={item.year}
                className={`relative grid md:grid-cols-2 gap-8 md:gap-16 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              >
                {/* Year bubble */}
                <div
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-full items-center justify-center z-10 text-white text-xs font-bold text-center leading-tight"
                  style={{ background: "var(--forest)", fontFamily: "system-ui, sans-serif" }}
                >
                  {item.year.split("–")[0].replace("s", "").replace("Pre-1600", "Pre\n1600")}
                </div>

                {/* Image */}
                <div className={`relative rounded-xl overflow-hidden shadow-lg ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`} style={{ height: "280px" }}>
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>

                {/* Text */}
                <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                  <p
                    className="font-bold text-xs uppercase tracking-widest mb-1"
                    style={{ color: "var(--forest-light)", fontFamily: "system-ui, sans-serif" }}
                  >
                    {item.year}
                  </p>
                  <h2
                    className="font-bold mb-4"
                    style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.6rem" }}
                  >
                    {item.title}
                  </h2>
                  <p style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecology callout */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label mb-3">The Living Forest</p>
            <h2 className="font-bold mb-5" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "2rem" }}>
              A Rare Urban Ecosystem
            </h2>
            <p className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
              The Greenbelt supports one of the most ecologically diverse landscapes in New York City. Its oak-hickory forest is
              the dominant habitat, but the park also contains freshwater wetlands, red maple swamps, meadows, and the rare
              Atlantic white cedar swamp — one of the last in New York City.
            </p>
            <p style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
              Over 250 bird species have been recorded, along with white-tailed deer, red fox, coyote, river otter, snapping turtle,
              and dozens of salamander and frog species. The park is a critical stopover for migratory birds on the Atlantic Flyway.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "250+", desc: "Bird Species" },
              { label: "35+", desc: "Miles of Trails" },
              { label: "2,800", desc: "Acres Preserved" },
              { label: "1984", desc: "Officially Established" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl p-6 text-center"
                style={{ background: "white", border: "1px solid var(--border)" }}
              >
                <div className="font-bold text-3xl mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--forest)" }}>
                  {s.label}
                </div>
                <div className="text-xs uppercase tracking-widest" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                  {s.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
