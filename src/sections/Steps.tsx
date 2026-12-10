/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
import Link from "next/link";
import { FiArrowUpRight, FiLock } from "react-icons/fi";

type Step = {
  numeral: string;
  title: string;
  text: string;
  cta: { label: string; href: string; primary?: boolean };
};

const steps: Step[] = [
  {
    numeral: "I",
    title: "Sign Up",
    text: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    cta: { label: "Sign Up Now", href: "/signup", primary: true },
  },
  {
    numeral: "II",
    title: "Add Funds",
    text: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    cta: { label: "Check Payment Methods", href: "/add-funds" },
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    text: "4,562+ services across 12 platforms — find the right service for your campaign.",
    cta: { label: "Check Our Service", href: "/services" },
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    text: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    cta: { label: "Sign Up Now", href: "/signup" },
  },
  {
    numeral: "V", // Figma shows "IV" here twice; V is the correct 5th numeral
    title: "Get Result",
    text: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    cta: { label: "Sign Up Now", href: "/signup" },
  },
];

/* Tiny 4-point star tile, repeated as the card texture */
const starTile =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 22 22'%3E%3Cpath d='M11 4c.3 3.4 2.6 5.7 6 6-3.4.3-5.7 2.6-6 6-.3-3.4-2.6-5.7-6-6 3.4-.3 5.7-2.6 6-6Z' fill='%23ffffff' fill-opacity='0.07'/%3E%3C/svg%3E\")";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

/* Faint globe with orbit lines behind the cards.
   For an exact match, export the globe from Figma and use it as a background image instead. */
function GlobeBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[58%] -z-10 aspect-square w-[min(820px,120vw)] -translate-x-1/2 -translate-y-1/2"
    >
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_40%,#22170D_0%,#120C07_45%,transparent_70%)]" />
      <svg viewBox="0 0 800 800" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5">
          <ellipse cx="400" cy="400" rx="390" ry="150" transform="rotate(-18 400 400)" />
          <ellipse cx="400" cy="400" rx="360" ry="230" transform="rotate(22 400 400)" />
          <ellipse cx="400" cy="400" rx="300" ry="300" />
          <ellipse cx="400" cy="400" rx="140" ry="380" transform="rotate(-30 400 400)" />
        </g>
        <g fill="#3A2410">
          <circle cx="120" cy="150" r="10" />
          <circle cx="560" cy="300" r="7" />
          <circle cx="690" cy="420" r="10" />
          <circle cx="250" cy="640" r="12" />
          <circle cx="480" cy="760" r="10" />
          <circle cx="90" cy="700" r="9" />
          <circle cx="720" cy="230" r="6" />
        </g>
      </svg>
    </div>
  );
}

const orangeBtn =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-5 text-xs font-medium text-white shadow-[0_0_26px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";
const outlineBtn =
  "inline-flex h-10 items-center justify-center rounded-lg border border-[#A35A25] px-5 text-xs font-medium text-[#FF8A3D] transition hover:border-[#FF7A1A] hover:bg-[#FF7A1A]/10";

function StepCard({ numeral, title, text, cta }: Step) {
  return (
    <div className="relative rounded-xl border border-[#4A3426] bg-[#1C1A19]/90 p-6 pl-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-sm">
      {/* Star texture, fading out toward the left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl [mask-image:linear-gradient(to_left,black_10%,transparent_75%)]"
        style={{ backgroundImage: starTile }}
      />

      {/* Roman numeral tab on the left edge */}
      <span className="absolute -left-2.5 top-[22px] flex h-6 min-w-6 items-center justify-center rounded-[3px] bg-gradient-to-b from-[#FF8A3D] to-[#D2560A] px-1 font-serif text-[11px] font-semibold text-white shadow-[0_0_12px_rgba(255,106,0,0.45)]">
        {numeral}
      </span>

      <div className="relative">
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <p className="mt-2 max-w-[300px] text-[11px] leading-relaxed text-white/75 sm:text-xs">
          {text}
        </p>
        <Link href={cta.href} className={`mt-5 ${cta.primary ? orangeBtn : outlineBtn}`}>
          {cta.primary && <FiLock className="h-3.5 w-3.5" />}
          {cta.label}
        </Link>
      </div>
    </div>
  );
}

export default function Steps() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20"
    >
      <GlobeBackdrop />

      <div className="mx-auto max-w-[880px] px-6 sm:px-8">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5" aria-hidden>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <Sparkle className="h-2.5 w-2.5" />
            <Sparkle className="h-4 w-4" />
            <Sparkle className="h-2.5 w-2.5" />
            <span className="h-1 w-1 rounded-full bg-white/60" />
          </div>
          <span className="mt-2 inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
            How does SMM Panel Work?
          </span>
          <h2 className="mt-3 font-mono text-lg leading-snug sm:text-xl lg:text-[22px]">
            Want To Start Placing Orders On Our Panel?
            <br />
            <span className="text-[#FF7A1A]">Follow These Easy Steps.</span>
          </h2>
        </div>

        {/* Step cards: 2 columns on desktop, the 5th sits alone on the left */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 md:gap-x-12 md:gap-y-9">
          {steps.map((s) => (
            <StepCard key={s.numeral} {...s} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/signup" className={`${orangeBtn} h-11 px-6 text-sm`}>
            Get Started <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}