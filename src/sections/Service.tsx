/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaLinkedinIn,
    FaXTwitter,
    FaTiktok,
    FaTelegram,
    FaSpotify,
    FaSoundcloud,
    FaThreads,
    FaDiscord,
    FaGlobe,
} from "react-icons/fa6";
import { SiShopee } from "react-icons/si";
import smm from '../app/img/smm-panel.png'

type Platform = {
    id: string;
    name: string;
    Icon: React.ComponentType<{ className?: string }>;
    iconBg: string; // background of the small round icon
   
    description: string;
};

// Until you export a picture for each tab, every tab uses the Facebook one.
const DEFAULT_IMAGE = { smm };

const defaultText = (name: string) =>
    `Use our ${name} SMM panel to grow your audience, boost engagement and build real momentum on ${name}. It's essential to choose a reputable and trustworthy provider that prioritizes security and follows best practices to keep your accounts safe.`;

const platforms = [
    {
        id: "facebook",
        name: "Facebook",
        Icon: FaFacebookF,
        iconBg: "bg-[#1877F2]",
        image: DEFAULT_IMAGE,
        description:
            "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    },
    {
        id:
            "instagram",
        name: "Instagram",
        Icon: FaInstagram,
        iconBg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
        image: DEFAULT_IMAGE,
        description: defaultText("Instagram")
    },
    { id: "youtube", name: "YouTube", Icon: FaYoutube, iconBg: "bg-[#FF0000]", image: DEFAULT_IMAGE, description: defaultText("YouTube") },
    { id: "linkedin", name: "LinkedIn", Icon: FaLinkedinIn, iconBg: "bg-[#0A66C2]", image: DEFAULT_IMAGE, description: defaultText("LinkedIn") },
    { id: "x", name: "X (Twitter)", Icon: FaXTwitter, iconBg: "bg-[#111] ring-1 ring-white/20", image: DEFAULT_IMAGE, description: defaultText("X (Twitter)") },
    { id: "tiktok", name: "TikTok", Icon: FaTiktok, iconBg: "bg-[#EDEDED] text-black", image: DEFAULT_IMAGE, description: defaultText("TikTok") },
    { id: "telegram", name: "Telegram", Icon: FaTelegram, iconBg: "bg-[#229ED9]", image: DEFAULT_IMAGE, description: defaultText("Telegram") },
    { id: "spotify", name: "Spotify", Icon: FaSpotify, iconBg: "bg-[#1DB954]", image: DEFAULT_IMAGE, description: defaultText("Spotify") },
    { id: "soundcloud", name: "Sound Cloud", Icon: FaSoundcloud, iconBg: "bg-[#FF5500]", image: DEFAULT_IMAGE, description: defaultText("SoundCloud") },
    { id: "threads", name: "Threads", Icon: FaThreads, iconBg: "bg-[#EDEDED] text-black", image: DEFAULT_IMAGE, description: defaultText("Threads") },
    { id: "discord", name: "Discord", Icon: FaDiscord, iconBg: "bg-[#5865F2]", image: DEFAULT_IMAGE, description: defaultText("Discord") },
    { id: "traffic", name: "Traffic", Icon: FaGlobe, iconBg: "bg-[#3B82F6]", image: DEFAULT_IMAGE, description: "Use our website traffic services to send real visitors to your site, improve your rankings and turn more visits into sales. It's essential to choose a reputable and trustworthy provider that delivers safe, high-quality traffic." },
    { id: "shopee", name: "Shopee", Icon: SiShopee, iconBg: "bg-[#EE4D2D]", image: DEFAULT_IMAGE, description: defaultText("Shopee") },
];

const orangeBtn =
    "inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] px-5 text-sm font-medium text-white shadow-[0_0_30px_rgba(255,106,0,0.5)] ring-1 ring-white/30 transition hover:brightness-110";

function Sparkle({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden className={`fill-white/80 ${className}`}>
            <path d="M12 0C12.6 6.6 17.4 11.4 24 12 17.4 12.6 12.6 17.4 12 24 11.4 17.4 6.6 12.6 0 12 6.6 11.4 11.4 6.6 12 0Z" />
        </svg>
    );
}

export default function Services() {
    const [activeId, setActiveId] = useState(platforms[0].id);
    const active = platforms.find((p) => p.id === activeId)!;

    const Tab = (p: Platform, span: string) => {
        const selected = p.id === activeId;
        return (
            <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={selected}
                aria-controls="services-panel"
                onClick={(e) => {
                    setActiveId(p.id);
                    // On phones, slide the tapped tab into view
                    e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                }}
                className={`flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-4 text-xs font-medium whitespace-nowrap transition lg:px-1.5 ${span} ${selected
                        ? "border-white/30 bg-gradient-to-b from-[#FF8A3D] to-[#FF6A00] text-white shadow-[0_0_26px_rgba(255,106,0,0.55)]"
                        : "border-[#6B4325] bg-black/20 text-white/90 hover:border-[#FF7A1A] hover:bg-[#FF7A1A]/10"
                    }`}
            >
                <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${p.iconBg.includes("text-") ? "" : "text-white"
                        } ${p.iconBg}`}
                >
                    <p.Icon className="h-2.5 w-2.5" />
                </span>
                {p.name}
            </button>
        );
    };

    return (
        <section
            id="services"
            className="relative isolate overflow-hidden bg-[#141414] py-16 text-white sm:py-20"
        >
            {/* Soft background texture */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)]"
            />

            <div className="mx-auto max-w-[880px] px-5 sm:px-8">
                {/* Heading */}
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1.5" aria-hidden>
                        <Sparkle className="h-2 w-2" />
                        <Sparkle className="h-3.5 w-3.5" />
                        <Sparkle className="h-2.5 w-2.5" />
                        <span className="h-1 w-1 rounded-full bg-white/60" />
                    </div>
                    <span className="mt-2 inline-block rounded-md border border-[#FF7A1A]/50 bg-[#2A1A10] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D]">
                        SMM Panel Services
                    </span>
                    <h2 className="mt-3 font-mono text-xl leading-snug sm:text-2xl lg:text-[26px]">
                        Our Affordable <span className="text-[#FF7A1A]">SMM Panel Services</span> for
                        Your Brand Success
                    </h2>
                    <p className="mx-auto mt-4 max-w-[460px] text-[11px] leading-relaxed text-white/75 sm:text-xs">
                        Our social media marketing panel services cover every major platform at prices
                        starting at $0.01. Resellers, creators, and businesses use our panel to grow
                        their follower base, increase engagement, and drive conversions without
                        overspending on social media marketing.
                    </p>
                </div>

                {/* Tabs */}
                {/* Phones: one swipeable row. Desktop: 6 tabs + 7 tabs, same total width
            (42-column grid: first row spans 7 columns each, second row 6 each). */}
                <div
                    role="tablist"
                    aria-label="Platforms"
                    className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-[repeat(42,minmax(0,1fr))] lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
                >
                    {platforms.map((p, i) => Tab(p, i < 6 ? "lg:col-span-7" : "lg:col-span-6"))}
                </div>

                {/* Active platform card */}
                <div
                    id="services-panel"
                    role="tabpanel"
                    aria-labelledby={`tab-${active.id}`}
                    className="mt-8 grid items-center gap-6 overflow-hidden rounded-2xl border border-[#5A3A25] bg-[#111]/80 p-6 md:grid-cols-[1.05fr_1fr] md:p-8"
                >
                    <div className="relative aspect-[4/3] w-full">
                        <Image
                            key={active.id}
                            src={smm}
                            alt={`${active.name} SMM services illustration`}
                            fill
                            sizes="(min-width: 768px) 420px, 100vw"
                            className="object-contain"
                        />
                    </div>

                    <div key={active.id}>
                        <h3 className="text-xl font-semibold text-[#FF7A1A] sm:text-[22px]">
                            Best SMM Panel for {active.name}
                        </h3>
                        <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                            {active.description}
                        </p>
                        <Link href={`/services/${active.id}`} className={`${orangeBtn} mt-6`}>
                            Our {active.name} Service <FiArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                <div className="mt-10 flex justify-center">
                    <Link href="/services" className={orangeBtn}>
                        View More Services &amp; Prices <FiArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}