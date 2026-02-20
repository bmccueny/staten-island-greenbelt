export interface Trail {
  name: string;
  length: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  duration: string;
  description: string;
  highlights: string[];
  trailhead: string;
  color: string;
}

export const trails: Trail[] = [
  {
    name: "High Rock Loop",
    length: "2.3 miles",
    difficulty: "Easy",
    duration: "1–1.5 hrs",
    description:
      "A gentle loop through the heart of the Greenbelt's most ecologically diverse area. Passes through mature hardwood forest, freshwater wetlands, and open meadow.",
    highlights: ["Freshwater ponds", "Birding hotspot", "Native wildflowers", "Accessible trailhead"],
    trailhead: "High Rock Park, 200 Nevada Ave",
    color: "#2D5016",
  },
  {
    name: "Moses Mountain Trail",
    length: "3.7 miles",
    difficulty: "Moderate",
    duration: "2–2.5 hrs",
    description:
      "Wind through second-growth forest to the Greenbelt's highest point at 260 feet, offering sweeping views of the New York Harbor and the Manhattan skyline on clear days.",
    highlights: ["Highest point in Greenbelt", "Harbor views", "Historic earthworks", "Dense canopy"],
    trailhead: "Rockland Ave & Brielle Ave",
    color: "#5A8A2E",
  },
  {
    name: "Greenbelt Connector",
    length: "5.1 miles",
    difficulty: "Moderate",
    duration: "2.5–3 hrs",
    description:
      "A cross-park traverse linking the northern and southern sections of the Greenbelt, passing through diverse habitats including oak-hickory forest and freshwater marshes.",
    highlights: ["Full park traverse", "Multiple habitats", "Wildlife corridors", "Historic sites"],
    trailhead: "Richmond Creek Trailhead, Manor Rd",
    color: "#7A5C3A",
  },
  {
    name: "Swamp Trail",
    length: "1.8 miles",
    difficulty: "Easy",
    duration: "1 hr",
    description:
      "An easy walk along boardwalk sections through rare Atlantic white cedar swamp — one of the last remaining examples of this habitat type in New York City.",
    highlights: ["Atlantic white cedar", "Boardwalk sections", "Amphibian habitat", "Rare flora"],
    trailhead: "High Rock Park, 200 Nevada Ave",
    color: "#3D6B1F",
  },
  {
    name: "Buck's Hollow Loop",
    length: "4.2 miles",
    difficulty: "Challenging",
    duration: "2.5–3 hrs",
    description:
      "The most rugged trail in the Greenbelt, descending into deep hollows and climbing rocky ridgelines. Best for experienced hikers seeking a genuine backcountry feel within NYC.",
    highlights: ["Rocky ridgelines", "Deep woodland hollows", "Solitude", "Seasonal streams"],
    trailhead: "Egbertville Ravine, Rockland Ave",
    color: "#8C8577",
  },
  {
    name: "Willowbrook Park Path",
    length: "2.9 miles",
    difficulty: "Easy",
    duration: "1.5 hrs",
    description:
      "A paved and unpaved mixed-use path encircling the Willowbrook Park lakes, ideal for families, cyclists, and birders. Connects to the broader Greenbelt trail network.",
    highlights: ["Lake views", "Family-friendly", "Bike access", "Fishing areas"],
    trailhead: "Willowbrook Park, Richmond Ave",
    color: "#8FAF6A",
  },
];
