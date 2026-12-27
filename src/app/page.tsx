import Image from "next/image";
import { FaBluesky, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import justme from "../../public/justme.png";
import PastPortPreview from "@/components/PastPortPreview";
import PodcastCard from "@/components/PodcastCard";
import {
  CAPABILITIES,
  CONTACT_EMAIL,
  LOTTIE_BIRDS_EMBED_URL,
  PODCAST_LINKS,
  PROJECTS,
  SOCIAL_LINKS,
  type SocialPlatform,
} from "@/data/portfolio";

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "github":
      return <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "linkedin":
      return <FaLinkedin className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "x":
      return <FaXTwitter className="h-[18px] w-[18px]" aria-hidden="true" />;
    case "bluesky":
      return <FaBluesky className="h-[18px] w-[18px]" aria-hidden="true" />;
  }
}

export default function Home() {
  const projectCount = String(PROJECTS.length).padStart(2, "0");

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F4EF] font-sans text-[#14191C] selection:bg-[#063B4B] selection:text-[#F6F4EF]">
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 md:px-10">
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#DFDCD4] py-6">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#14191C] sm:text-[13px]">
            FATİH KARAŞOĞLU
          </span>

          <div className="flex items-center gap-4 text-xs sm:gap-6 sm:text-sm">
            <a
              href={CONTACT_EMAIL}
              className="group inline-flex items-center gap-2 text-[#4A555C] transition-colors hover:text-[#063B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
            >
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 items-center justify-center"
              >
                <span className="status-dot-halo absolute inline-flex h-full w-full rounded-full bg-[#0F8A72]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F8A72]" />
              </span>
              <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#063B4B]/50">
                Open to work
              </span>
            </a>

            <a
              href={CONTACT_EMAIL}
              className="font-medium text-[#14191C] underline decoration-[#063B4B]/60 underline-offset-4 transition-colors hover:text-[#063B4B] hover:decoration-[#063B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
            >
              Contact
            </a>
          </div>
        </header>

        <main>
          <section className="grid grid-cols-1 items-start gap-10 py-12 sm:py-16 md:grid-cols-12 md:gap-12 md:py-18">
            <div className="flex flex-col md:col-span-7">
              <h1 className="font-serif text-[2.5rem] leading-[1.06] tracking-[-0.015em] text-[#14191C] sm:text-5xl lg:text-[3.75rem]">
                Frontend &amp; Mobile Developer crafting thoughtful digital
                products.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A555C] sm:text-lg">
                Hi, I&apos;m Fatih, based in Türkiye. Building accessible web
                tools and mobile experiences.
              </p>

              <div className="mt-8 w-full max-w-md sm:mt-10">
                <PodcastCard links={PODCAST_LINKS} />

                <nav
                  aria-label="Social links"
                  className="mt-3 grid grid-cols-4 gap-2.5 sm:flex sm:items-center sm:gap-2.5"
                >
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      title={social.label}
                      className="flex h-[44px] w-full items-center justify-center rounded-[4px] border border-[#DFDCD4] bg-[#FAF9F6] text-[#14191C] transition-colors duration-200 hover:border-[#063B4B] hover:bg-[#063B4B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B] sm:w-[44px]"
                    >
                      <SocialIcon platform={social.id} />
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="md:col-span-5">
              <figure className="mx-auto w-full max-w-[400px] rounded-[4px] border border-[#DFDCD4] bg-[#FAF9F6] p-3 shadow-[0_1px_2px_rgba(20,25,28,0.04)] sm:p-4 md:ml-auto md:mr-0">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#063B4B]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.13)_0%,rgba(6,59,75,0)_68%)]"
                  />

                  <div className="relative z-10 flex h-full w-full items-end justify-center px-3 pt-6 pb-2 sm:px-4">
                    <Image
                      src={justme}
                      alt="3D portrait illustration of Fatih Karaşoğlu working on a laptop"
                      width={400}
                      height={400}
                      priority
                      className="pointer-events-none h-auto max-h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(3,24,31,0.35)]"
                    />
                  </div>

                  <iframe
                    src={LOTTIE_BIRDS_EMBED_URL}
                    title="Flying Birds Animation"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full border-0 opacity-90"
                    style={{ transform: "translateY(-2rem) scale(3.8)" }}
                  />
                </div>

                <figcaption className="mt-3 flex items-center justify-between pt-1 font-mono text-[10px] tracking-[0.2em] text-[#4A555C]">
                  <span>PORTRAIT · TÜRKİYE</span>
                  <span>NO. 01</span>
                </figcaption>
              </figure>
            </div>
          </section>

          <section
            aria-labelledby="selected-work-heading"
            className="border-t border-[#DFDCD4] pt-10 pb-2 sm:pt-12"
          >
            <h2
              id="selected-work-heading"
              className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#4A555C] sm:mb-5"
            >
              SELECTED WORK ({projectCount})
            </h2>

            <div className="divide-y divide-[#DFDCD4]">
              {PROJECTS.map((project, index) => {
                const rowNumber = String(index + 1).padStart(2, "0");

                if (project.featured) {
                  return (
                    <article
                      key={project.id}
                      className="grid grid-cols-1 gap-8 pt-4 pb-10 md:grid-cols-12 md:items-center md:gap-10 md:pt-5 md:pb-12"
                    >
                      <div className="md:col-span-6">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                          {project.badge ? (
                            <span className="rounded-[2px] bg-[#063B4B] px-2 py-0.5 text-[#F6F4EF]">
                              {project.badge}
                            </span>
                          ) : null}
                          {project.meta ? (
                            <span className="text-[#4A555C]">
                              {project.meta}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-4 font-serif text-3xl leading-tight text-[#14191C] sm:text-4xl">
                          {rowNumber} — {project.title}
                        </h3>

                        <p className="mt-3 text-base leading-relaxed text-[#4A555C]">
                          {project.description}
                        </p>

                        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#063B4B]">
                          {project.stack.join(" / ")}
                        </p>
                      </div>

                      <div className="md:col-span-6">
                        <PastPortPreview />
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={project.id}
                    className="grid grid-cols-1 gap-5 py-8 sm:py-9 md:grid-cols-12 md:items-baseline md:gap-8"
                  >
                    <div className="md:col-span-9">
                      <h3 className="font-serif text-2xl leading-tight text-[#14191C] sm:text-[2rem]">
                        {rowNumber} — {project.title}
                      </h3>

                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4A555C] sm:text-base">
                        {project.description}
                      </p>

                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A555C]">
                        {project.stack.join(" / ")}
                      </p>
                    </div>

                    {project.links.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-3 md:justify-end">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-[#14191C] underline decoration-[#063B4B]/50 underline-offset-4 transition-colors hover:text-[#063B4B] hover:decoration-[#063B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
                          >
                            <span>{link.label}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>

          <section
            aria-labelledby="capabilities-heading"
            className="border-t border-[#DFDCD4] py-10 sm:py-14"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <h2
                  id="capabilities-heading"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-[#4A555C]"
                >
                  CAPABILITIES &amp; STACK
                </h2>
              </div>

              <dl className="divide-y divide-[#DFDCD4] md:col-span-8">
                {CAPABILITIES.map((group) => (
                  <div
                    key={group.category}
                    className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-[#063B4B] sm:col-span-4">
                      {group.category}
                    </dt>
                    <dd className="text-sm leading-relaxed text-[#14191C] sm:col-span-8 sm:text-base">
                      {group.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#DFDCD4] py-7">
          <p className="text-xs text-[#4A555C] sm:text-sm">
            © 2026 Fatih Karaşoğlu
          </p>
        </footer>
      </div>
    </div>
  );
}
