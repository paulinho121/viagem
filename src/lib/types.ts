export type AccentColor = "secondary" | "tertiary" | "primary";

export type PriceTrend = "down" | "up" | "flat";

export interface FareAlert {
  id: string;
  origin: string;
  destination: string;
  city: string;
  country: string;
  cabinLabel: string;
  accent: AccentColor;
  currentPrice: number;
  targetPrice: number;
  currency: string;
  trend: PriceTrend;
  isPriceHit: boolean;
  icon: string;
}

export interface Opportunity {
  id: string;
  title: string;
  airline: string;
  stops: string;
  cabinClass: string;
  originalPrice: number;
  currentPrice: number;
  discountPct: number;
  currency: string;
  imageFrom: string;
  imageTo: string;
}

export interface MarketIndex {
  value: number;
  changePct: number;
  sparklinePath: string;
  optimalWindowLabel: string;
}

export interface DataEngineStatus {
  sourcesConnected: number;
  sourcesTotal: number;
  latencyMs: number;
  isLive: boolean;
}

export interface User {
  name: string;
  avatarInitials: string;
}
