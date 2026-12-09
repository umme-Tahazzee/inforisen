"use client";

import { body, display } from "@/app/font";
import Link from "next/link";
import { useState } from "react";
import { FiUser, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";


const links = [
  { label: "Home", href: "/" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#api" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  return (
    <header className={`${body.className} sticky top-0 z-50 bg-black/90 backdrop-blur`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          className={`${display.className} text-2xl font-bold tracking-tight text-white`}
        >
          Inforisen
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="text-sm text-white/85 transition hover:text-[#FF7A1A]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link
            href="/signup"
            className="hidden items-center gap-1.5 text-sm text-white/90 transition hover:text-[#FF7A1A] sm:flex"
          >
            <FiUser className="h-4 w-4" />
            Sign Up
          </Link>

          {/* Theme toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={dark}
            aria-label="Toggle theme"
            onClick={() => setDark((d) => !d)}
            className="relative h-7 w-14 rounded-full bg-gradient-to-r from-[#FFA04D] to-[#FF6A00] p-1 shadow-[0_0_14px_rgba(255,106,0,0.5)]"
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#FF6A00] transition-transform duration-300 ${
                dark ? "translate-x-7" : "translate-x-0"
              }`}
            >
              {dark ? <FiSun className="h-3 w-3" /> : <FiMoon className="h-3 w-3" />}
            </span>
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((o) => !o)}
            className="text-white md:hidden"
          >
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-black md:hidden">
          <ul className="flex flex-col px-5 py-3">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-sm text-white/85 hover:text-[#FF7A1A]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/signup"
                className="flex items-center gap-1.5 py-2.5 text-sm text-white/90"
              >
                <FiUser className="h-4 w-4" /> Sign Up
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}