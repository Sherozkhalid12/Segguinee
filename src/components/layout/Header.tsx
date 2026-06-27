"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/constants";
import { mainNavigation, type NavItem } from "@/lib/navigation";

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="flex items-center gap-1 px-3 py-6 text-sm font-medium text-[#444] transition-colors hover:text-[#d20505]"
        aria-expanded={open}
      >
        {item.label}
        <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {open && item.children && (
        <ul className="absolute left-0 top-full z-50 min-w-[260px] border border-gray-100 bg-[#f2f2f2] py-2 shadow-lg">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href!}
                className="block px-4 py-2 text-sm text-[#656565] transition-colors hover:bg-[#d20505] hover:text-white"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3 py-3">
          <Image
            src={SITE.logo}
            alt={SITE.name}
            width={60}
            height={60}
            className="h-14 w-auto"
            priority
          />
          <div className="hidden sm:block">
            <p className="text-lg font-bold leading-tight text-[#d20505]">{SITE.name}</p>
            <p className="text-xs text-gray-500">{SITE.tagline}</p>
          </div>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center">
            {mainNavigation.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href!}
                    className="block px-3 py-6 text-sm font-medium text-[#444] transition-colors hover:text-[#d20505]"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-gray-200 bg-white lg:hidden">
          <ul className="px-4 py-2">
            {mainNavigation.map((item) =>
              item.children ? (
                item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href!}
                      className="block border-b border-gray-100 py-3 text-sm text-[#444]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href!}
                    className="block border-b border-gray-100 py-3 text-sm text-[#444]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
