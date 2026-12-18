import Image from "next/image";
import Link from "next/link";

export const metadata = {
  robots: { index: false, follow: true },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid flex-1 grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <aside className="hidden flex-col justify-between border-r border-rule bg-paper-3 p-12 lg:flex">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/favicon-96x96.png"
            alt=""
            width={32}
            height={32}
            className="flex-none rounded-[7px]"
          />
          <span className="text-xl font-medium tracking-tight text-ink">
            DocQuery
          </span>
        </Link>
        <div>
          <p className="max-w-[15ch] text-5xl font-medium leading-[1.04] tracking-[-0.03em] text-ink">
            Ask your documents. Get the exact sentence back.
          </p>
          <div className="mt-10 flex items-end gap-5 border-t border-rule pt-6">
            <span className="reading text-7xl text-cool">0.94</span>
            <span className="measured mb-2 text-sm text-muted">§12.3, p.14</span>
          </div>
        </div>
      </aside>
      <div className="flex items-center justify-center px-4 py-16">
        {children}
      </div>
    </div>
  );
}
