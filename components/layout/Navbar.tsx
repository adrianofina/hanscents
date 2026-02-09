"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggleButton } from "@/components/theme/ThemeProvider";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/shop", label: "Shop" },
  { href: "/stories", label: "Stories" },
];

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`relative text-sm uppercase tracking-[0.2em] transition-colors duration-200 ${
        isActive ? "text-[color:var(--accent)]" : "text-[color:var(--text-secondary)]"
      } hover:text-[color:var(--accent)]`}
    >
      {label}
      {isActive && (
        <span className="absolute -bottom-1 left-0 h-px w-full bg-gradient-to-r from-[color:var(--accent)]/80 to-transparent" />
      )}
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[color-mix(in_srgb,var(--border)_80%,transparent)] bg-[color-mix(in_srgb,var(--bg-primary)_95%,transparent)]/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        {/* Logo */}
        <Link href="/" className="group relative inline-flex items-center gap-2">
          <div className="relative h-9 w-9 rounded-full bg-gradient-to-tr from-[color:var(--accent)] to-[color-mix(in_srgb,var(--bg-secondary)_90%,transparent)] shadow-md">
            <div className="absolute inset-[3px] rounded-full border border-[color-mix(in_srgb,var(--bg-primary)_70%,transparent)] opacity-70" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xs font-semibold tracking-[0.45em] text-[color:var(--text-secondary)]">
              HAN
            </span>
            <span className="text-lg font-semibold tracking-[0.3em] text-[color:var(--text-primary)]">
              SCENTS
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href} label={item.label} />
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Cart placeholder */}
          <button
            type="button"
            className="relative inline-flex h-9 items-center rounded-full border border-[color-mix(in_srgb,var(--border)_80%,transparent)] bg-[color:var(--bg-secondary)] px-3 text-xs uppercase tracking-[0.2em] text-[color:var(--text-secondary)] shadow-sm transition hover:shadow-md"
          >
            <span className="mr-2 h-5 w-5 rounded-full border border-[color:var(--accent)]" />
            Cart
            <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-[color:var(--accent)] text-[0.65rem] font-semibold text-[color:var(--bg-secondary)]">
              0
            </span>
          </button>

          <ThemeToggleButton />

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--border)_80%,transparent)] bg-[color:var(--bg-secondary)] text-[color:var(--text-primary)] shadow-sm md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <span className="flex h-3.5 w-4 flex-col justify-between">
              <span
                className={`h-[1.5px] w-full rounded-full bg-current transition-transform ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-[1.5px] w-full rounded-full bg-current transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-[1.5px] w-full rounded-full bg-current transition-transform ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile nav sheet */}
      {open && (
        <div className="border-t border-[color-mix(in_srgb,var(--border)_80%,transparent)] bg-[color-mix(in_srgb,var(--bg-primary)_97%,transparent)]/95 px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} label={item.label} />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

