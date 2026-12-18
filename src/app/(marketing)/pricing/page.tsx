const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata = {
  title: "Pricing",
  description: "DocQuery is free during early access: unlimited workspaces, PDF, DOCX and TXT support, sentence-level citations and Markdown export. No credit card.",
  alternates: { canonical: `${baseUrl}/pricing` },
};

export default function PricingPage() {
  return (
    <div className="container grid grid-cols-1 items-center gap-12 py-16 lg:min-h-[68svh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-16">
      <div>
        <h1 className="text-5xl lg:text-6xl">Pricing</h1>
        <p className="mt-6 max-w-[40ch] text-lg text-ink-2">
          DocQuery is free during early access. Upload, ask, and cite. No
          credit card required.
        </p>
      </div>
      <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2">
        <div className="border-b border-rule p-8">
          <p className="reading text-8xl">$0</p>
          <p className="mt-3 text-muted">per month, early access</p>
        </div>
        <ul className="m-0 list-none divide-y divide-rule p-0 text-ink-2">
          <li className="px-8 py-4">Unlimited workspaces</li>
          <li className="px-8 py-4">PDF, DOCX, and TXT support</li>
          <li className="px-8 py-4">Sentence-level citations</li>
          <li className="px-8 py-4">Markdown export</li>
        </ul>
      </div>
    </div>
  );
}
