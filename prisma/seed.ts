import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const count = await prisma.fareAlert.count();
  if (count > 0) {
    console.log(`Skipping seed: ${count} alert(s) already in the database.`);
    return;
  }

  await prisma.fareAlert.createMany({
    data: [
      {
        origin: "GRU",
        destination: "LIS",
        city: "Lisboa",
        country: "Portugal",
        cabinLabel: "Executiva",
        accent: "secondary",
        currentPrice: 4200,
        targetPrice: 3800,
        currency: "R$",
        trend: "down",
        isPriceHit: false,
        icon: "travel_explore",
      },
      {
        origin: "JFK",
        destination: "HND",
        city: "Tóquio",
        country: "Japão",
        cabinLabel: "Preço Atingido",
        accent: "tertiary",
        currentPrice: 5150,
        targetPrice: 5200,
        currency: "R$",
        trend: "flat",
        isPriceHit: true,
        icon: "airplane_ticket",
      },
      {
        origin: "LHR",
        destination: "DXB",
        city: "Dubai",
        country: "EAU",
        cabinLabel: "Econômica+",
        accent: "primary",
        currentPrice: 3100,
        targetPrice: 2800,
        currency: "R$",
        trend: "flat",
        isPriceHit: false,
        icon: "map",
      },
    ],
  });

  console.log("Seeded 3 fare alerts.");
}

main().finally(() => prisma.$disconnect());
