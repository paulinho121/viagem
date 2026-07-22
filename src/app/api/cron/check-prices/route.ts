import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { refreshAlertPrice } from "@/lib/price-check";

export const maxDuration = 60;

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const alerts = await prisma.fareAlert.findMany({ select: { id: true, origin: true, destination: true } });

  const results = [];
  for (const { id, origin, destination } of alerts) {
    try {
      const updated = await refreshAlertPrice(id);
      results.push({ id, route: `${origin}-${destination}`, ok: true, isPriceHit: updated.isPriceHit });
    } catch (error) {
      console.error(`Cron: failed to refresh alert ${id} (${origin}-${destination}):`, error);
      results.push({ id, route: `${origin}-${destination}`, ok: false });
    }
  }

  return NextResponse.json({ checkedAt: new Date().toISOString(), total: results.length, results });
}
