"use client";

import { useState } from "react";
import { FaSpotify, FaYoutube } from "react-icons/fa6";
import type { PodcastLinks } from "@/data/portfolio";

const SOUNDWAVE_BARS = [9, 18, 13, 24, 16, 21, 11, 17, 10];

interface PodcastCardProps {
  links: PodcastLinks;
}

export default function PodcastCard({ links }: PodcastCardProps) {
  const [showStatus, setShowStatus] = useState(false);

  const spotifyUrl = links.spotify.trim();
  const youtubeMusicUrl = links.youtubeMusic.trim();
  const hasLinks = Boolean(spotifyUrl || youtubeMusicUrl);

  const headerRow = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 text-[#063B4B]">
          <FaSpotify className="h-4 w-4 shrink-0" aria-hidden="true" />
          {youtubeMusicUrl ? (
            <FaYoutube className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : null}
        </span>
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#14191C]">
          PODCAST
        </span>
      </div>

      <div aria-hidden="true" className="flex h-6 items-center gap-[3px]">
        {SOUNDWAVE_BARS.map((height, idx) => (
          <span
            key={idx}
            className="podcast-wave-bar w-[2px] rounded-full bg-[#063B4B]/85 transition-transform duration-300"
            style={{
              height: `${height}px`,
              animationDelay: `${idx * 90}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );

  if (hasLinks) {
    return (
      <div className="podcast-card rounded-[4px] border border-[#DFDCD4] bg-[#EFECE5] px-4 py-3.5 transition-colors duration-200 hover:border-[#063B4B] hover:bg-[#EAE6DC]">
        {headerRow}

        <div className="mt-3 border-t border-[#DFDCD4] pt-2.5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium">
            {spotifyUrl ? (
              <a
                href={spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#063B4B] underline decoration-[#063B4B]/40 underline-offset-4 transition-colors hover:decoration-[#063B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
              >
                <span>Spotify</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {youtubeMusicUrl ? (
              <a
                href={youtubeMusicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#063B4B] underline decoration-[#063B4B]/40 underline-offset-4 transition-colors hover:decoration-[#063B4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
              >
                <span>YouTube Music</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setShowStatus((prev) => !prev)}
      aria-expanded={showStatus}
      className="podcast-card block w-full cursor-pointer rounded-[4px] border border-[#DFDCD4] bg-[#EFECE5] px-4 py-3.5 text-left transition-colors duration-200 hover:border-[#063B4B] hover:bg-[#EAE6DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B4B]"
    >
      {headerRow}

      <div
        aria-live="polite"
        className="mt-3 border-t border-[#DFDCD4] pt-2.5 transition-colors"
      >
        {showStatus ? (
          <p className="text-xs leading-relaxed text-[#063B4B]">
            Playlist curation in progress — Spotify &amp; YouTube Music links
            arriving soon.
          </p>
        ) : (
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#4A555C]">
            Spotify &amp; YouTube Music · Coming Soon
          </p>
        )}
      </div>
    </button>
  );
}
