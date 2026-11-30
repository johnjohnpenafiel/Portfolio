import { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";
import { TfiWorld } from "react-icons/tfi";

export interface ProjectCardLink {
  url: string;
  icon: IconType; // React-icons component type
}

export interface ProjectCard {
  id: string;
  title: string;
  description: string;
  stack: string[]; // Array of technologies
  duration: string; // E.g., "Oct - Dec 2024"
  imageCard: string; // Path to the image
  mobileImages?: string[]; // If present, renders MobileTriple instead of single image
  coverBackdrop?: string; // Tailwind gradient classes; frames the cover image on a backdrop
  href: string; // Link to the detailed project page
  links: ProjectCardLink[]; // Links for the project
  archived?: boolean; // Hidden from the site, kept for reference
}

export const projectCards: ProjectCard[] = [
  // THE GARAGE AI
  {
    id: "garageai",
    title: "The Garage AI",
    description:
      "An automated AI publication covering dealership technology — researched, written, quality-judged, illustrated, and published by a multi-model pipeline three mornings a week, with zero human bylines.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Anthropic API",
      "Perplexity",
      "fal.ai",
    ],
    duration: "May - Jul 2026",
    imageCard: "/images/garageai/cover/garageai-cover.png",
    coverBackdrop: "from-stone-200 to-stone-400",
    href: "/projects/garageai",
    links: [
      {
        url: "https://www.thegarageai.com/",
        icon: TfiWorld,
      },
      {
        url: "https://github.com/johnjohnpenafiel/AI-Blog",
        icon: FaGithub,
      },
    ],
  },
  // SIRENBASE
  {
    id: "sirenbase",
    title: "Sirenbase",
    description:
      "A mobile-first operations platform designed to replace paper-based inventory, counting, and restocking for coffee house staff with digital tools.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/ui",
      "Python",
      "Flask",
      "PostgreSQL",
    ],
    duration: "Nov - Feb 2026",
    imageCard: "/images/sirenbase/cover/sirenbase-cover.png",
    mobileImages: [
      "/images/sirenbase/cover/sirenbase-cover-1.png",
      "/images/sirenbase/cover/sirenbase-cover-2.png",
      "/images/sirenbase/cover/sirenbase-cover-3.png",
    ],
    href: "/projects/sirenbase",
    links: [
      {
        url: "https://www.sirenbase.com/",
        icon: TfiWorld,
      },
      {
        url: "https://github.com/johnjohnpenafiel/SirenBase",
        icon: FaGithub,
      },
    ],
  },
  // PARALLAX UI
  {
    id: "parallaxui",
    archived: true,
    title: "ParallaxUI",
    description:
      "ParallaxUI lets users create customizable, multi-layer designs with parallax effects, and export the code for seamless integration.",
    stack: [
      "React.js",
      "Typescript",
      "Python",
      "Flask",
      "SQLAlchemy",
      "PostgreSQL",
      "AWS Cloud Services",
      "Material UI",
    ],
    duration: "Sept - Nov 2025",
    imageCard: "/images/parallaxui/cover/parallax-cover.png",
    href: "/projects/parallaxui",
    links: [
      {
        url: "https://www.parallaxui.com/",
        icon: TfiWorld,
      },
      {
        url: "https://github.com/johnjohnpenafiel/ParallaxUI",
        icon: FaGithub,
      },
    ],
  },
  // NEXTGAME
  {
    id: "nextgame",
    archived: true,
    title: "NextGame",
    description:
      "NextGame is a sleek video game discovery app that lets users explore, filter, and sort games using a modern UI.",
    stack: [
      "React.js",
      "Typescript",
      "Python",
      "Flask",
      "API",
      "SQLAlchemy",
      "SQLite3",
      "Chakra UI",
    ],
    duration: "Sept - Oct 2024",
    imageCard: "/images/nextgame/cover/nextgame-cover.png",
    href: "/projects/nextgame",
    links: [
      {
        url: "https://github.com/johnjohnpenafiel/NextGame",
        icon: FaGithub,
      },
    ],
  },
  // JACKSPOT
  {
    id: "jackspot",
    archived: true,
    title: "JackSpot",
    description:
      "JackSpot lets users create, share, and discover personalized collections of favorite locations based on friends' recommendations.",
    stack: [
      "Next.js",
      "Python",
      "Flask",
      "SQLAlchemy",
      "SQLite3",
      "Tailwind CSS",
    ],
    duration: "Aug 2024",
    imageCard: "/images/jackspot/cover/jackspot-cover.png",
    href: "/projects/jackspot",
    links: [
      {
        url: "https://github.com/johnjohnpenafiel/JackSpot",
        icon: FaGithub,
      },
    ],
  },
];
