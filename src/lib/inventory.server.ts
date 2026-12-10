import { colors, inventoryKey, models } from "@/lib/catalog";

const keys = ["titan", "ghost"].flatMap((slug) =>
  models.flatMap((model) => colors.map(({ name }) => inventoryKey(slug, model, name))),
);

type Session = { id: string; payment_status: string; metadata?: Record<string, string> | null };

export async function readPaidInventory(key: string): Promise<Record<string, number>> {
  const sold: Record<string, number> = {};
  const query = new URLSearchParams({ limit: "100", status: "complete" });
  const signal = AbortSignal.timeout(8000);
  const seen = new Set<string>();
  for (;;) {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions?${query}`, {
      headers: { Authorization: `Bearer ${key}` },
      signal,
    });
    if (!response.ok) throw new Error("Could not read inventory from Stripe");
    const page = (await response.json()) as { data: Session[]; has_more: boolean };
    for (const session of page.data) {
      if (seen.has(session.id)) continue;
      seen.add(session.id);
      if (session.payment_status !== "paid") continue;
      for (const sku of keys) {
        const qty = Number(session.metadata?.[sku]);
        if (Number.isSafeInteger(qty) && qty > 0) sold[sku] = (sold[sku] ?? 0) + qty;
      }
    }
    if (!page.has_more) return sold;
    const next = page.data.at(-1)?.id;
    if (!next || next === query.get("starting_after")) throw new Error("Invalid Stripe inventory page");
    query.set("starting_after", next);
  }
}
