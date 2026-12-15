import Link from "next/link";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata = {
  title: "Getting Started — DocQuery Docs",
  description:
    "Set up a workspace, upload your first document, and ask your first question in under two minutes.",
  alternates: { canonical: `${baseUrl}/docs/getting-started` },
};

const steps = [
  {
    title: "Create an account",
    body: "Sign up with email or continue with Google/GitHub.",
  },
  {
    title: "Create a workspace",
    body: "A folder for related documents like a project or case file.",
  },
  {
    title: "Upload documents",
    body: "PDF, DOCX, or TXT. Wait for the status to show Ready.",
  },
  {
    title: "Ask a question",
    body: "Get a streamed answer with citations you can click through to the source sentence.",
  },
];

export default function GettingStartedPage() {
  return (
    <div className="container max-w-4xl py-16 lg:py-24">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="mx-2">/</span>
        <span>Docs</span>
        <span className="mx-2">/</span>
        <span className="text-ink">Getting Started</span>
      </nav>
      <h1 className="text-5xl">Getting Started</h1>
      <ol className="m-0 mt-12 list-none space-y-10 border-l border-rule-2 p-0 pl-8">
        {steps.map((step, i) => (
          <li key={step.title}>
            <p className="measured mb-1 text-sm text-cool">Step {i + 1}</p>
            <h2 className="mb-1.5 text-2xl">{step.title}</h2>
            <p className="text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12">
        <Link
          href="/signup"
          className="font-medium text-accent underline decoration-rule-2 hover:decoration-accent"
        >
          Get started now
        </Link>
      </p>
    </div>
  );
}
