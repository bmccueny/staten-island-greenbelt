export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: "Guided Hike" | "Education" | "Volunteer" | "Family" | "Conservation";
  description: string;
  registration: boolean;
  capacity?: number;
  fee: string;
}

export const events: Event[] = [
  {
    id: "spring-bird-walk-2026",
    title: "Spring Migration Bird Walk",
    date: "March 1, 2026",
    time: "7:00 AM – 10:00 AM",
    location: "High Rock Park, Nevada Ave Entrance",
    category: "Guided Hike",
    description:
      "Join Greenbelt naturalist Tom Wasilewski for a morning walk through High Rock's ponds and meadows during peak spring migration. Over 100 species have been recorded in a single morning. Binoculars recommended.",
    registration: true,
    capacity: 20,
    fee: "Free",
  },
  {
    id: "volunteer-trail-day-march",
    title: "Volunteer Trail Maintenance Day",
    date: "March 8, 2026",
    time: "9:00 AM – 1:00 PM",
    location: "Buck's Hollow Trailhead, Rockland Ave",
    category: "Volunteer",
    description:
      "Help us maintain the Greenbelt's 35+ miles of trails. Work includes clearing invasive vegetation, repairing water bars, and blazing trail markers. Gloves and tools provided. Wear sturdy boots.",
    registration: true,
    capacity: 30,
    fee: "Free",
  },
  {
    id: "wildflower-walk",
    title: "Native Wildflower Walk",
    date: "March 22, 2026",
    time: "10:00 AM – 12:00 PM",
    location: "High Rock Park",
    category: "Education",
    description:
      "Discover the incredible diversity of native spring wildflowers with botanist Dr. Elena Caruso. Learn to identify trout lily, trillium, bloodroot, and more in their natural habitat.",
    registration: true,
    capacity: 15,
    fee: "Free",
  },
  {
    id: "family-nature-discovery",
    title: "Family Nature Discovery Day",
    date: "April 5, 2026",
    time: "11:00 AM – 2:00 PM",
    location: "Greenbelt Nature Center, 700 Rockland Ave",
    category: "Family",
    description:
      "A hands-on nature program for kids ages 5–12 and their families. Activities include pond dipping, insect identification, tree bark rubbings, and guided mini-hikes. All supplies provided.",
    registration: false,
    fee: "$5 per child, adults free",
  },
  {
    id: "earth-day-cleanup",
    title: "Earth Day Greenbelt Cleanup",
    date: "April 19, 2026",
    time: "9:00 AM – 12:00 PM",
    location: "Multiple Locations — Meet at Nature Center",
    category: "Conservation",
    description:
      "Our biggest volunteer day of the year. Join hundreds of Staten Islanders in removing litter and invasive plants across the Greenbelt. Teams depart from the Nature Center to assigned zones. Refreshments provided.",
    registration: true,
    capacity: 200,
    fee: "Free",
  },
  {
    id: "mushroom-foraging",
    title: "Introduction to Foraging: Mushrooms",
    date: "May 3, 2026",
    time: "10:00 AM – 1:00 PM",
    location: "Moses Mountain Trailhead",
    category: "Education",
    description:
      "Mycologist James Kowalski leads a beginner's introduction to identifying edible and medicinal mushrooms in the Greenbelt's forests. Safety-first approach — no tasting in the field.",
    registration: true,
    capacity: 12,
    fee: "$15 per person",
  },
  {
    id: "sunset-full-moon-hike",
    title: "Full Moon Night Hike",
    date: "May 12, 2026",
    time: "8:00 PM – 10:00 PM",
    location: "High Rock Park",
    category: "Guided Hike",
    description:
      "Experience the Greenbelt by moonlight on this after-dark guided hike. Listen for owls, chorus frogs, and whip-poor-wills. Headlamps provided. Limit 15 participants.",
    registration: true,
    capacity: 15,
    fee: "$10 per person",
  },
  {
    id: "junior-naturalist",
    title: "Junior Naturalist Summer Camp Info Session",
    date: "May 17, 2026",
    time: "2:00 PM – 3:30 PM",
    location: "Greenbelt Nature Center",
    category: "Family",
    description:
      "Learn about our 6-week summer camp program for ages 8–14. Camp runs July–August and focuses on ecology, tracking, wilderness skills, and conservation. Meet the instructors and tour facilities.",
    registration: false,
    fee: "Free info session",
  },
];
