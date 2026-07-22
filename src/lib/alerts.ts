import type { FareAlert as FareAlertRow } from "@/generated/prisma/client";
import type { FareAlert } from "./types";

export function toFareAlert(row: FareAlertRow): FareAlert {
  return {
    id: row.id,
    origin: row.origin,
    destination: row.destination,
    city: row.city,
    country: row.country,
    cabinLabel: row.cabinLabel,
    accent: row.accent as FareAlert["accent"],
    currentPrice: row.currentPrice,
    targetPrice: row.targetPrice,
    currency: row.currency,
    trend: row.trend as FareAlert["trend"],
    isPriceHit: row.isPriceHit,
    icon: row.icon,
  };
}
