import type { DataEngineStatus, FareAlert, MarketIndex, Opportunity, User } from "./types";

/**
 * Mock data layer. Shapes mirror what a real flight-price API
 * (e.g. Amadeus, Kiwi, Skyscanner) would return, so swapping this
 * module for a real `fetch` call later is a drop-in replacement.
 */

export const currentUser: User = {
  name: "Alex",
  avatarInitials: "A",
};

export const fareAlerts: FareAlert[] = [
  {
    id: "gru-lis",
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
    id: "jfk-hnd",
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
    id: "lhr-dxb",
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
];

export const opportunities: Opportunity[] = [
  {
    id: "paris-express",
    title: "Oferta Expressa para Paris",
    airline: "Air France",
    stops: "Direto",
    cabinClass: "Executiva",
    originalPrice: 8400,
    currentPrice: 4872,
    discountPct: 42,
    currency: "R$",
    imageFrom: "#1e3a5f",
    imageTo: "#0a192f",
  },
  {
    id: "tokyo-sakura",
    title: "Rota Sakura para Tóquio",
    airline: "ANA",
    stops: "1 parada",
    cabinClass: "Econômica",
    originalPrice: 7200,
    currentPrice: 5400,
    discountPct: 25,
    currency: "R$",
    imageFrom: "#3a1e5f",
    imageTo: "#0a192f",
  },
];

export const marketIndex: MarketIndex = {
  value: 8.4,
  changePct: 1.2,
  sparklinePath: "M0 25 Q 10 20, 20 22 T 40 10 T 60 15 T 80 5 T 100 2",
  optimalWindowLabel: "Próximas 48h",
};

export const dataEngineStatus: DataEngineStatus = {
  sourcesConnected: 24,
  sourcesTotal: 24,
  latencyMs: 142,
  isLive: true,
};
