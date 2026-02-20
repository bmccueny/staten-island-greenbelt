import Image from "next/image";
import Link from "next/link";
import { trails } from "@/data/trails";
import { events } from "@/data/events";
import { posts } from "@/data/blog";

const STATS = [
  { value: "2,800+", label: "Acres of Preserved Land" },
  { value: "35+", label: "Miles of Trails" },
  { value: "250+", label: "Bird Species Recorded" },
  { value: "1 of 1", label: "Like This in NYC" },
];

const GALLERY = [
  {
    src: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1400&h=900&fit=crop",
    alt: "Aerial view of the Staten Island Greenbelt forest canopy",
  },
  {
    src: "https://images.pexels.com/photos/167698/pexels-photo-167698.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    alt: "Forest trail through autumn foliage",
  },
  {
    src: "https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    alt: "Wetland pond reflection in the park",
  },
  {
    src: "https://images.pexels.com/photos/338936/pexels-photo-338936.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
    alt: "Dense woodland forest floor",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "Guided Hike": "#2D5016",
  Education: "#5A8A2E",
  Volunteer: "#7A5C3A",
  Family: "#8FAF6A",
  Conservation: "#3D6B1F",
};

export default function Home() {
  const featuredTrails = trails.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1400&h=900&fit=crop"
          alt="Staten Island Greenbelt aerial forest view"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.45) 0%, rgba(10,20,5,0.65) 100%)" }}
        />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <p
            className="fade-up text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}
          >
            Staten Island, New York
          </p>
          <h1
            className="fade-up delay-1 font-bold leading-tight mb-6"
            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            New York City&apos;s
            <br />
            <em>Urban Wilderness</em>
          </h1>
          <p
            className="fade-up delay-2 text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.85)", fontFamily: "system-ui, sans-serif" }}
          >
            2,800 acres of ancient forest, pristine wetlands, and 35 miles of trails — right in the heart of New York City.
            The Staten Island Greenbelt is a refuge for wildlife and people alike.
          </p>
          <div className="fade-up delay-3 flex flex-wrap gap-4 justify-center">
            <Link href="/trails" className="btn-forest">Explore Trails</Link>
            <Link
              href="/visit"
              className="btn-outline"
              style={{ borderColor: "rgba(255,255,255,0.7)", color: "white" }}
            >
              Plan Your Visit
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: "var(--forest)", color: "white" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-bold mb-1"
                style={{ fontSize: "2rem", fontFamily: "Georgia, serif" }}
              >
                {s.value}
              </div>
              <div
                className="text-xs uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.65)", fontFamily: "system-ui, sans-serif" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="section-label mb-3">About the Greenbelt</p>
          <h2 className="font-bold leading-tight mb-5" style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--forest)" }}>
            A Forest in the Middle of the City
          </h2>
          <p className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
            Stretching across the center of Staten Island, the Greenbelt is one of the largest remaining stands of urban forest on the
            East Coast. It encompasses oak-hickory forest, freshwater wetlands, meadows, and rare Atlantic white cedar swamps.
          </p>
          <p className="mb-8" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
            Managed by the NYC Parks Department and the Greenbelt Conservancy, the park has been shaped by centuries of history —
            from the Lenape people who first walked these woods to the conservation battles of the 1960s that saved it from Robert Moses.
          </p>
          <Link href="/history" className="btn-outline">Read the History</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {GALLERY.map((img, i) => (
            <div key={i} className={`relative rounded-lg overflow-hidden ${i === 0 ? "col-span-2" : ""}`} style={{ height: i === 0 ? "240px" : "160px" }}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* TRAILS */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">Explore on Foot</p>
              <h2 className="font-bold" style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "var(--forest)" }}>
                Featured Trails
              </h2>
            </div>
            <Link href="/trails" className="btn-outline hidden sm:inline-block">All Trails</Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTrails.map((trail) => (
              <div key={trail.name} className="card">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.15rem" }}>
                        {trail.name}
                      </h3>
                      <div className="flex items-center gap-3 text-xs" style={{ fontFamily: "system-ui, sans-serif", color: "var(--muted)" }}>
                        <span>{trail.length}</span>
                        <span>·</span>
                        <span>{trail.duration}</span>
                      </div>
                    </div>
                    <span
                      className="text-xs font-semibold px-2 py-1 rounded"
                      style={{
                        background: trail.difficulty === "Easy" ? "#e8f4e8" : trail.difficulty === "Moderate" ? "#fef3c7" : "#fee2e2",
                        color: trail.difficulty === "Easy" ? "#166534" : trail.difficulty === "Moderate" ? "#92400e" : "#991b1b",
                        fontFamily: "system-ui, sans-serif",
                      }}
                    >
                      {trail.difficulty}
                    </span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.6" }}>
                    {trail.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {trail.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: "var(--sage-light)", color: "var(--forest)", fontFamily: "system-ui, sans-serif" }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link href="/trails" className="btn-outline">View All Trails</Link>
          </div>
        </div>
      </section>

      {/* PHOTO BREAK */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1400&h=600&fit=crop"
          alt="Sunlight filtering through forest canopy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(10,20,5,0.4)" }}>
          <blockquote className="text-center text-white max-w-2xl px-6">
            <p className="text-2xl md:text-3xl italic mb-4" style={{ fontFamily: "Georgia, serif" }}>
              &ldquo;In every walk with nature, one receives far more than he seeks.&rdquo;
            </p>
            <cite className="text-sm uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "system-ui, sans-serif" }}>
              — John Muir
            </cite>
          </blockquote>
        </div>
      </section>

      {/* EVENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-label mb-2">What&apos;s On</p>
            <h2 className="font-bold" style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "var(--forest)" }}>
              Upcoming Events
            </h2>
          </div>
          <Link href="/events" className="btn-outline hidden sm:inline-block">All Events</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="card">
              <div
                className="px-5 py-3 text-white text-xs font-bold uppercase tracking-widest"
                style={{ background: CATEGORY_COLORS[event.category] ?? "var(--forest)", fontFamily: "system-ui, sans-serif" }}
              >
                {event.category}
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--earth)", fontFamily: "system-ui, sans-serif" }}>
                  {event.date} · {event.time.split("–")[0].trim()}
                </p>
                <h3 className="font-bold mb-2" style={{ fontFamily: "Georgia, serif", color: "var(--text)", fontSize: "1.1rem" }}>
                  {event.title}
                </h3>
                <p className="text-sm mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.6" }}>
                  {event.description.substring(0, 120)}…
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm font-semibold"
                    style={{ color: event.fee === "Free" ? "var(--forest)" : "var(--earth)", fontFamily: "system-ui, sans-serif" }}
                  >
                    {event.fee}
                  </span>
                  {event.registration && (
                    <span className="text-xs px-2 py-1 rounded" style={{ background: "var(--sage-light)", color: "var(--forest)", fontFamily: "system-ui, sans-serif" }}>
                      Register
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link href="/events" className="btn-outline">View All Events</Link>
        </div>
      </section>

      {/* BLOG */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">From the Greenbelt</p>
              <h2 className="font-bold" style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "var(--forest)" }}>
                Latest from the Blog
              </h2>
            </div>
            <Link href="/blog" className="btn-outline hidden sm:inline-block">All Posts</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="card no-underline group block">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="text-xs font-semibold uppercase tracking-wide"
                      style={{ color: "var(--forest-light)", fontFamily: "system-ui, sans-serif" }}
                    >
                      {post.category}
                    </span>
                    <span className="text-xs" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                      · {post.readTime}
                    </span>
                  </div>
                  <h3
                    className="font-bold mb-2 leading-snug"
                    style={{ fontFamily: "Georgia, serif", color: "var(--text)", fontSize: "1.05rem" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.6" }}>
                    {post.excerpt.substring(0, 100)}…
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <Image
          src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1400&h=600&fit=crop"
          alt="Forest path in the Greenbelt"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ background: "rgba(10,20,5,0.7)" }} />
        <div className="relative z-10 text-center text-white max-w-2xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            Come Explore
          </p>
          <h2 className="font-bold mb-5" style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem" }}>
            Ready to Hit the Trails?
          </h2>
          <p className="mb-8" style={{ color: "rgba(255,255,255,0.8)", fontFamily: "system-ui, sans-serif" }}>
            The Greenbelt is open dawn to dusk, every day of the year. Free to enter, always rewarding.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/visit" className="btn-forest">Plan Your Visit</Link>
            <Link href="/trails" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.6)", color: "white" }}>
              View Trail Map
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
