import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { Header, Footer, ProductCard, products, models, colors, formatPrice, freeShippingNote } from "@/components/site";
import { Button } from "@/components/ui/button";
import { ProductGallery } from "@/components/product-gallery";
import { remainingStock, isLowStock } from "@/lib/catalog";
import { getInventory } from "@/lib/checkout.functions";
import { cart, useCart, sameLine } from "@/lib/cart";

export const Route = createFileRoute("/shop/$slug")({
  loader: async ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { name: product.name, tagline: product.tagline, inventory: await getInventory() };
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `Vantis ${loaderData.name} — iPhone 18 & 17 Pro Cases` : "Case not found — Vantis";
    const desc = loaderData?.tagline ?? "Vantis phone cases.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen">
      <Header />
      <div className="py-32 text-center">
        <h1 className="text-5xl">Case not found</h1>
        <p className="mt-4 text-muted-foreground">We don't have a case by that name.</p>
        <Link to="/shop" className="btn-neon mt-8">Back to shop</Link>
      </div>
      <Footer />
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const { inventory } = Route.useLoaderData();
  const p = products.find((x) => x.slug === slug);
  const [model, setModel] = useState<string>(models[0]);
  const [color, setColor] = useState<string>(colors[0].name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const others = products.filter((x) => x.slug !== slug);
  if (!p) return null;
  const stock = inventory === null ? null : remainingStock(inventory, p.slug, model, color);
  const low = stock !== null && stock > 0 && isLowStock(stock);
  const inCart = useCart().find((i) => sameLine(i, { slug: p.slug, model, color }))?.qty ?? 0;
  const avail = Math.max(0, (stock ?? 0) - inCart);
  const q = Math.max(avail ? 1 : 0, Math.min(qty, avail));

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <section className="relative mx-auto grid grid-cols-1 max-w-[96rem] gap-7 px-6 lg:px-12 py-8 md:gap-12 md:py-16 md:grid-cols-2">
        <div className="glow-blob animate-glow pointer-events-none absolute left-0 top-20 h-96 w-96" />
        <ProductGallery key={p.slug} name={p.name} image={p.image} color={color} />
        <div className="animate-rise relative min-w-0 max-md:text-center">
          <Link to="/shop" className="label inline-flex items-center gap-2 py-2 text-xs text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> All cases</Link>
          <h1 className="mt-4 text-[min(11vw,3.75rem)] text-foreground md:text-7xl">Vantis <span className="text-primary">{p.name}</span></h1>
          <p className="mt-4 text-lg text-muted-foreground">{p.tagline}</p>
          <p className="label mt-6 text-3xl tracking-normal text-foreground">{formatPrice(p.price * Math.max(1, q))}</p>
          <p className="mt-2 flex max-md:justify-center items-center gap-2 text-xs text-muted-foreground"><Truck className="h-4 w-4 shrink-0 text-primary" /> {freeShippingNote(p.price * Math.max(1, q))}</p>

          <div className="mt-10">
            <p className="label text-xs text-muted-foreground">Model</p>
            <div className="mt-3 grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-3">
              {models.map((m) => (
                <Button variant="outline" aria-pressed={model === m} key={m} onClick={() => { setModel(m); setQty(1); }} className={`h-auto rounded-full border max-md:whitespace-normal px-1 md:px-5 py-3 text-sm transition-colors ${model === m ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>
                  {m}
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="label text-xs text-muted-foreground">Color — <span className="text-foreground">{color}</span></p>
            <div className="mt-3 flex max-md:justify-center gap-3">
              {colors.map((c) => (
                <Button variant="outline" aria-pressed={color === c.name} key={c.name} onClick={() => { setColor(c.name); setQty(1); }} aria-label={c.name} className={`h-11 w-11 rounded-full border-2 p-1 ${color === c.name ? "border-primary" : "border-border"}`}>
                  <span className={`block h-full w-full rounded-full ${c.swatch} ring-1 ring-foreground/40`} />
                </Button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap max-md:justify-center max-sm:flex-col items-center gap-4">
            <div className="flex items-center gap-1 rounded-full bg-secondary p-1">
              <button onClick={() => setQty(Math.max(1, q - 1))} aria-label="Decrease quantity" disabled={q <= 1} className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"><Minus className="h-4 w-4" /></button>
              <span className="w-6 text-center">{q}</span>
              <button onClick={() => setQty(Math.min(avail, q + 1))} disabled={q >= avail} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"><Plus className="h-4 w-4" /></button>
            </div>
            <button disabled={!avail} onClick={() => { if (!avail || stock === null) return; cart.add({ slug: p.slug, model, color, qty: q }, stock); setQty(1); setAdded(true); setTimeout(() => setAdded(false), 2000); }} className="btn-neon max-sm:w-full sm:flex-1 justify-center disabled:opacity-50">
              {added ? <><Check className="h-4 w-4" /> Added</> : avail ? "Add to cart" : stock === null ? "Stock unavailable" : stock === 0 ? "Sold out" : "All in your cart"}
            </button>
          </div>

          <p className="mt-4 flex flex-wrap max-md:justify-center items-center gap-3 text-sm text-muted-foreground">
            {!low && <span>{stock === null ? "Stock temporarily unavailable" : stock === 0 ? "Out of stock" : `${stock} in stock`}</span>}
            {inCart > 0 && <Link to="/cart" className="text-primary hover:underline">{inCart} in your cart</Link>}
            {low && <span className="label rounded-full bg-primary/15 px-3 py-1.5 text-xs tracking-[0.12em] text-primary">Only {stock} left</span>}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
            {[[Truck, "Fast shipping"], [ShieldCheck, "Lifetime warranty"], [RotateCcw, "30-day returns"]].map(([I, t]) => {
              const Icon = I as typeof Truck;
              return (
                <div key={t as string} className="rounded-2xl bg-card px-1 py-4 sm:px-4">
                  <Icon className="mx-auto mb-2 h-5 w-5 text-primary" />{t as string}
                </div>
              );
            })}
          </div>

          <p className="mt-10 text-muted-foreground">{p.description}</p>
          <div className="mt-8 space-y-3 text-left">
            {p.features.map(([t, d]) => (
              <div key={t} className="flex gap-4 rounded-2xl bg-card p-5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="label text-xs text-foreground">{t}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[96rem] px-6 lg:px-12 pt-16">
        <h2 className="text-4xl max-md:text-center max-md:text-balance text-foreground">You might also like</h2>
        <div className={`mt-8 grid gap-8 ${others.length > 1 ? "md:grid-cols-2" : ""}`}>
          {others.map((o) => <ProductCard key={o.slug} p={o} wide={others.length === 1} />)}
        </div>
      </section>
      <Footer />
    </div>
  );
}
