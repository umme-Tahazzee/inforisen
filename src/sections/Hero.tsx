

import Image from "next/image";
import Link from "next/link";
import { FiLock } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSpotify,
  FaTelegramPlane,
  FaTiktok,
} from "react-icons/fa";
import { body, display } from "@/app/font";
import heroImg from "@/app/img/Character.png";

const socials = [
  { name: "Facebook", Icon: FaFacebookF, tile: "bg-[#1877F2]" },
  {
    name: "Instagram",
    Icon: FaInstagram,
    tile: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
  },
  { name: "LinkedIn", Icon: FaLinkedinIn, tile: "bg-[#0A66C2]" },
  { name: "Spotify", Icon: FaSpotify, tile: "bg-[#1DB954]" },
  { name: "Telegram", Icon: FaTelegramPlane, tile: "bg-[#229ED9]" },
  { name: "TikTok", Icon: FaTiktok, tile: "bg-[#111] ring-1 ring-white/15" },
];

export default function Hero() {
  return (
    <section
      className={`${body.className} min-h-screen relative isolate overflow-hidden
       bg-[#0B0B0B] text-white`}
    >
      {/* ---------- Background ---------- */}

      {/* Orange glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-20 -z-10 h-[520px] 
        w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.38),transparent)] 
        blur-2xl"
      />

      {/* Dark globe with a lit orange rim */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[38%] top-[58%] 
        -z-10 aspect-square w-[min(1000px,110vw)] -translate-x-1/2 -translate-y-1/2 
        rounded-full bg-[#121110] shadow-[inset_0_60px_90px_-30px_rgba(255,120,40,0.55),0_-10px_60px_-20px_rgba(255,106,0,0.35)]"
      >
        {/* Dotted "map" texture. Replace with the exported globe PNG from Figma for an exact match. */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(rgba(255,255,255,0.22)_1.3px,transparent_1.6px)] [background-size:13px_13px] [mask-image:radial-gradient(circle_at_45%_45%,black_20%,transparent_62%)]" />
      </div>

      {/* Fade into the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-[#1A1817]"
      />

      {/* ---------- Content ---------- */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:min-h-[680px] lg:grid-cols-2 lg:gap-6 lg:py-0">
        {/* Left column */}
        <div className="relative z-10 max-w-xl">
          <span className="inline-block rounded-md border border-[#FF7A1A]/70 bg-[#FF7A1A]/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FF8A3D]">
            World&apos;s #1 SMM PANEL
          </span>

          <h1
            className={`${display.className} mt-4 text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-[56px]`}
          >
            World&apos;s Best and
            <br />
            <span className="text-[#FF7A1A]">Cheapest SMM Panel</span>
            <br />
            Services Provider
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80 sm:text-[15px]">
            4,562+ services across 12 platforms. 2.4M+ orders delivered.
            Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="mt-3 text-sm text-white/80 sm:text-[15px]">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/signin"
              className="inline-flex h-12 min-w-[170px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-8 text-sm font-medium text-white shadow-[0_0_28px_rgba(255,106,0,0.6)] ring-1 ring-white/30 transition hover:brightness-110"
            >
              <FiLock className="h-4 w-4" />
              Sign In
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-[#8A4A20] bg-black/40 px-6 text-sm font-medium text-white transition hover:border-[#FF7A1A]"
            >
              Create An Account
            </Link>
          </div>
        </div>

        {/* Right column */}
        <div className="relative h-[440px] sm:h-[520px] lg:h-[600px]">
          {/* Orange planet */}
          <div
            aria-hidden
            className="absolute left-1/2 top-[16%] aspect-square w-[80%] -translate-x-1/2 
            rounded-full bg-[radial-gradient(circle_at_38%_32%,#FF9A4D_0%,#E65A00_45%,#7A2600_100%)] 
            shadow-[0_0_120px_rgba(255,106,0,0.45)]"
          />

          <div className="absolute inset-0">
            <Image
              src={heroImg}
              alt="Smiling woman giving thumbs up next to a rising growth chart"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain object-bottom"
            />
          </div>
          {/* Social card */}
          <div className="absolute bottom-4 left-1/2 w-max -translate-x-1/2 rounded-2xl
           border border-white/10 bg-[#1A1A1A]/70 px-4 pb-4 pt-3 shadow-2xl
            backdrop-blur-md sm:bottom-8">
            <p 
              className={`${display.className} mb-3 text-center text-xl font-bold`}>
              Inforisen
            </p>
            <ul className="flex gap-2.5 sm:gap-3">
              {socials.map(({ name, Icon, tile }) => (
                <li key={name}>
                  <span
                    title={name}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg sm:h-12 sm:w-12 ${tile}`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
