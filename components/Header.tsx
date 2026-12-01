"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    {
      label: "Find a Room",
      href: "/search",
      icon: "⌕",
    },
    {
      label: "Reservations",
      href: "/reserve",
      icon: "▣",
    },
    {
      label: "My Activities",
      href: "/activity",
      icon: "≡",
    },
    {
      label: "Information & Help",
      href: "/help",
      icon: "ⓘ",
    },
    {
      label: "Profile",
      href: "/profile",
      icon: "♙",
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#ddd5c7] bg-[#f8f4ea]">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-6 px-6">

        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
        >
          <span className="text-lg font-bold tracking-tight text-[#1f3d32]">
            LOKA
          </span>

          <span className="hidden flex-col gap-0.5 text-[10px] font-medium leading-none tracking-widest text-[#81796d] sm:flex">
            <span>LIBRARY STUDY ROOMS</span>
            <span>RESERVATION SYSTEM</span>
          </span>
        </Link>
        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 transition ${
                  isActive
                    ? "bg-[#1f3d32] font-medium text-white"
                    : "text-[#555950] hover:bg-[#eee8dc]"
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-gray-700 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? "×" : "☰"}
        </button>

      </div>

      <nav
        id="mobile-navigation"
        className={`${isMenuOpen ? "block" : "hidden"} border-t border-[#ddd5c7] px-4 py-3 md:hidden`}
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-[#1f3d32] font-medium text-white"
                    : "text-[#555950] hover:bg-[#eee8dc]"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}