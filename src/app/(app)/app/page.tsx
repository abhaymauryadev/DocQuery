import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus, FolderOpen } from "lucide-react";
import { DashboardPalette } from "@/components/dashboard/dashboard-palette";

export default async function AppDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const memberships = await db.workspaceMember.findMany({
    where: {
      userId: session.user.id,
      workspace: { deletedAt: null },
    },
    include: {
      workspace: {
        include: {
          _count: { select: { documents: { where: { deletedAt: null } } } },
        },
      },
    },
    orderBy: { workspace: { createdAt: "desc" } },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-medium text-ink">
          Your workspaces
        </h1>
        <div className="flex items-center gap-2">
          <DashboardPalette
            workspaces={memberships.map((m) => ({
              id: m.workspace.id,
              name: m.workspace.name,
            }))}
          />
          <Button asChild>
            <Link href="/app/new">
              <Plus className="h-4 w-4" />
              New workspace
            </Link>
          </Button>
        </div>
      </div>

      {memberships.length === 0 ? (
        <div className="mt-12 rounded-[var(--radius-card)] border border-dashed border-rule-2 p-12 text-center">
          <FolderOpen className="mx-auto h-12 w-12 text-faint" />
          <p className="mt-4 text-graphite">
            No workspaces yet. Create one to upload your first document.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/app/new">Create workspace</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {memberships.map((m) => (
            <Link
              key={m.workspace.id}
              href={`/workspace/${m.workspace.id}`}
              className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-6 transition-colors duration-200 hover:border-accent"
            >
              <h2 className="font-medium text-ink">{m.workspace.name}</h2>
              <p className="mt-1 text-xs text-muted">
                {m.workspace._count.documents} documents, {m.role.toLowerCase()}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
