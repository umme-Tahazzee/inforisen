/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";

type Item = { title: string; text: string };

const items: Item[] = [
  {
    title: "Digital Marketing Agencies",
    text: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  // Only the first answer is visible in Figma. The ones below are placeholders: replace them with your real copy.
  {
    title: "E-commerce & Local Businesses",
    text: "Shoppers trust pages that look active. Boost followers, reviews, and engagement on the platforms your customers already use, and turn a quiet business page into one that builds trust and drives more sales, without paying agency prices.",
  },
  {
    title: "Influencers & Content Creators",
    text: "Get your content in front of more people faster. Grow followers, views, and likes across Instagram, TikTok, and YouTube so brands notice your profile sooner, and use drip feed to keep growth looking natural.",
  },
  {
    title: "Musicians & Artists",
    text: "Give new releases the push they need. Boost plays on Spotify and SoundCloud, grow your YouTube views, and build a following that helps your music reach playlists, promoters, and new fans.",
  },
  {
    title: "Startups & New Brands",
    text: "A new brand with zero followers is hard to trust. Build social proof from day one at prices that fit a startup budget, and spend your time on product instead of chasing early numbers.",
  },
  {
    title: "Non-Profits & Event Organisers",
    text: "Spread the word about your cause or event to a wider audience. Increase reach, shares, and live stream views at low cost, so more of your budget goes to the work that matters.",
  },
];

/* Flowing lines in the background, generated once */
const wavePaths = Array.from({ length: 26 }, (_, k) => {
  let d = "";
  for (let x = 0; x <= 1400; x += 20) {
    const y =
      90 + k * 9 + x * 0.18 + 70 * Math.sin(x / 210 + k * 0.17) + 25 * Math.sin(x / 90 - k * 0.1);
    d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
  }
  return d;
});

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

const orangeBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-5 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";

export default function Benefits() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="who-can-benefit"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-24"
    >
      {/* Wave lines */}
      <svg
        aria-hidden
        viewBox="0 0 1400 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      >
        {wavePaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 3 === 0 ? "#FF7A1A" : "#8A4A20"}
            strokeOpacity={i % 3 === 0 ? 0.22 : 0.14}
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="mx-auto grid max-w-[920px] items-start gap-12 px-5 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-10 lg:gap-16">
        {/* Left */}
        <div className="md:pt-6">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <Sparkle className="h-2.5 w-2.5" />
            <Sparkle className="h-4 w-4" />
            <Sparkle className="h-2.5 w-2.5" />
            <span className="h-1 w-1 rounded-full bg-white/60" />
          </div>
          <span className="mt-2 inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
            Who can benefit
          </span>
          <h2 className="mt-3 font-mono text-2xl leading-snug sm:text-[26px]">
            <span className="text-[#FF7A1A]">Who Can Benefit</span> From
            <br />
            Our SMM Services?
          </h2>
          <p className="mt-4 max-w-[300px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
            From solo creators to large agencies, our panel serves anyone who needs faster,
            more reliable social media growth at a price that makes sense for their budget.
          </p>
          <Link href="/signup" className={`${orangeBtn} mt-7`}>
            Don&apos;t Wait <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Accordion */}
        <div>
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `benefit-panel-${i}`;
            return (
              <div
                key={item.title}
                className={`transition-all duration-300 ${
                  isOpen
                    ? "rounded-xl bg-gradient-to-br from-[#F7863A] via-[#EE6A1F] to-[#C9450C] px-4 py-4 shadow-[0_0_45px_rgba(255,106,0,0.35)]"
                    : "border-b border-white/20 px-4 py-3.5"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-medium text-white sm:text-[15px]">
                      {item.title}
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] transition ${
                        isOpen
                          ? "bg-white text-[#EE6A1F]"
                          : "bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] text-white shadow-[0_0_10px_rgba(255,106,0,0.5)]"
                      }`}
                    >
                      {isOpen ? <FiMinus className="h-3 w-3" /> : <FiPlus className="h-3 w-3" />}
                    </span>
                  </button>
                </h3>

                {/* Smooth height animation with grid rows */}
                <div
                  id={panelId}
                 
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-8 text-[11px] leading-relaxed text-white/95">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}