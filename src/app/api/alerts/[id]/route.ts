import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function DELETE(_request: Request, ctx: RouteContext<"/api/alerts/[id]">) {
  const { id } = await ctx.params;
  await prisma.fareAlert.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
