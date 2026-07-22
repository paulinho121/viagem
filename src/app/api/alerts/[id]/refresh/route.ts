import { NextResponse } from "next/server";
import { refreshAlertPrice } from "@/lib/price-check";

export async function POST(_request: Request, ctx: RouteContext<"/api/alerts/[id]/refresh">) {
  const { id } = await ctx.params;

  try {
    const alert = await refreshAlertPrice(id);
    return NextResponse.json(alert);
  } catch (error) {
    console.error(`Failed to refresh price for alert ${id}:`, error);
    return NextResponse.json({ error: "Failed to fetch live price." }, { status: 502 });
  }
}
