/* PIN code → city, state and post-office areas, from India Post's public lookup (api.postalpincode.in).
   Results are cached for the session; a failed or slow lookup simply leaves the fields for the user to type. */
export type PinInfo = { city: string; state: string; areas: string[] };
const cache = new Map<string, PinInfo | null>();

export async function lookupPin(pin: string, signal?: AbortSignal): Promise<PinInfo | null> {
  if (!/^[1-9]\d{5}$/.test(pin)) return null;
  if (cache.has(pin)) return cache.get(pin)!;
  const ctl = new AbortController();
  const stop = setTimeout(() => ctl.abort(), 6000);
  signal?.addEventListener("abort", () => ctl.abort());
  try {
    const r = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal: ctl.signal });
    const j = (await r.json()) as { Status: string; PostOffice: { Name: string; District: string; State: string; Block?: string }[] | null }[];
    const po = j?.[0]?.Status === "Success" ? j[0].PostOffice ?? [] : [];
    const info = po.length ? { city: po[0].District, state: po[0].State, areas: [...new Set(po.map((p) => p.Name))].slice(0, 8) } : null;
    cache.set(pin, info);
    return info;
  } catch {
    return null;
  } finally {
    clearTimeout(stop);
  }
}
