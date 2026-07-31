export interface EventItem {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  organizer: string;
  tags: string[];
}

export const events: EventItem[] = [
  {
    id: "kubecon-2026",
    title: "KubeCon + CloudNativeCon North America",
    category: "Conference",
    date: "2026-11-12",
    time: "8:30 AM",
    location: "Chicago, Illinois",
    description:
      "A major gathering for cloud native developers, platform engineers, and open source contributors.",
    image: "/event-placeholder.svg",
    organizer: "Cloud Native Computing Foundation",
    tags: ["Cloud", "Kubernetes", "DevOps"],
  },
  {
    id: "react-summit-2026",
    title: "React Summit",
    category: "Conference",
    date: "2026-09-24",
    time: "9:00 AM",
    location: "Amsterdam, Netherlands",
    description:
      "Explore the latest React patterns, performance tips, and front-end architecture trends.",
    image: "/event-placeholder.svg",
    organizer: "React Community",
    tags: ["React", "Frontend", "JavaScript"],
  },
  {
    id: "hack-the-north-2026",
    title: "Hack the North",
    category: "Hackathon",
    date: "2026-10-02",
    time: "5:00 PM",
    location: "Waterloo, Ontario",
    description:
      "A high-energy student hackathon focused on building impactful products over 36 hours.",
    image: "/event-placeholder.svg",
    organizer: "University of Waterloo",
    tags: ["Hackathon", "AI", "Startup"],
  },
  {
    id: "aws-community-day-2026",
    title: "AWS Community Day",
    category: "Meetup",
    date: "2026-08-28",
    time: "10:00 AM",
    location: "Seattle, Washington",
    description:
      "A community-driven meetup for developers building on AWS with workshops and networking.",
    image: "/event-placeholder.svg",
    organizer: "AWS User Group",
    tags: ["AWS", "Cloud", "Networking"],
  },
  {
    id: "build-with-ai-summit",
    title: "Build with AI Summit",
    category: "Conference",
    date: "2026-10-15",
    time: "9:30 AM",
    location: "San Francisco, California",
    description:
      "A developer-focused event covering AI tooling, LLM integration, and responsible AI practices.",
    image: "/event-placeholder.svg",
    organizer: "AI Builders Collective",
    tags: ["AI", "LLMs", "Product"],
  },
];
