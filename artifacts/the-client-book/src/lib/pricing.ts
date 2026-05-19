import { useQuery } from "@tanstack/react-query";

export interface Pricing {
  monthlyPrice: number;
  yearlyPrice: number;
  currency: string;
  updatedAt: string;
}

const FALLBACK: Pricing = {
  monthlyPrice: 12.99,
  yearlyPrice: 99,
  currency: "GBP",
  updatedAt: "",
};

const CURRENCY_SYMBOL: Record<string, string> = {
  GBP: "£",
  USD: "$",
  EUR: "€",
};

export function currencySymbol(code: string): string {
  return CURRENCY_SYMBOL[code] ?? code;
}

export function formatPrice(amount: number, currency: string): string {
  const sym = currencySymbol(currency);
  const value = Number.isInteger(amount) ? amount.toString() : amount.toFixed(2);
  return `${sym}${value}`;
}

async function fetchPricing(): Promise<Pricing> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/pricing`);
  if (!res.ok) throw new Error(`Failed to fetch pricing: ${res.status}`);
  const json = await res.json();
  const data = (json.data ?? json) as Pricing;
  return {
    monthlyPrice: Number(data.monthlyPrice),
    yearlyPrice: Number(data.yearlyPrice),
    currency: data.currency || "GBP",
    updatedAt: data.updatedAt ?? "",
  };
}

export function usePricing() {
  const q = useQuery({
    queryKey: ["pricing"],
    queryFn: fetchPricing,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
  return {
    pricing: q.data ?? FALLBACK,
    isLoading: q.isLoading,
    isError: q.isError,
  };
}
