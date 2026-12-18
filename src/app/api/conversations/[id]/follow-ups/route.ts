import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { AuthError, requireWorkspaceAccess } from "@/lib/rbac";
import { generateFollowUps } from "@/server/rag";
import { rateLimit } from "@/lib/api";

// Separate from the messages route so the answer is not held back by a second
// model call.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const rateLimited = rateLimit(request as never, "follow-ups", 20, 60_000);
    if (rateLimited) return rateLimited;

    const { id } = await params;
    const conversation = await db.conversation.findUnique({
      where: { id },
      include: { messages: { orderBy: { createdAt: "desc" }, take: 2 } },
    });

    if (!conversation) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }

    const { session } = await requireWorkspaceAccess(conversation.workspaceId);

    if (conversation.createdById !== session.user.id) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }

    const [answer, question] = conversation.messages;
    const followUps =
      answer?.role === "ASSISTANT" &&
      question?.role === "USER" &&
      answer.confidence !== "NOT_FOUND"
        ? await generateFollowUps(question.content, answer.content)
        : [];

    return NextResponse.json({ followUps });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error(error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
