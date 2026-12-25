export type SocialPlatform = "github" | "linkedin" | "x" | "bluesky";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  ariaLabel: string;
  href: string;
}

export interface PodcastLinks {
  spotify: string;
  youtubeMusic: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
  badge?: string;
  meta?: string;
}

export interface CapabilityGroup {
  category: string;
  items: string;
}

export const CONTACT_EMAIL = "mailto:f.karasoglu.01@gmail.com";

export const LOTTIE_BIRDS_EMBED_URL =
  "https://lottie.host/embed/c47bf96d-a432-4eb7-a46c-aa9737802a9c/s679d5D55T.json";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    ariaLabel: "GitHub",
    href: "https://github.com/fatihkarasoglu",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    ariaLabel: "LinkedIn",
    href: "https://www.linkedin.com/in/fatihkarasoglu/",
  },
  {
    id: "x",
    label: "X",
    ariaLabel: "Twitter",
    href: "https://x.com/afkdev",
  },
  {
    id: "bluesky",
    label: "Bluesky",
    ariaLabel: "Bluesky",
    href: "https://bsky.app/profile/afkdev.bsky.social",
  },
];

export const PODCAST_LINKS: PodcastLinks = {
  spotify: "",
  youtubeMusic: "",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "pastport",
    featured: true,
    badge: "FEATURED CASE STUDY",
    meta: "MOBILE APP · iOS & ANDROID · LAUNCHING SOON",
    title: "PastPort",
    description:
      "Interactive map & AI-assisted mobile app revealing the historical and cultural atmosphere of any location and era.",
    stack: ["React Native", "TypeScript", "Supabase", "OpenFreeMap", "AI"],
    links: [],
  },
  {
    id: "active-mind",
    title: "Active Mind",
    description:
      "Mobile application dedicated to elderly well-being with personalized health tracking charts and cognitive puzzle games.",
    stack: ["React Native", "Tailwind CSS", "TypeScript", "Chart Kit"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/active-mind-app",
      },
    ],
  },
  {
    id: "text-genius",
    title: "Text Genius",
    description:
      "Comprehensive web tool for text analysis with detailed statistics on characters, words, sentences, pronouns, and longest words.",
    stack: ["React", "Tailwind CSS", "MUI", "i18n"],
    links: [
      {
        label: "Live Demo",
        href: "https://fatihkarasoglu.github.io/text-genius/",
      },
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/text-genius",
      },
    ],
  },
  {
    id: "snake-game",
    title: "Snake Game",
    description:
      "A nostalgic and mobile-compatible reproduction of the iconic Nokia 3310 snake game simulation.",
    stack: ["React", "CSS", "GitHub Pages"],
    links: [
      {
        label: "Live Demo",
        href: "https://fatihkarasoglu.github.io/snake-game-with-react/",
      },
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/snake-game-with-react",
      },
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    category: "FRONTEND",
    items: "React, Next.js, TypeScript, Tailwind CSS, MUI, i18n",
  },
  {
    category: "MOBILE",
    items: "React Native, iOS & Android, Chart Kit",
  },
  {
    category: "BACKEND & TOOLS",
    items: "Supabase, OpenFreeMap, AI Workflows, Accessibility (WCAG)",
  },
];
