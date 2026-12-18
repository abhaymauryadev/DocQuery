import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DocQuery",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  description:
    "Ask questions about your PDF, DOCX and text files and get answers cited down to the sentence.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

const resourceLinks = [
  { label: "Documentation", href: "/docs/getting-started" },
];

function LogoMark() {
  return (
    <Image
      src="/favicon-96x96.png"
      alt=""
      width={32}
      height={32}
      className="flex-none rounded-[7px]"
    />
  );
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="border-b border-rule">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-xl font-medium tracking-tight text-ink">
              DocQuery
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
            <Link href="/features" className="hover:text-ink">
              Product
            </Link>
            <Link href="/pricing" className="hover:text-ink">
              Pricing
            </Link>
            <Link href="/docs/getting-started" className="hover:text-ink">
              Docs
            </Link>
            <Link href="/login" className="text-ink hover:text-accent">
              Log in
            </Link>
            <Button asChild>
              <Link href="/signup">Start free</Link>
            </Button>
          </nav>
          <Button variant="ghost" size="sm" className="md:hidden" asChild>
            <Link href="/signup">Start free</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-rule bg-paper-3">
        <div className="container pb-8 pt-16">
          <div className="mb-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
            <div>
              <Link href="/" className="mb-4 flex items-center gap-2.5">
                <LogoMark />
                <span className="text-xl font-medium text-ink">
                  DocQuery
                </span>
              </Link>
              <p className="max-w-72 text-sm leading-relaxed text-muted">
                A precision research tool for querying your own documents, with
                the exact sentence, every time.
              </p>
            </div>
            <FooterColumn title="Product" links={productLinks} />
            <FooterColumn title="Resources" links={resourceLinks} />
          </div>
          <div className="flex flex-col items-start gap-3 border-t border-rule pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>DocQuery © {new Date().getFullYear()}</span>
            <span>All systems operational</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="mb-4 text-sm font-medium text-ink-2">{title}</div>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-sm text-muted hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
