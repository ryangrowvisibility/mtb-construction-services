"use client";
import { useState } from "react";

const faqs = [
  {
    q: "What areas do MTB Construction Services serve?",
    a: "MTB serves Brampton and the broader GTA including Toronto, Mississauga, Etobicoke, and surrounding communities. Call to confirm your area is covered.",
  },
  {
    q: "What types of painting do you offer?",
    a: "Full interior and exterior painting for residential properties — including basement painting, complete home interiors, ceilings, trim, and accent walls. The team handles surface preparation and drywall inspection as part of the process.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Contact MTB to schedule a walkthrough and receive a clear, itemized quote. No obligation and no hidden charges.",
  },
  {
    q: "What makes MTB different from other painters?",
    a: "The team is known for perfectionist attention to detail — they catch and fix issues proactively, before the client even notices. No shortcuts on prep, no leaving problems for the client to find later.",
  },
  {
    q: "Do you handle drywall repair before painting?",
    a: "Yes. Surface preparation, drywall inspection, and repair are part of the MTB process. A flawless paint job starts with a flawless surface — that's taken seriously on every project.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing is based on scope, surface area, and prep required. Clients consistently describe MTB's pricing as considerate and fair. You'll receive a clear quote before work begins.",
  },
  {
    q: "How long does a typical painting project take?",
    a: "Timeline depends on scope. A basement or single floor typically takes 1-3 days. A full home refresh takes longer depending on the number of rooms and surfaces. MTB will give you a timeline estimate as part of the quote.",
  },
];

export default function MTBFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      {faqs.map((item, i) => (
        <div
          key={i}
          style={{ borderBottom: "1px solid var(--border-mid)" }}
        >
          <button
            className="w-full flex items-start justify-between gap-4 py-5 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span
              className="text-base font-semibold"
              style={{
                color: open === i ? "var(--red)" : "var(--ink)",
                fontFamily: "var(--font-familjen)",
              }}
            >
              {item.q}
            </span>
            <span
              className="flex-shrink-0 mt-1 text-xl font-light transition-transform duration-300"
              style={{
                color: "var(--red)",
                transform: open === i ? "rotate(45deg)" : "none",
              }}
            >
              +
            </span>
          </button>
          {open === i && (
            <div className="pb-5">
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ink-muted)" }}
              >
                {item.a}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
