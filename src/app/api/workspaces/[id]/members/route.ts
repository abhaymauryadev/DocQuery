import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { AuthError, requireWorkspaceAccess } from "@/lib/rbac";
import { memberAddSchema } from "@/lib/validators";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { session } = await requireWorkspaceAccess(id, "OWNER");

    const parsed = memberAddSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 },
      );
    }

    const user = await db.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true, name: true, email: true },
    });
    if (!user) {
      return NextResponse.json(
        { error: "No DocQuery account exists for that email. Ask them to sign up first." },
        { status: 404 },
      );
    }

    const existing = await db.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId: id, userId: user.id } },
    });
    if (existing) {
      return NextResponse.json(
        { error: "That user is already a member." },
        { status: 409 },
      );
    }

    const member = await db.workspaceMember.create({
      data: { workspaceId: id, userId: user.id, role: parsed.data.role },
    });

    await db.auditLog.create({
      data: {
        workspaceId: id,
        actorId: session.user.id,
        action: "MEMBER_ADDED",
        targetType: "User",
        targetId: user.id,
        metadata: { role: parsed.data.role },
      },
    });

    return NextResponse.json(
      { id: member.id, name: user.name, email: user.email, role: member.role },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
