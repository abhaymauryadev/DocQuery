"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "The citation opens to the exact sentence. I stopped second-guessing whether the answer was really in the file.",
    name: "Renata Klein",
    role: "Litigation partner",
  },
  {
    quote:
      "The honest ‘not found’ is the feature. It tells me when the documents are silent instead of inventing something plausible.",
    name: "Theo Marsh",
    role: "Research lead",
  },
  {
    quote:
      "The confidence score changed how my team reviews. High answers move fast; flagged ones get a human read.",
    name: "Amara Wolff",
    role: "Compliance director",
  },
  {
    quote:
      "Onboarding a new matter used to mean days of reading. Now I ask and verify in an afternoon, source by source.",
    name: "Daniel Osei",
    role: "Knowledge manager",
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);
  const current = testimonials[index];

  return (
    <div className="panels lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex flex-col justify-between gap-10 p-8 lg:p-10">
        <h2>Trusted by careful readers</h2>
        <div role="group" aria-label="Testimonials" className="flex flex-col gap-1">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => go(i)}
              className={`flex items-baseline justify-between gap-4 rounded-[var(--radius-pill)] border px-3 py-2.5 text-left text-sm transition-colors duration-200 ${
                i === index
                  ? "border-rule-2 bg-cool-soft text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <span className="font-medium">{t.name}</span>
              <span className="text-xs text-muted">{t.role}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(index - 1)}
            className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] border border-rule-2 bg-paper-2 text-lg text-ink hover:border-accent"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(index + 1)}
            className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] border border-rule-2 bg-paper-2 text-lg text-ink hover:border-accent"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
      <figure className="flex flex-col justify-between gap-10 bg-paper-3 p-8 lg:p-12" aria-live="polite">
        <blockquote className="m-0 text-balance text-2xl leading-snug text-ink lg:text-[32px]">
          &ldquo;{current.quote}&rdquo;
        </blockquote>
        <figcaption className="text-sm text-muted">
          <span className="font-medium text-accent">{current.name}</span>
          <span className="ml-3">{current.role}</span>
        </figcaption>
      </figure>
    </div>
  );
}
