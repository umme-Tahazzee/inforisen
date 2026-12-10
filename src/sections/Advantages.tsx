/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

type Advantage = {
  title: string;
  text: string;
  emoji: string; // shown until you add the Figma icon
  image?: string; // e.g. "/advantages/star.png" (exported 3D icon from Figma)
};

const advantages: Advantage[] = [
  {
    title: "High-Quality Engagements",
    emoji: "⭐",
    text: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    title: "Wide Range of Services",
    emoji: "📊",
    text: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    title: "User-Friendly Dashboard",
    emoji: "🚀",
    text: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    emoji: "💰",
    text: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    title: "10+ methods Payment Systems",
    emoji: "📲",
    text: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    title: "Orders start in 1 minute",
    emoji: "⏱️",
    text: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    emoji: "📞",
    text: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    title: "Refund Opportunity",
    emoji: "💸",
    text: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    title: "Country-Specific Services",
    emoji: "🌍",
    text: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
];

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

function AdvantageCard({ title, text, emoji, image, fromTop }: Advantage & { fromTop: boolean }) {
  return (
    <article
      className={`h-full rounded-xl border border-[#9A5A2C]/70 p-4 shadow-[0_10px_40px_rgba(0,0,0,0.45)] sm:p-5 ${
        fromTop
          ? "bg-[linear-gradient(180deg,#4A2A16_0%,#1A100A_45%,#050505_100%)]"
          : "bg-[linear-gradient(180deg,#050505_0%,#1A100A_50%,#4A2A16_100%)]"
      }`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#161616] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        {image ? (
          <Image src={image} alt="" width={30} height={30} className="h-[30px] w-[30px] object-contain" />
        ) : (
          <span className="text-2xl leading-none" aria-hidden>
            {emoji}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-base font-semibold leading-snug text-[#FF7A1A]">{title}</h3>
      <p className="mt-2 text-[11px] leading-relaxed text-white/80">{text}</p>
    </article>
  );
}

const orangeBtn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-6 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.55)] ring-1 ring-white/30 transition hover:brightness-110";

export default function Advantages() {
  return (
    <section
      id="advantages"
      className="relative isolate overflow-hidden bg-black py-16 text-white sm:py-20"
    >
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
            The key Power
          </span>
          <h2 className="mt-3 font-mono text-xl leading-snug sm:text-2xl">
            Advantages of Using{" "}
            <span className="text-[#FF7A1A]">Our Top SMM Panels Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[11px] leading-relaxed text-white/80 sm:text-xs">
            Every order you place on our premium SMM panel comes backed by quality delivery,
            competitive pricing, and support that keeps your campaigns running without
            interruption.
          </p>
        </div>

        {/* Grid with a big warm glow behind it */}
        <div className="relative mt-10">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(240,150,90,0.75)_0%,rgba(170,90,45,0.45)_30%,rgba(70,35,15,0.2)_55%,transparent_70%)] blur-2xl"
          />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {advantages.map((a, i) => (
              // Middle column fades from the top, side columns from the bottom (as in Figma)
              <AdvantageCard key={a.title} {...a} fromTop={i % 3 === 1} />
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/signup" className={orangeBtn}>
            Buy Now <FiArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}