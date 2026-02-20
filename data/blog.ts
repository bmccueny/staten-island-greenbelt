export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
}

export const posts: BlogPost[] = [
  {
    slug: "spring-migration-2026",
    title: "What to Watch For: Spring Bird Migration in the Greenbelt",
    date: "February 15, 2026",
    author: "Tom Wasilewski",
    category: "Wildlife",
    excerpt:
      "Each spring, the Greenbelt transforms into a waystation for hundreds of migrating species. Here's your guide to the season's most spectacular arrivals — and where to spot them.",
    image: "https://images.pexels.com/photos/349758/hummingbird-bird-birds-349758.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "6 min read",
  },
  {
    slug: "invasive-species-battle",
    title: "The Battle Against Invasive Plants: How Volunteers Are Saving the Forest",
    date: "February 1, 2026",
    author: "Elena Caruso",
    category: "Conservation",
    excerpt:
      "Japanese knotweed, ailanthus, and multiflora rose — invasive plants threaten to choke out the Greenbelt's native ecosystem. But a small army of volunteers is fighting back.",
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "8 min read",
  },
  {
    slug: "history-high-rock",
    title: "High Rock Park: From Boy Scout Camp to City Sanctuary",
    date: "January 20, 2026",
    author: "Greenbelt Staff",
    category: "History",
    excerpt:
      "Long before it became the ecological jewel of the Greenbelt, High Rock Park served as a Boy Scout camp and nearly fell to Robert Moses' highway plans. The story of how it was saved is remarkable.",
    image: "https://images.pexels.com/photos/917510/pexels-photo-917510.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "10 min read",
  },
  {
    slug: "winter-wildlife-tracking",
    title: "Reading the Snow: Wildlife Tracking in the Winter Greenbelt",
    date: "January 8, 2026",
    author: "James Kowalski",
    category: "Wildlife",
    excerpt:
      "Winter strips the forest bare, making it the best season to read the secret lives of deer, red fox, raccoon, and coyote written in the snow. A beginner's guide to tracking.",
    image: "https://images.pexels.com/photos/443446/pexels-photo-443446.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "7 min read",
  },
  {
    slug: "cedar-swamp-restoration",
    title: "Restoring the Atlantic White Cedar Swamp",
    date: "December 12, 2025",
    author: "Elena Caruso",
    category: "Conservation",
    excerpt:
      "The Atlantic white cedar swamp at High Rock is one of the rarest habitats in all of New York City. A three-year restoration effort is bringing it back — and the results are stunning.",
    image: "https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "9 min read",
  },
  {
    slug: "best-fall-foliage-trails",
    title: "The 5 Best Trails for Fall Foliage in the Greenbelt",
    date: "October 28, 2025",
    author: "Tom Wasilewski",
    category: "Trails",
    excerpt:
      "When autumn arrives, the Greenbelt's oak-hickory forest ignites with color. These five trails offer the most spectacular foliage displays — from fire-red maples to golden tulip trees.",
    image: "https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "5 min read",
  },
  {
    slug: "coyotes-of-the-greenbelt",
    title: "Neighbors in the Night: The Coyotes of the Greenbelt",
    date: "September 14, 2024",
    author: "James Kowalski",
    category: "Wildlife",
    excerpt:
      "Once absent from New York City entirely, eastern coyotes have quietly established themselves in the Greenbelt over the past two decades. Here's what we know — and what we're still learning.",
    image: "https://images.pexels.com/photos/1496373/pexels-photo-1496373.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "8 min read",
  },
  {
    slug: "dawn-chorus-guide",
    title: "The Dawn Chorus: Why Birds Sing Before Sunrise (and How to Listen)",
    date: "July 22, 2024",
    author: "Tom Wasilewski",
    category: "Wildlife",
    excerpt:
      "Every morning from April through July, the Greenbelt erupts into one of nature's most spectacular performances — the dawn chorus. A guide to understanding what you're hearing and why it happens.",
    image: "https://images.pexels.com/photos/147411/italy-mountains-dawn-daybreak-147411.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "6 min read",
  },
  {
    slug: "greenbelt-mushrooms-fall",
    title: "A Forager's Autumn: Mushroom Season in the Greenbelt",
    date: "October 5, 2024",
    author: "James Kowalski",
    category: "Wildlife",
    excerpt:
      "October transforms the Greenbelt's forest floor into a mycologist's dream. Chicken of the woods, hen of the woods, giant puffballs — fall is peak mushroom season, and the forest delivers.",
    image: "https://images.pexels.com/photos/462118/pexels-photo-462118.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "7 min read",
  },
  {
    slug: "trail-erosion-repair-2024",
    title: "Healing the Trails: How We Repaired 2 Miles of Eroded Path",
    date: "May 18, 2024",
    author: "Greenbelt Staff",
    category: "Conservation",
    excerpt:
      "After record rainfall in 2023 carved deep ruts across several of the Greenbelt's most-used trails, a team of staff and volunteers spent the spring putting them back together. Here's how it's done.",
    image: "https://images.pexels.com/photos/1133957/pexels-photo-1133957.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "5 min read",
  },
  {
    slug: "serpentine-barrens-history",
    title: "The Serpentine Barrens: Staten Island's Strangest Landscape",
    date: "March 3, 2024",
    author: "Elena Caruso",
    category: "History",
    excerpt:
      "Hidden within the Greenbelt lies a small but extraordinary remnant of serpentine barren — a globally rare habitat shaped by toxic rock, harsh soil, and centuries of fire. Few New Yorkers know it exists.",
    image: "https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop",
    readTime: "9 min read",
  },
];
