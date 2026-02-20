import Image from "next/image";
import Link from "next/link";
import { posts } from "@/data/blog";

export const metadata = {
  title: "Blog — Staten Island Greenbelt",
  description: "Nature notes, conservation updates, trail guides, and wildlife spotting from the Staten Island Greenbelt.",
};

const CATEGORY_COLORS: Record<string, string> = {
  Wildlife: "#2D5016",
  Conservation: "#5A8A2E",
  History: "#7A5C3A",
  Trails: "#8FAF6A",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-12 px-4" style={{ background: "var(--forest)" }}>
        <div className="max-w-3xl mx-auto text-center text-white">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--sage-light)", fontFamily: "system-ui, sans-serif" }}>
            From the Greenbelt
          </p>
          <h1 className="font-bold" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem, 5vw, 3rem)" }}>
            Nature Notes
          </h1>
          <p className="mt-4 text-lg" style={{ color: "rgba(255,255,255,0.75)", fontFamily: "system-ui, sans-serif" }}>
            Wildlife sightings, trail reports, conservation news, and stories from the forest.
          </p>
        </div>
      </section>

      {/* Featured post */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <p className="section-label mb-6">Featured</p>
        <Link href={`/blog/${featured.slug}`} className="no-underline group block">
          <div className="card grid md:grid-cols-2 overflow-hidden">
            <div className="relative h-72 md:h-auto overflow-hidden">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full"
                  style={{ background: CATEGORY_COLORS[featured.category] ?? "var(--forest)", color: "white", fontFamily: "system-ui, sans-serif" }}
                >
                  {featured.category}
                </span>
                <span className="text-xs" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                  {featured.readTime}
                </span>
              </div>
              <h2
                className="font-bold mb-3 leading-snug"
                style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.75rem" }}
              >
                {featured.title}
              </h2>
              <p className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.7" }}>
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="text-sm" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                  By {featured.author} · {featured.date}
                </div>
                <span className="btn-outline" style={{ fontSize: "0.8rem", padding: "0.4rem 1rem" }}>
                  Read More →
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* All posts grid */}
      <section style={{ background: "var(--parchment)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <p className="section-label mb-8">All Posts</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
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
                      className="text-xs font-bold uppercase tracking-wide"
                      style={{ color: CATEGORY_COLORS[post.category] ?? "var(--forest)", fontFamily: "system-ui, sans-serif" }}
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
                  <p className="text-sm mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.6" }}>
                    {post.excerpt.substring(0, 110)}…
                  </p>
                  <div className="text-xs" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>
                    {post.author} · {post.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
