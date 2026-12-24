// ONOMARK API client — same public contract as the ONOMARK SDKs.
// POST {gateway}/v1/trademarks/search with the user's own key in the
// x-api-key header. Every successful response carries the envelope
// { data, credits_charged, balance_after, latency_ms }.

export const GATEWAY =
  "https://nqnqpbusjrsartwjfznu.supabase.co/functions/v1/onomark-gateway";

export type Verdict = "conflict" | "high_risk" | "review" | "clear";

export interface TrademarkMatch {
  country: "US" | "CA";
  denominacion: string;
  titular: string | null;
  clases: unknown;
  estado_registro: string | null;
  similitud: number | null;
}

export interface TrademarkResult {
  query: string;
  countries: string[];
  verdict: Verdict;
  matches: TrademarkMatch[];
  explanation: string;
  total_matches: number;
  truncated: boolean;
}

export interface Envelope<T> {
  data: T;
  credits_charged: number;
  balance_after: number;
  latency_ms: number;
}

export class OnomarkError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, detail?: string) {
    super(detail || code);
    this.status = status;
    this.code = code;
  }
}

export async function searchTrademarks(
  apiKey: string,
  name: string,
  countries: ("US" | "CA")[],
): Promise<Envelope<TrademarkResult>> {
  let res: Response;
  try {
    res = await fetch(`${GATEWAY}/v1/trademarks/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({ name, countries, limit: 10 }),
    });
  } catch {
    throw new OnomarkError(0, "network_error", "The ONOMARK API could not be reached.");
  }
  let body: any = null;
  try {
    body = await res.json();
  } catch {
    /* handled below */
  }
  if (!res.ok || !body || !body.data) {
    throw new OnomarkError(
      res.status,
      (body && body.error) || "unknown_error",
      body && body.detail ? body.detail : undefined,
    );
  }
  return body as Envelope<TrademarkResult>;
}
