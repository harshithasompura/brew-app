import { Brew } from "@/types/brew";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function getBrews(params?: {
  roast?: string;
  taste?: string;
}): Promise<Brew[]> {
  const url = new URL(`${API_URL}/brews`);

  if (params?.roast) url.searchParams.set("roast", params.roast);
  if (params?.taste) url.searchParams.set("taste", params.taste);

  const res = await fetch(url.toString(), { cache: "no-store" });

  if (!res.ok) throw new Error("Failed to fetch brews");

  const data = await res.json();
  return data;
}

export async function getBrewByName(name: string): Promise<Brew> {
  const res = await fetch(`${API_URL}/brews/${encodeURIComponent(name)}`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`Brew "${name}" not found`);

  return res.json();
}