import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaThreads,
  FaTelegram,
} from "react-icons/fa6";

const socials = [
  { name: "Facebook", href: "https://facebook.com", Icon: FaFacebookF, color: "text-[#1877F2]" },
  { name: "Instagram", href: "https://instagram.com", Icon: FaInstagram, color: "text-[#E1306C]" },
  { name: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn, color: "text-[#2D8CFF]" },
  { name: "X (Twitter)", href: "https://x.com", Icon: FaXTwitter, color: "text-white" },
  { name: "Threads", href: "https://threads.net", Icon: FaThreads, color: "text-white" },
  { name: "Telegram", href: "https://t.me", Icon: FaTelegram, color: "text-[#29A9EB]" },
];

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "API", href: "/api" },
      { label: "Payment Method", href: "/add-funds" },
      { label: "Blog", href: "/blog" },
      { label: "Tutorial Video", href: "/tutorials" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "/services/facebook" },
      { label: "Youtube SMM Channel", href: "/services/youtube" },
      { label: "TikTok SMM Channel", href: "/services/tiktok" },
      { label: "X(Twitter) SMM Channel", href: "/services/x" },
      { label: "Telegram SMM Channel", href: "/services/telegram" },
      { label: "Spotify SMM Channel", href: "/services/spotify" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "/smm-panel-bd" },
      { label: "SMM Panel UK", href: "/smm-panel-uk" },
      { label: "SMM Panel India", href: "/smm-panel-india" },
      { label: "SMM Panel Indonesia", href: "/smm-panel-indonesia" },
      { label: "SMM Panel Thailand", href: "/smm-panel-thailand" },
      { label: "SMM Panel Pakistan", href: "/smm-panel-pakistan" },
    ],
  },
];

const heading = "text-xs font-semibold text-[#FF7A1A] sm:text-[13px]";
const linkCls = "text-[11px] text-white/80 transition hover:text-[#FF7A1A]";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-black text-white">
      {/* Warm haze rising from the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(140,80,40,0.45),transparent_70%)]"
      />

      <div className="mx-auto max-w-[1000px] px-5 pt-16 sm:px-8 sm:pt-20">
        {/* Top row */}
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="text-4xl font-semibold tracking-tight text-transparent [-webkit-text-stroke:1px_#C8732F] sm:text-[40px]"
            >
              Inforisen
            </Link>
            <p className="mt-2 max-w-[280px] text-[10.5px] leading-relaxed text-white/80">
              We are the World&apos;s best and cheapest wholesale SMM Panel services provider.
              All of our panels are cost-effective and genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className={heading}>Follow Us On Social Media</p>
            <ul className="mt-3 flex gap-2">
              {socials.map(({ name, href, Icon, color }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-[26px] w-[26px] items-center justify-center rounded-md border border-[#8A5530] bg-[#1A1716] transition hover:border-[#FF7A1A] hover:bg-[#2A1E16]"
                  >
                    <Icon className={`h-3 w-3 ${color}`} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden className="mt-6 h-px bg-[#FF7A1A]/40" />

        {/* Link columns */}
        <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-[1.5fr_1fr_1fr_1.3fr_1.1fr]">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <p className={heading}>Address</p>
            <address className="mt-3 text-[11px] not-italic leading-relaxed text-white/80">
              Daffodil Smart City, Birulia, Savar,
              <br />
              Dhaka-1216, Bangladesh
            </address>
            <p className={`${heading} mt-4`}>Email</p>
            <a href="mailto:info@dummy.com" className={`${linkCls} mt-3 inline-block`}>
              info@dummy.com
            </a>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className={heading}>{col.title}</p>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 text-[10px] text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License
            (TRAD/CHTG/001212/2025)
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FF7A1A]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FF7A1A]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Big glowing word on a striped light "floor" */}
      <div aria-hidden className="relative mt-10 h-[clamp(140px,24vw,230px)] select-none">
        <p className="absolute inset-x-0 top-0 text-center text-[clamp(72px,19vw,220px)] font-semibold leading-none tracking-tight text-transparent [-webkit-text-stroke:2px_#D9A25C] [filter:drop-shadow(0_0_6px_rgba(255,170,90,0.55))] [mask-image:linear-gradient(to_bottom,black_45%,rgba(0,0,0,0.35)_75%)]">
          Inforisen
        </p>

        {/* Horizontal stripes */}
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_15px,rgba(255,255,255,0.16)_15px,rgba(255,255,255,0.16)_17px)] [mask-image:linear-gradient(to_bottom,black,rgba(0,0,0,0.5))]" />

        {/* Light burst */}
        <div className="absolute bottom-[-30%] left-1/2 h-[90%] w-[min(520px,70vw)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9)_0%,rgba(255,220,180,0.45)_25%,rgba(200,120,60,0.2)_50%,transparent_70%)] blur-md" />
        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#8A4A20]/40 to-transparent" />
      </div>
    </footer>
  );
}