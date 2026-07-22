import { NextResponse } from "next/server";
import { AIRPORTS } from "@/lib/airports";
import { prisma } from "@/lib/db";
import { refreshAlertPrice } from "@/lib/price-check";

const ICONS = ["travel_explore", "airplane_ticket", "map", "flight", "public"];

export async function GET() {
  const alerts = await prisma.fareAlert.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(alerts);
}

export async function POST(request: Request) {
  const body = await request.json();
  const origin = String(body.origin ?? "").toUpperCase().slice(0, 3);
  const destination = String(body.destination ?? "").toUpperCase().slice(0, 3);
  const targetPrice = Number(body.targetPrice);

  if (!origin || !destination || !Number.isFinite(targetPrice) || targetPrice <= 0) {
    return NextResponse.json({ error: "Invalid origin, destination or targetPrice." }, { status: 400 });
  }

  const count = await prisma.fareAlert.count();
  const destinationAirport = AIRPORTS.find((a) => a.code === destination);

  const alert = await prisma.fareAlert.create({
    data: {
      origin,
      destination,
      city: destinationAirport?.city ?? destination,
      country: destinationAirport?.country ?? "",
      cabinLabel: "Monitorando",
      accent: "primary",
      currentPrice: targetPrice,
      targetPrice,
      currency: "R$",
      trend: "flat",
      isPriceHit: false,
      icon: ICONS[count % ICONS.length],
    },
  });

  try {
    const withLivePrice = await refreshAlertPrice(alert.id);
    return NextResponse.json(withLivePrice, { status: 201 });
  } catch (error) {
    console.error(`Failed to fetch live price for new alert ${alert.id}:`, error);
    return NextResponse.json(alert, { status: 201 });
  }
}
