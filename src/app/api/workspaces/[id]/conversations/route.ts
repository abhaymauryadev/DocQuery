import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { AuthError, requireWorkspaceAccess } from "@/lib/rbac";
import { conversationCreateSchema } from "@/lib/validators";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { session } = await requireWorkspaceAccess(id);

    const conversations = await db.conversation.findMany({
      where: {
        workspaceId: id,
        createdById: session.user.id,
        messages: { some: {} },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        createdAt: true,
        messages: {
          where: { role: "USER" },
          orderBy: { createdAt: "asc" },
          take: 1,
          select: { content: true },
        },
      },
    });

    // The first question names the chat; stored titles are generic on older rows.
    return NextResponse.json(
      conversations.map((c) => ({
        id: c.id,
        createdAt: c.createdAt,
        title: c.messages[0]?.content ?? "Conversation",
      })),
    );
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const { session } = await requireWorkspaceAccess(id);

    const body = await request.json().catch(() => ({}));
    const parsed = conversationCreateSchema.safeParse(body);

    const conversation = await db.conversation.create({
      data: {
        workspaceId: id,
        title: parsed.success && parsed.data.title ? parsed.data.title : "New conversation",
        createdById: session.user.id,
      },
    });

    return NextResponse.json(conversation, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
