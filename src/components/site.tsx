import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import logoSrc from "@/assets/vantislogotype.png";
const logo = { url: logoSrc };
import markSrc from "@/assets/vantisV.png";
const mark = { url: markSrc };
import titanSrc from "@/assets/titanhero2good.webp";
const titan = { url: titanSrc };
import ghostSrc from "@/assets/ghosthero1.webp";
const ghost = { url: ghostSrc };
import { formatPrice, models, nextBannerModel } from "@/lib/catalog";
export { colors, formatPrice, FREE_SHIPPING_THRESHOLD, freeShippingNote, models } from "@/lib/catalog";

export const products = [
  {
    slug: "titan",
    name: "Titan",
    price: 24.99,
    hasDetachableLensGuard: true,
    image: titan.url,
    tagline: "Rugged armor for the toughest days.",
    description:
      "Titan is our toughest case. A reinforced frame, raised edges, a detachable lens guard and built-in MagSafe magnets keep your phone safe without slowing you down.",
    features: [
      ["Military grade protection", "Drop-tested up to 15ft."],
      ["MagSafe compatible", "Stronger hold. Faster charge."],
      ["Raised edges", "Protects what matters most."],
      ["Detachable lens guard", "Removable protection for your camera lenses."],
    ],
  },
  {
    slug: "ghost",
    name: "Ghost",
    price: 15.99,
    hasDetachableLensGuard: false,
    image: ghost.url,
    tagline: "Slim hybrid. Serious protection.",
    description:
      "Ghost is the slim one. A hybrid shell and built-in MagSafe magnets give everyday protection in a profile that barely adds bulk.",
    features: [
      ["MagSafe compatible", "Snaps onto MagSafe chargers and mounts."],
      ["Shockproof", "Built to withstand drops and impacts."],
      ["Hybrid", "Strong style. Stronger protection."],
    ],
  },
] as const;

export type Product = (typeof products)[number];
export { mark, logo };

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Marquee({ items, rotateModels = false }: { items: string[]; rotateModels?: boolean }) {
  const [featuredModel, setFeaturedModel] = useState<string>(models[0]);
  const content = rotateModels ? ["Free shipping over $40", featuredModel, ...items] : items;
  const row = [...content, ...content, ...content, ...content];
  return (
    <div className="site-marquee overflow-hidden bg-primary py-3 text-primary-foreground">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap" onAnimationIteration={() => { if (rotateModels) setFeaturedModel((current) => nextBannerModel(current)); }}>
        {[...row, ...row].map((t, i) => (
          <span key={i} className="label flex items-center gap-10 text-xs">
            {t}
            <img src={mark.url} alt="" className="h-3 w-3 brightness-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

function CartLink() {
  const count = useCart().reduce((s, i) => s + i.qty, 0);
  return (
    <Link to="/cart" aria-label={`Cart, ${count} items`} className="relative rounded-full p-2 text-foreground hover:text-primary">
      <ShoppingBag className="h-5 w-5" />
      {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-bold text-primary-foreground">{count}</span>}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sticky top-0 z-50 px-4 pt-4">
      <div className="glass mx-auto flex max-w-[96rem] items-center justify-between rounded-full px-6 py-3">
        <Link to="/" aria-label="Vantis home" className="py-2">
          <img src={logo.url} alt="Vantis" className="h-5 w-auto" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="label rounded-full px-4 py-2 text-xs tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CartLink />
          <Link to="/shop" className="btn-neon hidden !px-5 !py-2.5 md:inline-flex">Shop now</Link>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-navigation glass mx-auto mt-2 flex max-w-[96rem] flex-col rounded-3xl p-4 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="label rounded-2xl px-4 py-3 text-xs">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 overflow-hidden border-t border-border">
      <div className="mx-auto grid max-w-[96rem] grid-cols-2 gap-8 px-6 lg:px-12 py-12 max-md:text-center md:grid-cols-4 md:gap-10 md:py-16">
        <div className="col-span-2">
          <img src={logo.url} alt="Vantis" className="h-7 w-auto max-md:mx-auto" />
          <p className="mt-4 max-w-xs max-md:mx-auto text-sm text-muted-foreground">Phone cases that are built better. Tough, clean, made to last.</p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="label pb-1 text-xs text-primary">Shop</p>
          {products.map((p) => (
            <Link key={p.slug} to="/shop/$slug" params={{ slug: p.slug }} className="block py-1.5 text-muted-foreground hover:text-foreground">
              Vantis {p.name}
            </Link>
          ))}
        </div>
        <div className="space-y-1 text-sm">
          <p className="label pb-1 text-xs text-primary">Company</p>
          <Link to="/about" className="block py-1.5 text-muted-foreground hover:text-foreground">About</Link>
          <Link to="/contact" className="block py-1.5 text-muted-foreground hover:text-foreground">Contact</Link>
        </div>
      </div>
      <p className="text-outline select-none text-center font-display text-[18vw] font-bold italic leading-none">VANTIS</p>
      <p className="py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Vantis. Built better.</p>
    </footer>
  );
}

export function ProductCard({ p, wide = false }: { p: Product; wide?: boolean }) {
  return (
    <Link
      to="/shop/$slug"
      params={{ slug: p.slug }}
      data-motion-tilt
      className={`group relative block overflow-hidden rounded-[2rem] bg-card transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-glow)] ${wide ? "md:grid md:grid-cols-2 md:items-center" : ""}`}
    >
      <div className="overflow-hidden">
        <img
          src={p.image}
          alt={`Vantis ${p.name} phone case`}
          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      {wide ? (
        <div className="p-6 md:p-10 lg:p-16">
          <h3 className="text-3xl text-foreground lg:text-5xl">Vantis <span className="text-primary">{p.name}</span></h3>
          <p className="mt-4 text-muted-foreground lg:text-lg">{p.description}</p>
          <p className="label mt-6 text-2xl tracking-normal text-foreground">{formatPrice(p.price)}</p>
          <span className="btn-neon mt-8">View {p.name} <ArrowRight className="h-4 w-4" /></span>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 p-5 sm:px-8 sm:py-6">
          <div>
            <h3 className="text-xl text-foreground sm:text-2xl">Vantis {p.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
          </div>
          <span className="label shrink-0 rounded-full bg-primary px-4 py-2 text-sm tracking-normal text-primary-foreground">{formatPrice(p.price)}</span>
        </div>
      )}
    </Link>
  );
}
