import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, Truck, Lock } from "lucide-react";
import { Header, Footer, products, formatPrice, freeShippingNote } from "@/components/site";
import { caseThumbnail } from "@/components/product-gallery";
import { remainingStock, FREE_SHIPPING_THRESHOLD } from "@/lib/catalog";
import { cart, useCart } from "@/lib/cart";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { createCheckout, getInventory } from "@/lib/checkout.functions";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart — Vantis" },
      { name: "description", content: "Review your Vantis cases before checkout." },
      { property: "og:title", content: "Your cart — Vantis" },
      { property: "og:description", content: "Review your Vantis cases before checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: () => getInventory(),
  component: CartPage,
});

function CartPage() {
  const items = useCart();
  const inventory = Route.useLoaderData();
  const lines = items.map((i) => ({ ...i, p: products.find((p) => p.slug === i.slug)! })).filter((l) => l.p);
  const subtotal = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const checkoutFn = useServerFn(createCheckout);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const checkout = async () => {
    setBusy(true); setError("");
    try {
      const res = await checkoutFn({ data: { items: lines.map(({ slug, model, color, qty }) => ({ slug: slug as "titan" | "ghost", model: model as never, color: color as "Black" | "Blue", qty })) } });
      if ("url" in res && res.url) { window.location.href = res.url; return; }
      setError(("error" in res && res.error) || "Couldn't start checkout.");
    } catch { setError("Couldn't start checkout. Please try again."); }
    setBusy(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main className="mx-auto max-w-[96rem] px-6 pb-16 pt-10 md:pt-16 max-md:[&>p]:text-center max-md:[&>h1]:text-center lg:px-12">
        <p className="label text-xs text-primary">Vantis / Cart</p>
        <h1 className="mt-4 text-[min(13vw,3.75rem)] text-foreground md:text-7xl">Your <span className="text-primary">cart.</span></h1>
        {lines.length === 0 ? (
          <div className="mt-12 rounded-[2rem] border border-border bg-card py-12 px-4 sm:px-12 text-center">
            <p className="text-lg text-muted-foreground">Your cart is empty.</p>
            <Link to="/shop" className="btn-neon mt-6">Shop cases</Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr]">
            <ul className="space-y-4">
              {lines.map((l) => {
                const stock = inventory === null ? 0 : remainingStock(inventory, l.slug, l.model, l.color);
                return (
                  <li key={`${l.slug}-${l.model}-${l.color}`} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 sm:flex sm:gap-5 rounded-[2rem] border border-border bg-card p-4 sm:p-5">
                    <img src={caseThumbnail(l.slug, l.color)} alt={`Vantis ${l.p.name} in ${l.color}`} className="h-16 w-16 sm:h-28 sm:w-28 shrink-0 rounded-2xl object-cover" />
                    <div className="contents sm:flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div className="flex max-sm:flex-col justify-between gap-1 sm:gap-3">
                        <div className="min-w-0">
                          <p className="text-base sm:text-xl font-display italic uppercase">Vantis {l.p.name}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{l.model} · {l.color}</p>
                        </div>
                        <p className="label max-sm:text-sm tracking-normal shrink-0 text-foreground">{formatPrice(l.p.price * l.qty)}</p>
                      </div>
                      <div className="col-span-2 flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
                          <button onClick={() => cart.setQty(l, l.qty - 1)} aria-label="Decrease quantity" className="grid h-10 w-10 place-items-center rounded-full"><Minus className="h-4 w-4" /></button>
                          <span className="w-6 text-center">{l.qty}</span>
                          <button onClick={() => cart.setQty(l, Math.min(stock, l.qty + 1))} disabled={l.qty >= stock} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"><Plus className="h-4 w-4" /></button>
                        </div>
                        <button onClick={() => cart.remove(l)} className="flex items-center gap-2 py-2.5 text-sm text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /> Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <aside className="h-fit rounded-[2rem] border border-border bg-card p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="text-3xl">Summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Items</dt><dd>{count}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{subtotal >= FREE_SHIPPING_THRESHOLD ? "Free" : "$4.99"}</dd></div>
              </dl>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Truck className="h-4 w-4 shrink-0 text-primary" /> {freeShippingNote(subtotal)}</p>
              <div className="mt-6 flex justify-between border-t border-border pt-6"><span className="label">Total</span><span className="label text-2xl tracking-normal text-primary">{formatPrice(subtotal + (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.99))}</span></div>
              <button onClick={checkout} disabled={busy} className="btn-neon mt-6 w-full justify-center disabled:opacity-60"><Lock className="h-4 w-4" /> {busy ? "Opening secure checkout…" : "Checkout"}</button>
              {error && <p role="alert" className="mt-3 text-center text-sm text-destructive">{error}</p>}
              <p className="mt-3 text-center text-xs text-muted-foreground">Secure payment by Stripe. Card, Apple Pay and Google Pay accepted.</p>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
