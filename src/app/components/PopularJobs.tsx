// components/PopularJobs.tsx
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import JobCard from "./shared/JobCard";

const jobs = [
  { title: "Tree Surgeon", image: "/job-tree-surgeon.jpg" },
  { title: "Landscaper", image: "/job-landscaper.jpg" },
  { title: "Personal Trainer", image: "/job-personal-trainer.jpg" },
  { title: "Driveways", image: "/job-driveways.jpg" },
];

export default function PopularJobs() {
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    const len = jobs.length;
    setCurrent(((index % len) + len) % len);
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  return (
    <section className="bg-white py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Title + arrows */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold md:text-3xl">
            <span className="text-localBlue">Popular</span> jobs.
          </h2>

          <div className="flex items-center justify-end">
            <div className="flex h-10 w-[72px] items-center justify-between rounded-full bg-[#00B4FF] px-3 shadow-[0_10px_30px_rgba(15,23,42,0.18)]">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous"
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-700 hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next"
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-700 hover:bg-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {jobs.map((job) => (
              <div
                key={job.title}
                className="flex w-full justify-center flex-shrink-0 md:w-1/2 lg:w-1/3 xl:w-1/4"
              >
                <JobCard {...job} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-5 flex justify-center gap-2">
          {jobs.map((_, index) => {
            const isActive = index === current;
            return (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`rounded-full transition-all ${
                  isActive ? "h-2 w-6 bg-slate-900" : "h-2 w-2 bg-slate-300"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
