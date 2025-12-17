// components/layout/Header.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Search, User } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6 md:py-4">
        {/* Left: logo + nav (desktop) */}
        <div className="flex items-center justify-between gap-4 md:justify-start">
          <div className="flex items-center gap-2">
            <Image
              src="/localists-logo.png"
              alt="Localists"
              width={120}
              height={120}
              className="h-7 w-auto md:h-8"
              priority
            />
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 md:flex md:text-sm ">
            <button className="flex items-center gap-1">
              <span>Explore Our Services</span>
              <ChevronDown className="h-4 w-4 text-localBlue" />
            </button>
            <button className="flex items-center gap-1">
              <span>Advice</span>
              <ChevronDown className="h-4 w-4 text-localBlue" />
            </button>
          </nav>

          {/* Mobile actions: login / sign up  */}
          <div className="flex items-center gap-2 md:hidden">
            <Link href="#" className="text-xs font-medium text-slate-800">
              Login
            </Link>
            <Link
              href="#"
              className="rounded-full bg-localBlue px-3 py-1.5 text-xs font-semibold text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Search: full width on mobile, inline on desktop */}
        <div className="flex items-center justify-center md:justify-end">
          <div className="relative w-full max-w-xs md:max-w-sm">
            <input
              type="text"
              placeholder="Search for a service"
              className="w-full rounded-full border border-slate-200 px-4 py-2 pr-9 text-xs font-medium outline-none placeholder:text-slate-400 focus:border-localBlue md:text-sm"
            />
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-localBlue" />
          </div>

          {/* Desktop auth buttons */}
          <div className="ml-3 hidden items-center gap-3 md:flex">
            <Link href="#" className="text-sm font-medium text-slate-800">
              Login
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-localBlue px-5 py-1.5 text-sm font-semibold leading-none text-white shadow-sm"
            >
              <span className="flex h-6 items-center justify-center  ">
                <User className="h-4 w-4" strokeWidth={2.7} />
              </span>
              <span className="whitespace-nowrap">Sign Up</span>
            </Link>

          </div>
        </div>
      </div>
    </header>
  );
}
