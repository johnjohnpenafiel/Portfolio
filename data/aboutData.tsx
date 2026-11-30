export interface AboutLink {
  url: string;
  label: string;
}

export interface AboutData {
  id: number;
  title: string;
  content: string;
  link?: AboutLink;
}

export const aboutData: AboutData[] = [
  {
    id: 1,
    title: "Background",
    content:
      "I’ve moved between cultures and fields, and each shift taught me to see things from the outside in. I grew up in Ecuador and moved to the US at 14, so I work comfortably in both English and Spanish. Growing up across different environments gave me a natural awareness of how people experience things differently, something that shapes the way I approach design and usability. I started in film, which is really about telling a story, guiding attention, pacing, and composition. Engineering gave me the tools to actually build those experiences. That combination is what I bring to every project.",
  },
  {
    id: 2,
    title: "How I build",
    content:
      "I work with AI the way a production team works with its crew: every tool has a job, and my role is deciding how the pieces fit together. Language models handle research, writing and a lot of the code. Image and video models handle visuals. I design the workflow that connects them, set the quality bar, and make the call on what ships.\n\nThe Garage AI is the clearest example. Car dealerships are being reshaped by AI, and the people running them don't have time to track it all. So I built a publication that does the tracking for them. One model researches the news, another writes the article, another judges whether it's good enough to publish, and another illustrates it. Three mornings a week, a finished piece goes live without anyone touching it.",
  },
  {
    id: 3,
    title: "Tools",
    content:
      "Languages and frameworks: TypeScript, JavaScript, Python, React, Next.js, Flask, FastAPI, PostgreSQL, SQLAlchemy, Tailwind CSS, Docker, GitHub Actions, AWS\n\nAI: Anthropic API, Perplexity, fal.ai, Higgsfield",
  },
  {
    id: 4,
    title: "Things I love",
    content:
      "I'm drawn to anything that gets me outside and moving. Hiking, climbing, exploring new places. I like to challenge myself physically too, whether that's training for a marathon or just seeing what my body can do next. I make videos for myself, for friends, and for people who want to tell a story. If you're curious, some of my work lives here. I love discovering new movies and rewatching the ones that stuck with me. And honestly, I'm a sucker for long walks, cold weather, new tech devices, and I'm way too excited about tech glasses and robots.",
    link: {
      url: "https://vimeo.com/johnjohnpenafiel",
      label: "here",
    },
  },
];
