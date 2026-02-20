import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/data/blog";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} — Staten Island Greenbelt`, description: post.excerpt };
}

const FULL_CONTENT: Record<string, string> = {
  "spring-migration-2026": `
Each spring, the Staten Island Greenbelt transforms from a quiet winter woodland into a vibrant corridor for one of nature's most spectacular phenomena: bird migration.

## The Atlantic Flyway

Staten Island sits directly on the Atlantic Flyway, one of the four major migratory routes in North America. Each April and May, hundreds of species funnel through the island on their way from South America and the Caribbean to breeding grounds in Canada and New England. The Greenbelt's forests, wetlands, and shrubby edges provide critical rest and refueling stops.

## What to Expect in 2026

This year's migration is shaping up to be exceptional. Warmer-than-average winter temperatures in the Caribbean suggest strong early arrivals of warblers and tanagers. Here's what to watch for:

**Warblers** — The Greenbelt regularly records 30+ warbler species during peak migration in late April to mid-May. Look for Yellow Warbler, Chestnut-sided, Blackburnian, and the electric Blackpoll Warbler near the High Rock ponds.

**Thrushes** — Hermit, Swainson's, and Wood Thrushes move through in numbers. Listen for their flute-like songs in the dim hours after dawn.

**Orioles and Tanagers** — The flash of a Baltimore Oriole or Scarlet Tanager against fresh green leaves is one of the great sights of spring. Both breed in the Greenbelt.

## Best Spots

- **High Rock Ponds** — Waterbirds, shorebirds, and woodland edge species. Best at dawn.
- **Moses Mountain** — Raptors on clear mornings with northwest winds.
- **Swamp Trail** — Prothonotary Warbler, Louisiana Waterthrush, and other wetland specialists.

Come early, walk slowly, and listen. The Greenbelt will reward you.
  `,
  "invasive-species-battle": `
On a cold Saturday morning in March, sixteen volunteers gathered at the Buck's Hollow trailhead with loppers, gloves, and trash bags. Their mission: remove a stand of Japanese knotweed that had colonized a streambank, crowding out the native willows and sedges that once held the soil in place.

## The Threat

Invasive plants are among the most serious ecological challenges facing the Greenbelt today. Unlike native species, which evolved alongside local wildlife, invasives have no natural predators or competitors to keep them in check. They spread aggressively, form dense monocultures, and starve native plants of light, water, and soil nutrients.

**The Big Four in the Greenbelt:**

**Japanese Knotweed** — Hollow-stemmed, bamboo-like canes that can reach 10 feet. Almost impossible to kill once established; can regrow from a single root fragment.

**Tree of Heaven (Ailanthus)** — The urban weed tree of New York City. Grows in every disturbed soil it can find and releases chemicals that suppress surrounding vegetation.

**Multiflora Rose** — Dense, thorny thickets that block wildlife movement and choke native shrubs.

**Japanese Barberry** — The stealth invader. Its shade-tolerant leaves carpet the forest floor, preventing native wildflowers from germinating.

## The Volunteer Army

The Greenbelt Conservancy coordinates volunteer removal crews throughout the growing season. Since 2018, volunteers have logged over 12,000 hours of invasive removal work — the equivalent of six full-time employees.

The work is hard, often invisible, and never finished. But it is making a difference. In several target areas, removed invasives have been replaced by natural regeneration of native plants — a sign that the forest wants to heal.

Join us. See our Events page for the next scheduled workday.
  `,
  "history-high-rock": `
Before it was a park, High Rock was a Boy Scout camp. Before that, it was a farm. And before that, it was forest — ancient, unbroken, and little imagined to be anything other than what it was.

## The Scout Years

From the 1920s through the early 1960s, the property known as High Rock served as Camp High Rock for the Boy Scouts of America, Greater New York Council. The Scouts built cabins, cleared trails, and held outdoor programs in what they called the "finest natural area in the metropolitan region." In many ways, they were right.

## Robert Moses and the Road

In the late 1950s, New York City Parks Commissioner Robert Moses unveiled plans for the Richmond Parkway — a highway that would run through the center of Staten Island, passing directly through High Rock. To Moses, the land was raw material to be shaped into infrastructure.

## The Fight to Save It

A small but determined coalition of naturalists, civic leaders, and ordinary Staten Islanders pushed back. The Staten Island Greenbelt Natural Areas League organized letter-writing campaigns, public hearings, and political pressure. Their argument was simple: this land was irreplaceable.

In 1965, the City of New York purchased the High Rock property from the Boy Scouts for $250,000. It was the first official acquisition of what would become the Greenbelt.

The Richmond Parkway was never built.

## High Rock Today

Today, High Rock Park is the ecological heart of the Greenbelt — home to the Nature Center, freshwater ponds, the rare Atlantic white cedar swamp, and the most biodiverse trail network in the park. It receives over 100,000 visitors annually.

The Boy Scouts' old camp roads are now hiking trails. Their cleared fields have grown back into forest. The land, given the chance, remembered what it was.
  `,
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = FULL_CONTENT[slug];
  const related = posts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 2);

  const renderContent = (text: string) => {
    return text.trim().split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return null;
      if (trimmed.startsWith("## ")) return <h2 key={i} className="font-bold mt-8 mb-3" style={{ fontFamily: "Georgia, serif", color: "var(--forest)", fontSize: "1.5rem" }}>{trimmed.slice(3)}</h2>;
      if (trimmed.startsWith("**") && trimmed.endsWith("**")) return <h3 key={i} className="font-bold mt-4 mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--forest-mid)", fontSize: "1.1rem" }}>{trimmed.slice(2, -2)}</h3>;
      if (trimmed.startsWith("**")) {
        const rest = trimmed.replace(/\*\*(.*?)\*\*/g, (_, m) => `<strong>${m}</strong>`);
        return <p key={i} className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }} dangerouslySetInnerHTML={{ __html: rest }} />;
      }
      return <p key={i} className="mb-4" style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>{trimmed}</p>;
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 min-h-[55vh] flex items-end overflow-hidden">
        <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,5,0.2), rgba(10,20,5,0.8))" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full"
              style={{ background: "rgba(255,255,255,0.2)", fontFamily: "system-ui, sans-serif" }}
            >
              {post.category}
            </span>
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.7)", fontFamily: "system-ui, sans-serif" }}>{post.readTime}</span>
          </div>
          <h1 className="font-bold mb-4 leading-tight" style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 3rem)" }}>
            {post.title}
          </h1>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.75)", fontFamily: "system-ui, sans-serif" }}>
            By {post.author} · {post.date}
          </p>
        </div>
      </section>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <p className="text-xl leading-relaxed mb-8" style={{ color: "var(--text)", fontFamily: "system-ui, sans-serif", fontStyle: "italic" }}>
          {post.excerpt}
        </p>

        {content ? renderContent(content) : (
          <p style={{ color: "var(--muted)", fontFamily: "system-ui, sans-serif" }}>Full article coming soon.</p>
        )}
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section style={{ background: "var(--parchment)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <p className="section-label mb-6">Related Posts</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card no-underline group block">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold mb-1" style={{ fontFamily: "Georgia, serif", color: "var(--text)" }}>{p.title}</h3>
                    <p className="text-sm" style={{ color: "var(--stone)", fontFamily: "system-ui, sans-serif" }}>{p.author} · {p.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link href="/blog" className="btn-outline">← Back to Blog</Link>
      </div>
    </>
  );
}
