/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import {
  LuUsers,
  LuCog,
  LuUsersRound,
  LuClipboardList,
  LuPackageCheck,
  LuTicket,
} from "react-icons/lu";

type Stat = {
  label: string;
  value: string;
  Icon: React.ComponentType<{ className?: string }>;
  glow: "left" | "right";
};

const stats: Stat[] = [
  { label: "Total Active Users", value: "13,485", Icon: LuUsers, glow: "right" },
  { label: "Total Services", value: "4,298", Icon: LuCog, glow: "left" },
  { label: "Total Users", value: "13,590", Icon: LuUsersRound, glow: "right" },
  { label: "Total Orders", value: "13,90,199", Icon: LuClipboardList, glow: "left" },
  { label: "Total Completed Orders", value: "11,09,869", Icon: LuPackageCheck, glow: "right" },
  { label: "Total Ticket", value: "10,561", Icon: LuTicket, glow: "left" },
];

/* 4-point sparkle used as background decoration */
 function Sparkle({ className = "" }: { className?: string }) {
   return (
     <svg
       viewBox="0 0 24 24"
       aria-hidden
       className={`pointer-events-none absolute 
        fill-[#C8662A] ${className}`}
     >
       <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
     </svg>
   );
 }

function StatCard({ label, value, Icon, glow }: Stat) {
  return (
    <div
      className={`relative flex h-[130px] w-[calc(50%-8px)] flex-col items-center justify-center overflow-hidden rounded-xl border border-[#4A3426] text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.5)] sm:h-[150px] lg:w-[calc(25%-15px)] ${
        glow === "right"
          ? "bg-[linear-gradient(150deg,#2A2726_55%,#3A2A20_75%,#D0600F_100%)]"
          : "bg-[linear-gradient(210deg,#2A2726_55%,#3A2A20_75%,#D0600F_100%)]"
      }`}
    >
      <Icon className="h-8 w-8 text-[#FF7A1A] sm:h-9 sm:w-9" />
      <p className="mt-3 text-[11px] text-white/80 sm:text-xs">{label}</p>
      <p className="mt-1 text-xl font-semibold text-[#FF7A1A] sm:text-2xl">{value}</p>
    </div>
  );
}

const orangeBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-6 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";

export default function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20">
      {/* Side light beams */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-56 top-[58%] -z-10 h-[460px] w-[520px] -translate-y-1/2 rounded-[50%] bg-[#C8611F]/70 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-56 top-[58%] -z-10 h-[460px] w-[520px] -translate-y-1/2 rounded-[50%] bg-[#C8611F]/70 blur-[110px]"
      />

      {/* Sparkles */}
      <Sparkle className="left-[52%] top-[1%] h-3 w-3" />
      <Sparkle className="hidden md:block left-[12%] top-[6%] h-3 w-3" />
      <Sparkle className="hidden md:block left-[6%] top-[26%] h-4 w-4" />
      <Sparkle className="hidden md:block left-[25%] top-[23%] h-9 w-9" />
      <Sparkle className="hidden md:block left-[38%] top-[14%] h-4 w-4" />
      <Sparkle className="hidden md:block left-[74%] top-[13%] h-3 w-3 opacity-70" />
      <Sparkle className="right-[6%] top-[7%] h-3 w-3" />

      <div className="mx-auto max-w-[880px] px-5 sm:px-8">
        {/* Top row */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <span className="inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
              Global Leader in SMM
            </span>
            <h2 className="mt-3 font-mono text-2xl font-bold text-[#FF7A1A] sm:text-[26px]">
              #1 Global Growth Platform
            </h2>
            <p className="mt-2 max-w-sm font-mono text-lg leading-snug text-white sm:text-xl">
              Join us today, and let&apos;s take your social media expertise to the next
              level!
            </p>
          </div>

          <div className="md:pt-4">
            <p className="text-xs leading-relaxed text-white/80 sm:text-[13px]">
              We started as a wholesale SMM panel built for resellers. We grew into a
              platform trusted by creators, agencies, and brands across 20+ countries,
              with one dashboard, fast delivery, and pricing that actually leaves room for
              profit.
            </p>

            {/* Button with a small pointer tail */}
            <div className="relative mt-5 inline-block">
              <Link href="#contact" className={orangeBtn}>
                Get In Touch <FiArrowUpRight className="h-4 w-4" />
              </Link>
              <span
                aria-hidden
                className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#FF6A00]"
              />
            </div>
          </div>
        </div>

        {/* Stat cards: 4 on the first row, 2 centered below */}
        <div className="mt-20 flex flex-wrap justify-center gap-4 sm:mt-28 lg:gap-5">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Link href="#pricing" className={`${orangeBtn} min-w-[175px]`}>
            Starting Prices <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}