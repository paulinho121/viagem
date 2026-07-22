export interface Airport {
  code: string;
  city: string;
  country: string;
}

export const AIRPORTS: Airport[] = [
  { code: "GRU", city: "São Paulo (Guarulhos)", country: "Brasil" },
  { code: "CGH", city: "São Paulo (Congonhas)", country: "Brasil" },
  { code: "VCP", city: "Campinas (Viracopos)", country: "Brasil" },
  { code: "GIG", city: "Rio de Janeiro (Galeão)", country: "Brasil" },
  { code: "SDU", city: "Rio de Janeiro (Santos Dumont)", country: "Brasil" },
  { code: "BSB", city: "Brasília", country: "Brasil" },
  { code: "CNF", city: "Belo Horizonte (Confins)", country: "Brasil" },
  { code: "POA", city: "Porto Alegre", country: "Brasil" },
  { code: "CWB", city: "Curitiba", country: "Brasil" },
  { code: "FLN", city: "Florianópolis", country: "Brasil" },
  { code: "SSA", city: "Salvador", country: "Brasil" },
  { code: "REC", city: "Recife", country: "Brasil" },
  { code: "FOR", city: "Fortaleza", country: "Brasil" },
  { code: "BEL", city: "Belém", country: "Brasil" },
  { code: "MAO", city: "Manaus", country: "Brasil" },
  { code: "NAT", city: "Natal", country: "Brasil" },
  { code: "MCZ", city: "Maceió", country: "Brasil" },
  { code: "GYN", city: "Goiânia", country: "Brasil" },
  { code: "CGB", city: "Cuiabá", country: "Brasil" },
  { code: "VIX", city: "Vitória", country: "Brasil" },
  { code: "JPA", city: "João Pessoa", country: "Brasil" },
  { code: "THE", city: "Teresina", country: "Brasil" },
  { code: "SLZ", city: "São Luís", country: "Brasil" },
  { code: "IGU", city: "Foz do Iguaçu", country: "Brasil" },
  { code: "LIS", city: "Lisboa", country: "Portugal" },
  { code: "OPO", city: "Porto", country: "Portugal" },
  { code: "MAD", city: "Madri", country: "Espanha" },
  { code: "BCN", city: "Barcelona", country: "Espanha" },
  { code: "CDG", city: "Paris", country: "França" },
  { code: "LHR", city: "Londres (Heathrow)", country: "Reino Unido" },
  { code: "FCO", city: "Roma", country: "Itália" },
  { code: "AMS", city: "Amsterdã", country: "Holanda" },
  { code: "FRA", city: "Frankfurt", country: "Alemanha" },
  { code: "JFK", city: "Nova York (JFK)", country: "EUA" },
  { code: "EWR", city: "Nova York (Newark)", country: "EUA" },
  { code: "MIA", city: "Miami", country: "EUA" },
  { code: "LAX", city: "Los Angeles", country: "EUA" },
  { code: "ORD", city: "Chicago", country: "EUA" },
  { code: "YYZ", city: "Toronto", country: "Canadá" },
  { code: "MEX", city: "Cidade do México", country: "México" },
  { code: "BOG", city: "Bogotá", country: "Colômbia" },
  { code: "SCL", city: "Santiago", country: "Chile" },
  { code: "EZE", city: "Buenos Aires", country: "Argentina" },
  { code: "DXB", city: "Dubai", country: "Emirados Árabes" },
  { code: "DOH", city: "Doha", country: "Catar" },
  { code: "HND", city: "Tóquio (Haneda)", country: "Japão" },
  { code: "NRT", city: "Tóquio (Narita)", country: "Japão" },
  { code: "ICN", city: "Seul", country: "Coreia do Sul" },
  { code: "SIN", city: "Cingapura", country: "Cingapura" },
  { code: "SYD", city: "Sydney", country: "Austrália" },
  { code: "JNB", city: "Joanesburgo", country: "África do Sul" },
];

export function airportCity(code: string): string {
  return AIRPORTS.find((a) => a.code === code)?.city ?? code;
}

export function googleFlightsUrl(origin: string, destination: string): string {
  const query = `Flights from ${airportCity(origin)} to ${airportCity(destination)}`;
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(query)}`;
}

export function searchAirports(query: string): Airport[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const byCode = AIRPORTS.filter((a) => a.code.toLowerCase().startsWith(q));
  const byCity = AIRPORTS.filter(
    (a) => !byCode.includes(a) && a.city.toLowerCase().includes(q)
  );

  return [...byCode, ...byCity];
}
