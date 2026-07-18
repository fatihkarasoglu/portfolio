"use client";

import { JSX } from "react";
import Image from "next/image";
import justme from "../../public/justme.png";
import {
  FaGithub,
  FaLinkedin,
  FaSpotify,
  FaEnvelope,
  FaXTwitter,
  FaBluesky,
} from "react-icons/fa6";
import { Typewriter } from "react-simple-typewriter";

// --- VERİ YAPILARI ---
const SOCIAL_LINKS = [
  {
    href: "https://github.com/fatihkarasoglu",
    icon: <FaGithub />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/fatihkarasoglu/",
    icon: <FaLinkedin />,
    label: "LinkedIn",
  },
  { href: "https://x.com/afkdev", icon: <FaXTwitter />, label: "Twitter" },
  {
    href: "https://bsky.app/profile/afkdev.bsky.social",
    icon: <FaBluesky />,
    label: "Bluesky",
  },
  {
    href: "mailto:f.karasoglu.01@gmail.com",
    icon: <FaEnvelope />,
    label: "Contact",
  },
  { href: "#", icon: <FaSpotify />, label: "Podcast" },
];

const PROJECTS = [
  {
    title: "Active Mind",
    description:
      "A mobile application dedicated to elderly well-being, featuring personalized health tracking charts and engaging cognitive puzzle games.",
    tags: ["React Native", "Tailwind CSS", "TypeScript", "Chart Kit"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/active-mind-app",
      },
    ],
  },
  {
    title: "Text Genius",
    description:
      "A comprehensive web tool for text analysis, providing detailed statistics on characters, words, sentences, pronouns, and longest words.",
    tags: ["React", "Tailwind CSS", "MUI", "i18n"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/text-genius",
      },
      {
        label: "Live Demo",
        href: "https://fatihkarasoglu.github.io/text-genius/",
      },
    ],
  },
  {
    title: "Snake Game",
    description:
      "A nostalgic and mobile-compatible reproduction of the iconic Nokia 3310 snake game simulation.",
    tags: ["React", "CSS", "GitHub Pages"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/fatihkarasoglu/snake-game-with-react",
      },
      {
        label: "Live Demo",
        href: "https://fatihkarasoglu.github.io/snake-game-with-react/",
      },
    ],
  },
];

// --- YARDIMCI BİLEŞENLER ---
const SocialButton = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: JSX.Element;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="flex font-semibold items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl hover:-translate-y-1 transition-all duration-300 bg-cyan-900/80 text-cyan-50 hover:bg-cyan-700 hover:text-white border border-cyan-800 shadow-sm w-full sm:w-auto"
  >
    {icon}
    <span className="hidden sm:inline text-sm">{label}</span>
  </a>
);

const ProjectCard = ({ project }: { project: (typeof PROJECTS)[0] }) => (
  <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between z-10 relative group">
    <div>
      <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-cyan-700 transition-colors">
        {project.title}
      </h3>
      <p className="text-base leading-relaxed mb-6 text-slate-600">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 text-xs font-medium text-cyan-800">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="bg-cyan-50 border border-cyan-100 px-3 py-1.5 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
    <div className="flex gap-3 mt-8">
      {project.links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-cyan-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-cyan-700 transition-colors shadow-sm hover:shadow"
        >
          {link.label}
        </a>
      ))}
    </div>
  </div>
);

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* SOL PANEL (Derin, Mat Petrol Mavisi) */}
      <div className="md:sticky top-0 w-full md:w-[45%] h-auto md:h-screen flex flex-col justify-center bg-cyan-950 border-r border-cyan-900 shadow-2xl z-10 relative overflow-hidden">
        {/* LOTTIE ANIMASYONU (Kuşlar) - Gökyüzü hissini güçlendiren efekt */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-20 flex items-center justify-center opacity-70">
          <iframe
            src="https://lottie.host/embed/c47bf96d-a432-4eb7-a46c-aa9737802a9c/s679d5D55T.json"
            title="Flying Birds Animation"
            loading="lazy"
            allowFullScreen
            className="w-full h-full pointer-events-none scale-150 md:scale-[1.8]"
          />
        </div>

        {/* İÇERİK KATMANI */}
        <div className="relative z-10 flex flex-col w-full p-6 md:p-12">
          {/* Profil Fotoğrafı */}
          <div className="flex justify-center items-center relative aspect-square w-full max-w-[380px] mx-auto overflow-hidden rounded-full shadow-2xl bg-cyan-900/50 border-4 border-cyan-800">
            <Image
              src={justme}
              alt="Fatih Karaşoğlu"
              width={400}
              height={400}
              className="object-cover pointer-events-none"
              priority
            />
          </div>

          {/* İsim */}
          <div className="text-cyan-50 text-4xl md:text-5xl font-extrabold text-center mt-10 tracking-tight drop-shadow-md">
            <h1>FATİH KARAŞOĞLU</h1>
          </div>

          {/* Sosyal Medya Butonları */}
          <div className="flex justify-center items-center py-10">
            <div className="w-full sm:w-[85%] grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3 gap-3 relative z-30">
              {SOCIAL_LINKS.map((social) => (
                <SocialButton key={social.label} {...social} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SAĞ PANEL (Ferah, Canlı Vurgular) */}
      <div className="overflow-y-auto w-full md:w-[55%] flex flex-col bg-slate-50 p-8 md:p-16 text-slate-900">
        {/* Başlık Bölümü */}
        <div className="flex flex-col items-center border-b border-slate-200 pb-12 mb-12 relative z-10">
          <h2 className="text-4xl md:text-5xl text-center font-extrabold text-slate-900 h-[50px] tracking-tight">
            <Typewriter
              words={["Hi, I'm Fatih 👋"]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={50}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h2>
          <h3 className="mt-5 text-center text-xl md:text-2xl font-medium text-slate-600">
            A passionate{" "}
            <span className="font-bold text-cyan-600">
              Junior Frontend Software Developer
            </span>{" "}
            from Turkey.
          </h3>

          {/* Rozet (Canlı Petrol Tonu) */}
          <div className="mt-6 flex items-center gap-2.5 rounded-full py-2 px-5 text-cyan-800 bg-cyan-100 border border-cyan-200 text-sm font-bold shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            Open to work
          </div>
        </div>

        {/* Projeler Bölümü */}
        <div className="px-1 md:px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 bg-cyan-500 rounded-full"></div>
            <h5 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Projects
            </h5>
          </div>

          <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-slate-200 text-center py-8 text-sm font-medium text-slate-500">
          © {new Date().getFullYear()} Fatih Karaşoğlu. Built with Next.js &
          Tailwind CSS.
        </div>
      </div>
    </main>
  );
}
