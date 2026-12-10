/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
import Link from "next/link";
import { FiLock } from "react-icons/fi";
import { FaBtc } from "react-icons/fa";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

/* Hand-drawn looping arrow. Points left by default; flip it with a scale class. */
function LoopArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 32"
      aria-hidden
      fill="none"
      stroke="#FF7A1A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none absolute ${className}`}
    >
      <path d="M4 17C16 11 30 9 41 12c10 3 10 13 3 12-7-1-4-14 16-17" />
      <path d="M11 10 4 17l8 5" />
    </svg>
  );
}

const orangeBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-6 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";

export default function Story() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#070707] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Soft diagonal light streaks + warm top-right glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.03)_38%,transparent_46%,transparent_60%,rgba(255,255,255,0.025)_68%,transparent_76%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#5A2E12]/50 blur-[120px]"
      />

      <div className="mx-auto grid max-w-[1000px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Text */}
        <div>
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-1 w-1 rounded-full bg-white/60" />
            <Sparkle className="h-2.5 w-2.5" />
            <Sparkle className="h-4 w-4" />
            <Sparkle className="h-2.5 w-2.5" />
            <span className="h-1 w-1 rounded-full bg-white/60" />
          </div>
          <span className="mt-2 inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
            SMM Panel Services Provider
          </span>
          <h2 className="mt-3 font-mono text-xl sm:text-2xl">
            The Story Behind <span className="text-[#FF7A1A]">Inforisen</span>
          </h2>

          <div className="mt-5 max-w-[470px] space-y-3 text-[11px] leading-relaxed text-white/80 sm:text-xs">
            <p>
              Inforisen started in 2020 after our founder experienced overpriced panels,
              frequent scams, slow delivery, and poor refunds firsthand. So we built what
              the market was missing.
            </p>
            <p>
              Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across
              20+ countries, including the USA, UK, India, Thailand, Philippines, and
              Nigeria. We never ask for your password or bank details. Our Trade License is
              publicly listed, and every transaction runs through verified payment
              gateways.
            </p>
            <p>
              We exist because resellers, creators, and businesses deserve a panel they can
              actually trust.
            </p>
          </div>

          <Link href="/signup" className={`${orangeBtn} mt-7`}>
            <FiLock className="h-4 w-4" />
            Sign Up for Free
          </Link>
        </div>

        {/* Bitcoin with rings */}
        <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[380px]">
          {/* Faint grid fading out from the centre */}
          <div
            aria-hidden
            className="absolute -inset-[15%] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(circle,black_25%,transparent_65%)]"
          />

          {/* Rings, outer to inner */}
          <div className="absolute inset-0 rounded-full border border-[#FF7A1A]/35 shadow-[0_0_40px_rgba(255,106,0,0.08)]" />
          <div className="absolute inset-[9.5%] rounded-full border border-[#FF7A1A]/45 bg-[radial-gradient(circle,transparent_60%,rgba(255,106,0,0.05))]" />
          <div className="absolute inset-[16.5%] rounded-full border border-[#FF7A1A]/50 bg-[radial-gradient(circle,transparent_55%,rgba(255,106,0,0.06))]" />
          <div className="absolute inset-[22.5%] rounded-full border border-[#FF7A1A]/55" />

          {/* Coin */}
          <div className="absolute inset-[27.5%] flex items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#FF8A3D,#F26A0F_70%)] shadow-[0_0_60px_rgba(255,106,0,0.45)]">
            <FaBtc className="h-[58%] w-[58%] rotate-[14deg] text-white" />
          </div>

          {/* Curly arrows */}
          <LoopArrow className="-right-[4%] top-[2%] w-[16%]" />
          <LoopArrow className="-left-[2%] bottom-[2%] w-[16%] -scale-x-100 rotate-[20deg]" />
        </div>
      </div>
    </section>
  );
}