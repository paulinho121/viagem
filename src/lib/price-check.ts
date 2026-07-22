import { formatPrice } from "./format";
import { prisma } from "./db";
import { sendPriceHitPush } from "./push";
import { getCheapestFlightPrice } from "./serpapi";
import type { FareAlert } from "@/generated/prisma/client";

export async function refreshAlertPrice(alertId: string): Promise<FareAlert> {
  const alert = await prisma.fareAlert.findUniqueOrThrow({ where: { id: alertId } });

  const quote = await getCheapestFlightPrice(alert.origin, alert.destination, { currency: "BRL" });
  if (!quote) return alert;

  const trend = quote.price < alert.currentPrice ? "down" : quote.price > alert.currentPrice ? "up" : "flat";
  const isPriceHit = quote.price <= alert.targetPrice;
  const justHit = isPriceHit && !alert.isPriceHit;

  const [updated] = await prisma.$transaction([
    prisma.fareAlert.update({
      where: { id: alertId },
      data: { currentPrice: quote.price, trend, isPriceHit },
    }),
    prisma.priceHistoryEntry.create({
      data: { alertId, price: quote.price },
    }),
  ]);

  if (justHit) {
    await sendPriceHitPush({
      title: `Price hit: ${alert.origin} → ${alert.destination}`,
      body: `Now ${formatPrice(quote.price, alert.currency)}, at or below your target of ${formatPrice(alert.targetPrice, alert.currency)}.`,
      url: "/",
    });
  }

  return updated;
}
