/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

/* Logo positions are percentages of the orbit area (measured from the Figma frame).
   Export each logo from Figma and save it in /public/payments/ with these names. */
const logos = [
  { name: "American Express", src: "/payments/amex.png", x: 23.5, y: 22 },
  { name: "Mastercard", src: "/payments/mastercard.png", x: 77.4, y: 22 },
  { name: "Rocket", src: "/payments/rocket.png", x: 49.8, y: 41 },
  { name: "bKash", src: "/payments/bkash.png", x: 33.9, y: 64 },
  { name: "Nagad", src: "/payments/nagad.png", x: 65.8, y: 65 },
  { name: "Visa", src: "/payments/visa.png", x: 11.6, y: 77 },
  { name: "Upay", src: "/payments/upay.png", x: 89.6, y: 77 },
  { name: "UnionPay", src: "/payments/unionpay.png", x: 49.8, y: 92 },
];

// Small white "comet" dots sitting on the orbits
const dots = [
  { x: 28, y: 29 },
  { x: 56.1, y: 38 },
  { x: 13.6, y: 46 },
  { x: 49.6, y: 65 },
  { x: 76.3, y: 57 },
  { x: 25.9, y: 85 },
  { x: 59.2, y: 90 },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

const orangeBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-5 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";

export default function Payments() {
  return (
    <section
      id="payment-methods"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20"
    >
      {/* Warm glow in the bottom-right corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#5A2E12]/50 blur-[120px]"
      />

      <div className="mx-auto max-w-[900px] px-5 sm:px-8">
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
            Payment Methods
          </span>
          <h2 className="mt-3 font-mono text-lg leading-snug sm:text-xl lg:text-[22px]">
            <span className="text-[#FF7A1A]">10+ Payment Methods Available</span>
            <br />
            For International User and Local Users
          </h2>
          <p className="mx-auto mt-4 max-w-[420px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK
            Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus,
            and MeghnaPlay — all accepted. Every transaction is verified through Pay Station
            and EPS gateways.
          </p>
          <div className="mt-6 flex justify-center">
            <Link href="/signup" className={orangeBtn}>
              Create An Account <FiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Orbits with payment logos */}
        <div className="relative mx-auto mt-8 aspect-[873/460] w-full sm:mt-6 sm:aspect-[873/300]">
          {/* Outer orbit */}
          <div
            aria-hidden
            className="absolute left-0 top-[10%] h-[87%] w-full rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(120,70,35,0.35)_0%,rgba(40,25,15,0.35)_55%,rgba(10,8,6,0.2)_100%)]"
          />
          {/* Middle orbit */}
          <div
            aria-hidden
            className="absolute left-[10%] top-[2%] h-[72%] w-[80%] rounded-[50%] border border-white/10 bg-[radial-gradient(ellipse_at_50%_40%,rgba(130,75,35,0.4)_0%,rgba(45,28,16,0.45)_60%,transparent_100%)]"
          />
          {/* Inner (dark top) orbit */}
          <div
            aria-hidden
            className="absolute left-[22.7%] top-0 h-[32%] w-[55%] rounded-[50%] border border-white/10 bg-[linear-gradient(to_bottom,#000_30%,rgba(40,25,15,0.6))]"
          />

          {dots.map((d, i) => (
            <span
              key={i}
              aria-hidden
              className="absolute h-1.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
            />
          ))}

          <ul>
            {logos.map((l) => (
              <li
                key={l.name}
                className="absolute flex h-[clamp(34px,6vw,52px)] w-[clamp(34px,6vw,52px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-white to-[#E4E4E4] shadow-[0_6px_20px_rgba(0,0,0,0.6),inset_0_-2px_4px_rgba(0,0,0,0.15)] ring-2 ring-white/40 transition hover:scale-110"
                style={{ left: `${l.x}%`, top: `${l.y}%` }}
              >
                <Image
                  src={l.src}
                  alt={l.name}
                  width={36}
                  height={36}
                  className="h-[62%] w-[62%] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}