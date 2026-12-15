import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { AuthError, requireWorkspaceAccess } from "@/lib/rbac";
import { memberUpdateSchema } from "@/lib/validators";

type Ctx = { params: Promise<{ id: string; memberId: string }> };

async function lastOwnerGuard(workspaceId: string, memberId: string) {
  const member = await db.workspaceMember.findFirst({
    where: { id: memberId, workspaceId },
  });
  if (!member) throw new AuthError("Member not found", 404);
  if (member.role === "OWNER") {
    const owners = await db.workspaceMember.count({
      where: { workspaceId, role: "OWNER" },
    });
    if (owners <= 1) {
      throw new AuthError("A workspace must keep at least one owner.", 400);
    }
  }
  return member;
}

export async function PATCH(request: Request, { params }: Ctx) {
  try {
    const { id, memberId } = await params;
    const { session } = await requireWorkspaceAccess(id, "OWNER");

    const parsed = memberUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }

    const member = await db.workspaceMember.findFirst({
      where: { id: memberId, workspaceId: id },
    });
    if (!member) throw new AuthError("Member not found", 404);
    if (member.role !== parsed.data.role) {
      if (member.role === "OWNER") await lastOwnerGuard(id, memberId);
      await db.workspaceMember.update({
        where: { id: memberId },
        data: { role: parsed.data.role },
      });
      await db.auditLog.create({
        data: {
          workspaceId: id,
          actorId: session.user.id,
          action: "MEMBER_ROLE_CHANGED",
          targetType: "User",
          targetId: member.userId,
          metadata: { from: member.role, to: parsed.data.role },
        },
      });
    }
    return NextResponse.json({ id: memberId, role: parsed.data.role });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Ctx) {
  try {
    const { id, memberId } = await params;
    const { session } = await requireWorkspaceAccess(id, "OWNER");

    const member = await lastOwnerGuard(id, memberId);
    await db.workspaceMember.delete({ where: { id: memberId } });
    await db.auditLog.create({
      data: {
        workspaceId: id,
        actorId: session.user.id,
        action: "MEMBER_REMOVED",
        targetType: "User",
        targetId: member.userId,
        metadata: { role: member.role },
      },
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
