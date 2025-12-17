// components/Hero.tsx
import Image from "next/image";
import ServiceTag from "./shared/ServiceTag";
import { Search } from "lucide-react";

const popularServices = [
  "Landscapers",
  "Patio Layers",
  "Private Tutors",
  "Fence & Gate Installers",
  "Personal Trainers",
  "Tree Surgeons",
  "Architects",
  "Painter Decorators",
  "Airport Transfers",
  "Physics and Maths Tutors",
];

export default function Hero() {
  return (
    <section className="bg-localBlue text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 md:flex-row md:items-center md:py-16">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-localGanonBlue px-3 py-1 text-md text-localDark">
            <span className="font-semibold">Excellent</span>
            <Image
              src="/trustpilot-badge.png"
              alt="Trustpilot"
              width={120}
              height={100}
            />
          </div>

          <div className="relative">
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Find Local
              <br />
              Services.
              <br />
              <span className="text-slate-900">Fast.</span>
            </h1>
          </div>

          <p className="max-w-md text-sm md:text-base">
            Get instant quotes from local professionals.
          </p>

          <div className="relative max-w-2xs">
            <input
              type="text"
              placeholder="Search for a service"
              className="w-full rounded-full bg-white px-5 py-3 text-sm text-slate-900 shadow-xl shadow-localDark/65 outline-none placeholder:text-slate-400 font-medium focus:border-localDark focus:border"
            />

            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-localBlue" />
          </div>
        </div>

        <div className="flex-1 space-y-4 md:pl-8">
          <p className="mb-2 text-sm font-semibold tracking-wide">
            Popular Services:
          </p>
          <div className="flex flex-wrap gap-2">
            {popularServices.map((label) => (
              <ServiceTag key={label} label={label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
