"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How precise are the citations?",
    a: "Every claim links to the exact sentence in your source document, not just the file or the page, so you can verify a fact in a single click.",
  },
  {
    q: "What happens when the answer isn't in my documents?",
    a: "DocQuery tells you plainly instead of guessing. You get a calm “not found” notice with the confidence score and a suggestion to rephrase or add a source.",
  },
  {
    q: "Which file types can I upload?",
    a: "PDF, DOCX, TXT, CSV, and XLSX, up to 100 MB each. Files are indexed sentence by sentence as they process.",
  },
  {
    q: "Is my data private?",
    a: "Your documents stay in your workspace and are never used to train shared models. You can delete everything at any time from Settings.",
  },
  {
    q: "What is the Trace Rail?",
    a: "A thin ruler beside every answer with one tick per citation. Hover a tick to preview the exact source sentence without leaving the chat.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border-t border-rule">
      {faqs.map((f, i) => {
        const open = openIndex === i;
        return (
          <div key={f.q} className="border-b border-rule">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-5 px-1 py-3 text-left"
            >
              <span className="text-lg font-medium text-ink">{f.q}</span>
              <span
                aria-hidden
                className="w-5 flex-none text-center text-xl leading-none text-accent"
              >
                {open ? "–" : "+"}
              </span>
            </button>
            {open ? (
              <div className="max-w-[60ch] px-1 pb-6 text-base leading-relaxed text-muted">
                {f.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
