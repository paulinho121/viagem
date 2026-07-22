const SERPAPI_URL = "https://serpapi.com/search.json";

interface SerpApiFlightResult {
  price: number;
}

interface SerpApiGoogleFlightsResponse {
  best_flights?: SerpApiFlightResult[];
  other_flights?: SerpApiFlightResult[];
  price_insights?: { lowest_price?: number };
  error?: string;
}

export interface FlightPriceQuote {
  price: number;
  currency: string;
}

function defaultDepartureDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().slice(0, 10);
}

export async function getCheapestFlightPrice(
  origin: string,
  destination: string,
  { departureDate = defaultDepartureDate(), currency = "BRL" }: { departureDate?: string; currency?: string } = {}
): Promise<FlightPriceQuote | null> {
  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey) throw new Error("SERPAPI_KEY is not set.");

  const params = new URLSearchParams({
    engine: "google_flights",
    departure_id: origin,
    arrival_id: destination,
    outbound_date: departureDate,
    type: "2", // one-way
    currency,
    hl: "pt-br",
    gl: "br",
    api_key: apiKey,
  });

  const res = await fetch(`${SERPAPI_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`SerpApi request failed with status ${res.status}`);
  }

  const data: SerpApiGoogleFlightsResponse = await res.json();
  if (data.error) {
    throw new Error(`SerpApi error: ${data.error}`);
  }

  const candidatePrices = [
    data.price_insights?.lowest_price,
    ...(data.best_flights ?? []).map((f) => f.price),
    ...(data.other_flights ?? []).map((f) => f.price),
  ].filter((price): price is number => typeof price === "number" && price > 0);

  if (candidatePrices.length === 0) return null;

  return { price: Math.min(...candidatePrices), currency };
}
