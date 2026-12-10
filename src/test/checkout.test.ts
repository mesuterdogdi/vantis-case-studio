import { afterEach, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    handler: (handler: unknown) => handler,
    inputValidator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));
vi.mock("@tanstack/react-start/server", () => ({
  getRequestHeader: () => "http://localhost:8080",
}));

import { createCheckout } from "@/lib/checkout.functions";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("uses the supplied $15.99 Ghost price ID and subtotal for shipping", async () => {
  vi.stubEnv("STRIPE_SECRET_KEY", "test-placeholder");
  const fetchMock = vi.fn().mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: [], has_more: false }),
  }).mockResolvedValue({
    ok: true,
    json: async () => ({ url: "https://checkout.stripe.com/test-placeholder" }),
  });
  vi.stubGlobal("fetch", fetchMock);
  await createCheckout({ data: { items: [
    { slug: "ghost", model: "iPhone 18 Pro Max", color: "Black", qty: 2 },
  ] } });
  const body = fetchMock.mock.calls[1]?.[1]?.body as URLSearchParams;
  expect(body.get("line_items[0][price]")).toBe("price_1Uamfd387l6jwqk6vc6cM4mU");
  expect(body.get("line_items[0][quantity]")).toBe("2");
  expect(body.get("metadata[stock_v1_ghost_iPhone-18-Pro-Max_Black]")).toBe("2");
  expect(body.get("shipping_options[0][shipping_rate_data][fixed_amount][amount]")).toBe("499");
});

it("rejects a cart that exceeds stock after a paid order", async () => {
  vi.stubEnv("STRIPE_SECRET_KEY", "test-placeholder");
  const sku = "stock_v1_ghost_iPhone-18-Pro-Max_Black";
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ has_more: false, data: [
      { id: "cs_paid", payment_status: "paid", metadata: { [sku]: "8" } },
      { id: "cs_unpaid", payment_status: "unpaid", metadata: { [sku]: "9" } },
    ] }),
  });
  vi.stubGlobal("fetch", fetchMock);
  const result = await createCheckout({ data: { items: [
    { slug: "ghost", model: "iPhone 18 Pro Max", color: "Black", qty: 2 },
  ] } });
  expect(result.error).toContain("1 in stock");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});
