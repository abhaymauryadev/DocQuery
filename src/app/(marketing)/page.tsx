import Link from "next/link";
import {
  FileText,
  Gauge,
  ListChecks,
  Lock,
  Ruler,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";
import { FaqAccordion } from "@/components/marketing/faq-accordion";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata = {
  title: { absolute: "DocQuery — Ask your documents, get sentence-level answers" },
  description:
    "Upload PDFs, DOCX, or text files and get answers with exact citations — down to the sentence. No hallucinated guesses.",
  alternates: { canonical: baseUrl },
  openGraph: {
    title: "DocQuery — Ask your documents, get sentence-level answers",
    description:
      "Upload PDFs, DOCX, or text files and get answers with exact citations.",
    url: baseUrl,
    siteName: "DocQuery",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DocQuery — sentence-level document answers",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocQuery — Ask your documents, get sentence-level answers",
    description:
      "Upload PDFs, DOCX, or text files and get answers with exact citations.",
    images: ["/opengraph-image"],
  },
};

const features = [
  {
    icon: ListChecks,
    title: "Sentence-level citations",
    description: "Jump to the exact line, every time.",
  },
  {
    icon: Gauge,
    title: "Calibrated confidence",
    description: "Know when to trust and when to check.",
  },
  {
    icon: TriangleAlert,
    title: "Honest “not found”",
    description: "No invented answers, ever.",
  },
  {
    icon: Ruler,
    title: "The Trace Rail",
    description: "Every source, one hover away.",
  },
  {
    icon: FileText,
    title: "Any document",
    description: "PDF, DOCX, and TXT.",
  },
  {
    icon: Lock,
    title: "Private by default",
    description: "Your files never train shared models.",
  },
];

export default function HomePage() {
  return (
    <div>
      <section className="container grid grid-cols-1 items-center gap-12 py-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-16">
        <div>
          <h1 className="mb-6 max-w-[14ch] text-5xl lg:text-[64px]">
            Ask your documents. Get the exact sentence back.
          </h1>
          <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-ink-2">
            DocQuery answers from your own files and shows you the precise
            sentence it came from, with a confidence score. When your documents
            don&apos;t support an answer, it says so instead of guessing.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="/signup">Start free</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/features">See how it works</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted">
            No credit card. 500 pages free.
          </p>
        </div>

        <div className="min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-rule bg-paper-2">
          <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3.5">
            <span className="measured truncate text-sm text-muted">
              acme-msa-2026.pdf
            </span>
            <span className="rounded-[4px] border border-rule-2 bg-ok-soft px-2 py-0.5 text-xs font-medium text-ok">
              High confidence
            </span>
          </div>
          <div className="border-b border-rule px-5 py-5">
            <p className="mb-1.5 text-sm font-medium text-accent">Question</p>
            <p className="text-ink">
              What&apos;s the termination notice period?
            </p>
          </div>
          <div className="border-b border-rule px-5 py-5">
            <p className="mb-1.5 text-sm font-medium text-muted">Answer</p>
            <p className="text-lg leading-snug text-ink">
              Either party may terminate this agreement with{" "}
              <span className="rounded-[3px] bg-cool-soft px-1 text-cool">
                60 days
              </span>{" "}
              written notice
              <sup className="measured ml-0.5 text-xs text-cool">[1]</sup>.
            </p>
          </div>
          <div className="grid grid-cols-[auto_1fr] items-end gap-x-8 gap-y-3 bg-paper-3 px-7 py-6">
            <span className="reading text-[56px] text-cool">0.94</span>
            <div className="flex flex-wrap justify-end gap-x-5 gap-y-1 pb-1.5 text-sm text-muted">
              <span className="measured">§12.3</span>
              <span className="measured">p.14</span>
            </div>
            <div className="col-span-2 h-1 overflow-hidden rounded-[2px] bg-rule">
              <div className="h-full w-[94%] origin-left rounded-[2px] bg-cool" />
            </div>
          </div>
        </div>
      </section>

      <section className="container border-t border-rule py-20 lg:py-28">
        <h2 className="visually-hidden">How DocQuery answers</h2>
        <ol className="m-0 list-none space-y-12 border-l border-rule-2 p-0 pl-6 lg:space-y-16 lg:pl-10">
          <li className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h3 className="mb-2 text-2xl">Precision citations</h3>
              <p className="text-muted">
                Every claim links to the exact sentence in your source, not
                just the document.
              </p>
            </div>
            <div className="flex gap-4 rounded-[var(--radius-card)] border border-rule bg-paper-2 p-5">
              <span aria-hidden className="w-0.5 flex-none rounded-[1px] bg-cool" />
              <p className="text-ink">
                The revised policy takes effect Q3
                <sup className="measured ml-0.5 text-xs text-cool">[1]</sup> and
                applies to all field teams
                <sup className="measured ml-0.5 text-xs text-cool">[2]</sup>.
              </p>
            </div>
          </li>
          <li className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h3 className="mb-2 text-2xl">Confidence scoring</h3>
              <p className="text-muted">
                A calibrated score on every answer, so you know when to trust
                it and when to check.
              </p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-rule bg-paper-3 p-8">
              <div className="flex items-end justify-between gap-6">
                <span className="reading text-7xl text-cool">0.94</span>
                <span className="mb-2 rounded-[4px] border border-rule-2 bg-ok-soft px-2 py-0.5 text-xs font-medium text-ok">
                  High confidence
                </span>
              </div>
              <div className="mt-4 h-1 overflow-hidden rounded-[2px] bg-rule">
                <div className="h-full w-[94%] origin-left rounded-[2px] bg-cool" />
              </div>
            </div>
          </li>
          <li className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h3 className="mb-2 text-2xl">Honest answers</h3>
              <p className="text-muted">
                If the documents don&apos;t support a confident answer,
                DocQuery tells you. No invention.
              </p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-rule bg-bad-soft p-5">
              <p className="mb-1.5 text-sm font-medium text-bad">
                Not found in your documents
              </p>
              <p className="text-ink-2">
                Nothing in the indexed sources addresses 2025 headcount. Try
                rephrasing or add a source.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="container border-t border-rule py-20 lg:py-28">
        <h2 className="mb-10 max-w-[18ch] text-4xl lg:text-5xl">
          Read with precision
        </h2>
        <div className="panels grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="p-6 lg:p-8">
              <f.icon className="mb-5 h-5 w-5 text-muted" strokeWidth={1.75} />
              <h3 className="mb-1.5 text-lg">{f.title}</h3>
              <p className="text-sm text-muted">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container border-t border-rule py-20 lg:py-28">
        <TestimonialCarousel />
      </section>

      <section className="border-t border-rule bg-paper-3 py-20 lg:py-28">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <h2 className="text-4xl">Questions, answered</h2>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
