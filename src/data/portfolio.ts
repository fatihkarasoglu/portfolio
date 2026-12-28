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
      "Privacy-first, WCAG-accessible bilingual wellness app for older adults featuring SVG blood pressure charts, local medication reminders, offline cognitive games, and PDF reports.",
    stack: ["React Native", "Expo", "TypeScript", "Expo Router", "Vitest"],
    links: [
      {
        label: "Docs & Support",
        href: "https://fatihkarasoglu.github.io/active-mind-app/",
      },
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
      "Client-side bilingual text analysis studio featuring Intl.Segmenter metrics, locale-aware transforms, and secure JSON/CSV report exports.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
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
    id: "retro-snake-3310",
    title: "Retro Snake 3310",
    description:
      "Retro 3310 Snake recreation featuring a decoupled TypeScript engine, monochrome Canvas LCD, input buffering, and tactile mobile controls.",
    stack: ["React", "TypeScript", "Vite", "Canvas", "Vitest"],
    links: [
      {
        label: "Live Demo",
        href: "https://fatihkarasoglu.github.io/retro-snake-3310/",
      },
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/retro-snake-3310",
      },
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    category: "FRONTEND",
    items: "React, Next.js, TypeScript, Vite, Tailwind CSS",
  },
  {
    category: "MOBILE",
    items: "React Native, Expo, iOS & Android",
  },
  {
    category: "BACKEND & ENGINEERING",
    items: "Supabase, Accessibility (WCAG), UI Architecture, AI Workflows",
  },
];
