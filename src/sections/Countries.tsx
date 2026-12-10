type Country = { title: string; text: string };

const countries: Country[] = [
  {
    title: "Best SMM Panel in the USA",
    text: "YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
  },
  {
    title: "Best SMM Panel in India",
    text: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    title: "Best SMM Panel in Bangladesh",
    text: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
  },
  {
    title: "Best SMM Panel in the UK",
    text: "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
  },
];

/* ---------- Flags (simple SVGs) ---------- */
function FlagUSA() {
  return (
    <svg viewBox="0 0 190 100" className="h-full w-full">
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} y={(i * 100) / 13} width="190" height={100 / 13} fill={i % 2 ? "#fff" : "#B22234"} />
      ))}
      <rect width="76" height="53.85" fill="#3C3B6E" />
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: r % 2 ? 5 : 6 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={6.3 + c * 12.6 + (r % 2 ? 6.3 : 0)} cy={5.4 + r * 5.4} r="1.8" fill="#fff" />
        )),
      )}
    </svg>
  );
}
function FlagIndia() {
  return (
    <svg viewBox="0 0 60 40" className="h-full w-full">
      <rect width="60" height="13.34" fill="#FF9933" />
      <rect y="13.33" width="60" height="13.34" fill="#fff" />
      <rect y="26.66" width="60" height="13.34" fill="#138808" />
      <circle cx="30" cy="20" r="5" fill="none" stroke="#000080" strokeWidth="1" />
      <circle cx="30" cy="20" r="1" fill="#000080" />
    </svg>
  );
}
function FlagBangladesh() {
  return (
    <svg viewBox="0 0 60 36" className="h-full w-full">
      <rect width="60" height="36" fill="#006A4E" />
      <circle cx="27" cy="18" r="12" fill="#F42A41" />
    </svg>
  );
}
function FlagEngland() {
  return (
    <svg viewBox="0 0 60 36" className="h-full w-full">
      <rect width="60" height="36" fill="#fff" />
      <rect x="25" width="10" height="36" fill="#CE1124" />
      <rect y="13" width="60" height="10" fill="#CE1124" />
    </svg>
  );
}

const flags = [
  { name: "USA", Flag: FlagUSA },
  { name: "India", Flag: FlagIndia },
  { name: "Bangladesh", Flag: FlagBangladesh },
  { name: "UK (England)", Flag: FlagEngland },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: <explanation>
<svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

/* ---------- One timeline item ---------- */
function CountryItem({ title, text, side, index }: Country & { side: "left" | "right"; index: number }) {
  const left = side === "left";
  return (
    <div
      className={`relative md:flex md:h-[176px] md:items-center ${
        left ? "md:col-start-1" : "md:col-start-2"
      } ${index > 0 ? "md:-mt-[58px]" : ""}`}
      style={{ gridRow: index + 1 }}
    >
      {/* Orange bracket (desktop) — wraps the side facing the timeline and fades out */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 hidden w-[80%] border-y-2 border-[#C8732F] md:block ${
          left
            ? "right-0 rounded-r-2xl border-r-2 [mask-image:linear-gradient(to_left,black_55%,transparent)]"
            : "left-0 rounded-l-2xl border-l-2 [mask-image:linear-gradient(to_right,black_55%,transparent)]"
        }`}
      />

      {/* Dashed connector + dot on the centre line (desktop) */}
      <span
        aria-hidden
        className={`absolute top-1/2 hidden w-10 border-t border-dashed border-[#FF7A1A]/70 md:block ${
          left ? "-right-10" : "-left-10"
        }`}
      />
      <span
        aria-hidden
        className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-[#FF7A1A] shadow-[0_0_10px_rgba(255,122,26,0.7)] md:block ${
          left ? "-right-10 translate-x-1/2" : "-left-10 -translate-x-1/2"
        }`}
      />

      {/* Card */}
      <div
        className={`relative w-full rounded-lg border border-white/15 border-l-2 border-l-[#C8732F] bg-gradient-to-br from-[#1E1B19] to-[#121110] px-5 py-4 md:border-l md:border-l-white/15 ${
          left ? "md:mr-3" : "md:ml-3"
        }`}
      >
        <h3 className="text-sm font-semibold text-[#FF7A1A]">{title}</h3>
        <p className="mt-2 text-[11px] leading-relaxed text-white/80 md:text-[10.5px]">{text}</p>
      </div>
    </div>
  );
}

export default function Countries() {
  return (
    <section
      id="countries"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20"
    >
      {/* Warm edge glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-48 top-0 -z-10 h-[520px] w-[380px] rounded-full bg-[#6A3414]/50 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[460px] w-[460px] rounded-full bg-[#6A3414]/45 blur-[120px]"
      />

      <div className="mx-auto max-w-[880px] px-5 sm:px-8">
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
            SMM Panel Provider
          </span>
          <h2 className="mt-3 font-mono text-xl leading-snug sm:text-2xl">
            Best SMM Panel Provider <span className="text-[#FF7A1A]">By Countries</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[420px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
            The best SMM panel provider by country varies based on specific needs and
            preferences, but several stand out in key regions
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-12 grid gap-5 md:grid-cols-2 md:gap-x-20 md:gap-y-0">
          {/* Centre line (desktop), from the first dot to the last */}
          <span
            aria-hidden
            className="absolute left-1/2 top-[88px] bottom-[88px] hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#C9B26E] via-[#E08A3C] to-[#FF7A1A] md:block"
          />
          {countries.map((c, i) => (
            <CountryItem key={c.title} {...c} index={i} side={i % 2 === 0 ? "left" : "right"} />
          ))}
        </div>

        {/* Summary box with flags */}
        <div className="mx-auto mt-14 max-w-[440px] rounded-xl bg-[#171513] px-6 py-5 text-center shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <p className="text-[10.5px] leading-relaxed text-white/85">
            These providers excel in their respective countries by offering tailored
            solutions, understanding local dynamics, and delivering results that meet the
            unique needs of businesses and individuals in the{" "}
            <span className="text-[#FF7A1A]">UK, USA, India, and Bangladesh.</span>
          </p>
          <ul className="mt-4 flex justify-center gap-2.5">
            {flags.map(({ name, Flag }) => (
              <li
                key={name}
                title={name}
                className="h-8 w-12 overflow-hidden rounded-[3px] ring-1 ring-white/20"
              >
                <Flag />
                <span className="sr-only">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}