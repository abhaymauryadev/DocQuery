import { Ruler, Gauge, Command as CommandIcon, BarChart3 } from "lucide-react";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata = {
  title: "Features — DocQuery",
  description:
    "Sentence-level citations, confidence scoring, and honest not found answers. See how DocQuery differs from a summarizer.",
  alternates: { canonical: `${baseUrl}/features` },
};

const sections = [
  {
    num: "01",
    icon: Ruler,
    title: "The Trace Rail",
    description:
      "Every answer includes a visual citation rail. Hover ticks to preview source snippets, click to jump to the exact sentence in your document.",
    demo: (
      <div className="flex gap-4 rounded-[var(--radius-card)] border border-rule bg-paper-3 p-5">
        <span aria-hidden className="w-0.5 flex-none rounded-[1px] bg-cool" />
        <p className="text-ink">
          The revised policy takes effect Q3
          <sup className="measured ml-0.5 text-xs text-cool">[1]</sup> and
          applies to all field teams
          <sup className="measured ml-0.5 text-xs text-cool">[2]</sup>.
        </p>
      </div>
    ),
  },
  {
    num: "02",
    icon: Gauge,
    title: "Confidence badges",
    description:
      "High, Medium, or Not found, computed from retrieval similarity, not the model's self-assessment.",
    demo: (
      <div className="rounded-[var(--radius-card)] border border-rule bg-paper-3 p-8">
        <div className="flex items-end justify-between gap-6">
          <span className="reading text-6xl text-cool">0.94</span>
          <span className="mb-1.5 rounded-[4px] border border-rule-2 bg-ok-soft px-2 py-0.5 text-xs font-medium text-ok">
            High confidence
          </span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-[2px] bg-rule">
          <div className="h-full w-[94%] origin-left rounded-[2px] bg-cool" />
        </div>
      </div>
    ),
  },
  {
    num: "03",
    icon: CommandIcon,
    title: "Command palette",
    description:
      (
      <>
        Press{" "}
        <CommandIcon className="inline h-3.5 w-3.5 align-[-2px]" />
        <span className="sr-only">Command </span>K to jump to any workspace,
        document, or start a new chat. Full keyboard navigation throughout.
      </>
    ),
    demo: (
      <div className="flex items-center gap-3 rounded-[var(--radius-card)] border border-rule bg-paper-3 px-4 py-3.5">
        <span className="text-sm text-muted">
          Jump to workspace, document, or new chat…
        </span>
        <kbd className="measured ml-auto inline-flex items-center gap-0.5 rounded-[4px] border border-rule-2 px-1.5 py-0.5 text-xs text-ink-2">
          <CommandIcon className="h-3 w-3" />
          <span className="sr-only">Command </span>
          K
        </kbd>
      </div>
    ),
  },
  {
    num: "04",
    icon: BarChart3,
    title: "Export & analytics",
    description:
      "Export conversations as Markdown with citations intact. Track docs indexed, queries, response times, and confidence over time.",
    demo: (
      <div
        aria-hidden
        className="flex h-28 items-end gap-1.5 rounded-[var(--radius-card)] border border-rule bg-paper-3 p-4"
      >
        {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
          <div
            key={i}
            className="w-full rounded-t-[2px] bg-cool/70"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    ),
  },
];

export default function FeaturesPage() {
  const [lead, ...rest] = sections;
  return (
    <div>
      <section className="container grid grid-cols-1 items-center gap-12 py-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16 lg:py-16">
        <div>
          <h1 className="mb-6 max-w-[16ch] text-4xl lg:text-6xl">
            Built to answer with evidence, not confidence alone
          </h1>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink-2">
            DocQuery differs from a summarizer at every step, from how it cites
            sources to how it tells you when it doesn&apos;t know.
          </p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-8 lg:p-10">
          <lead.icon className="mb-5 h-5 w-5 text-muted" strokeWidth={1.75} />
          <h2 className="mb-3 text-3xl">{lead.title}</h2>
          <p className="mb-8 text-muted">{lead.description}</p>
          {lead.demo}
        </div>
      </section>

      <section className="container border-t border-rule py-16 lg:py-24">
        <ol className="m-0 list-none space-y-14 border-l border-rule-2 p-0 pl-6 lg:space-y-20 lg:pl-10">
          {rest.map((s) => (
            <li
              key={s.num}
              className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
            >
              <div>
                <s.icon className="mb-4 h-5 w-5 text-muted" strokeWidth={1.75} />
                <h2 className="mb-3 text-3xl">{s.title}</h2>
                <p className="text-muted">{s.description}</p>
              </div>
              {s.demo}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
