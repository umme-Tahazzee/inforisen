/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
/** biome-ignore-all lint/a11y/noStaticElementInteractions: <explanation> */
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number; // 1–5
  avatar?: string; // e.g. "/testimonials/emily.jpg" — initials are shown until you add one
};

const sampleText =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

// Figma repeats two people with the same quote. Replace with your real reviews.
const testimonials: Testimonial[] = [
  { name: "Emily", role: "Social Media Influencer", text: sampleText, rating: 5 },
  { name: "Zin Min Khant", role: "Business Owner", text: sampleText, rating: 5 },
  { name: "Emily", role: "Social Media Influencer", text: sampleText, rating: 5 },
  { name: "Zin Min Khant", role: "Business Owner", text: sampleText, rating: 5 },
  { name: "Emily", role: "Social Media Influencer", text: sampleText, rating: 5 },
  { name: "Zin Min Khant", role: "Business Owner", text: sampleText, rating: 5 },
  { name: "Emily", role: "Social Media Influencer", text: sampleText, rating: 5 },
];

const GAP = 16; // px, must match gap-4 on the track
const AUTOPLAY_MS = 5000;

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2A2420] text-xs font-semibold text-white ring-2 ring-[#FF7A1A]">
      {src ? <Image src={src} alt={name} fill sizes="40px" className="object-cover" /> : initials}
    </span>
  );
}

function Card({ t, active }: { t: Testimonial; active: boolean }) {
  return (
    <div className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-30 grayscale"}`}>
      {/* Speech bubble */}
      <div
        className={`relative min-h-[125px] rounded-xl border bg-gradient-to-b from-[#1B1B1B] to-[#0E0E0E] p-5 ${
          active ? "border-[#B8692F]/80" : "border-white/10"
        }`}
      >
        <div className="inline-flex gap-1 rounded bg-white/[0.07] px-2 py-1"
         >
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar key={i} className={`h-2.5 w-2.5 ${i < t.rating ? "text-white" : "text-white/25"}`} />
          ))}
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-white/85">{t.text}</p>

        {/* Bubble tail */}
        <span
          aria-hidden
          className="absolute -bottom-[7px] left-6 h-3 w-3 rotate-45 border-b border-r bg-[#0E0E0E] [border-color:inherit]"
        />
      </div>

      {/* Person */}
      <div className="mt-4 flex items-center gap-3 pl-1">
        <Avatar name={t.name} src={t.avatar} />
        <div>
          <p className="text-xs font-semibold text-[#FF7A1A]">{t.name}</p>
          <p className="mt-0.5 text-[10px] text-white/70">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const cardRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [cardW, setCardW] = useState(250);
  const [perView, setPerView] = useState(2);
  const [index, setIndex] = useState(1); // Figma shows the 2nd and 3rd cards centred
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, testimonials.length - perView);

  // Measure card width and how many cards sit in the centre
  useEffect(() => {
    const measure = () => {
      if (cardRef.current) setCardW(cardRef.current.offsetWidth);
      setPerView(window.innerWidth < 640 ? 1 : 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  // Auto-play (off on hover, focus, and for people who prefer reduced motion)
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  const go = (i: number) => setIndex(Math.min(Math.max(i, 0), maxIndex));

  // Shift the track so the active group is centred
  const groupWidth = perView * cardW + (perView - 1) * GAP;
  const offset = index * (cardW + GAP) + groupWidth / 2;
  const progress = maxIndex ? (index / maxIndex) * 100 : 0;

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[360px] w-[420px] rounded-full bg-[#5A2E12]/40 blur-[120px]"
      />

      {/* Heading */}
      <div className="mx-auto max-w-[900px] px-5 text-center sm:px-8">
        <div className="flex items-center justify-center gap-1.5" aria-hidden>
          <span className="h-1 w-1 rounded-full bg-white/60" />
          <Sparkle className="h-2.5 w-2.5" />
          <Sparkle className="h-4 w-4" />
          <Sparkle className="h-2.5 w-2.5" />
          <span className="h-1 w-1 rounded-full bg-white/60" />
        </div>
        <span className="mt-2 inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
          Testimonial
        </span>
        <h2 className="mt-3 font-mono text-xl leading-snug sm:text-2xl">
          Client feedback on our
          <br />
          <span className="text-[#FF7A1A]">Cheap SMM Panel Services</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[440px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
          Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride
          ourselves on the positive impacts we&apos;ve made on our clients.
        </p>
      </div>

      {/* Carousel */}
      {/** biome-ignore lint/a11y/useAriaPropsSupportedByRole: <explanation> */}
<div
        className="mt-10 overflow-hidden py-2"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          if (touchX.current !== null) {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
          }
          touchX.current = null;
          setPaused(false);
        }}
      >
        <div
          className="relative left-1/2 flex gap-4 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${-offset}px)` }}
        >
          {testimonials.map((t, i) => (
            // biome-ignore lint/a11y/useSemanticElements: <explanation>
           <div
              key={i}
              ref={i === 0 ? cardRef : undefined}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${testimonials.length}`}
              aria-hidden={i < index || i >= index + perView}
              className="w-[min(82vw,290px)] shrink-0 sm:w-[260px] lg:w-[270px]"
            >
              <Card t={t} active={i >= index && i < index + perView} />
            </div>
          ))}
        </div>
      </div>

      {/* Progress bar (a styled range input: click, drag or use arrow keys) */}
      <div className="mx-auto mt-8 max-w-[680px] px-5 sm:px-8">
        <div className="relative h-4">
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-white/15" />
          {/* Tick marks */}
          {Array.from({ length: Math.max(0, maxIndex - 1) }).map((_, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-white/40"
              style={{ left: `${((i + 1) / maxIndex) * 100}%` }}
            />
          ))}
          {/* Fill */}
          <div
            className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#4ADE80] via-[#FF7A1A] to-[#FDE68A] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
          {/* Knob */}
          <span
            aria-hidden
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C27BD8] bg-[#FF7A1A] shadow-[0_0_10px_rgba(255,122,26,0.7)] transition-all duration-500"
            style={{ left: `${progress}%` }}
          />
          <input
            type="range"
            min={0}
            max={maxIndex}
            step={1}
            value={index}
            onChange={(e) => go(Number(e.target.value))}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-label="Choose testimonial"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
      </div>
    </section>
  );
}