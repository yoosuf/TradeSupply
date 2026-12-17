/* Route-bound views are intentionally co-located until each feature page is split further. */
/* eslint-disable react-refresh/only-export-components */
import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  HeadContent,
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Boxes,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  CreditCard,
  Headphones,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Truck,
  UserPlus,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import { brand, money } from './lib/config';
import { categoriesList, demoBusiness, products, warehouses } from './mocks/data';
import { getPrice, cartTotals } from './services/pricing';
import { getTransportCharge } from './services/transport';
import { useTradeStore } from './stores/useTradeStore';
import type { Order, Product } from './types';
import { Link, Navigate, useNavigate, useParams } from './app/routing';
import { seo } from './app/seo';
import { Layout } from './components/layout/SiteShell';
import { ProductArt } from './components/ProductArt';
import {
  magicLinkSchema,
  registrationSchema,
  type MagicLinkValues,
  type RegistrationValues,
} from './features/authentication/validation';

function Breadcrumb({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted"
    >
      {items.map((item, i) => (
          <span
            key={`${item.label}-${i}`}
            className="flex items-center gap-2"
            aria-current={!item.to ? 'page' : undefined}
          >
          {i > 0 && <ChevronRight size={13} className="text-ink/25" />}
          {item.to ? (
            <Link className="transition hover:text-forest" to={item.to}>
              {item.label}
            </Link>
          ) : (
            <span className="text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  action,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
          {title}
        </h2>
        {body && <p className="mt-4 text-base leading-7 text-muted">{body}</p>}
      </div>
      {action}
    </div>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="display text-2xl font-extrabold text-white sm:text-3xl">{value}</p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/50">
        {label}
      </p>
    </div>
  );
}

function ValueCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="panel panel-lift p-6 sm:p-7">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-mint text-forest">
        {icon}
      </span>
      <h3 className="display mt-6 text-xl font-extrabold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{body}</p>
    </div>
  );
}

const categoryIcons = [Boxes, ShoppingBag, Building2, Package];

function CategoryCard({ name, count, index }: { name: string; count: number; index: number }) {
  const Icon = categoryIcons[index % categoryIcons.length];
  return (
    <Link
      to="/catalogue"
      className="panel panel-lift group flex items-center justify-between gap-4 p-5"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-forest shadow-sm">
          <Icon size={20} />
        </span>
        <div>
          <p className="font-bold">{name}</p>
          <p className="mt-0.5 text-xs text-muted">{count} product lines</p>
        </div>
      </div>
      <ArrowUpRight size={18} className="text-ink/25 transition group-hover:text-forest" />
    </Link>
  );
}

function Home() {
  const featured = products.slice(0, 4);
  return (
    <Layout>
      <section className="hero-grid relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-forest/25 blur-3xl" />
        <div className="container-shell relative grid items-center gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow text-mint">One supplier. Every essential.</span>
              <span className="badge border border-white/15 bg-white/5 text-white/70">
                Est. wholesale partner
              </span>
            </div>
            <h1 className="display mt-6 max-w-2xl text-5xl font-extrabold leading-[1.04] tracking-[-0.05em] sm:text-6xl lg:text-[4.25rem]">
              Wholesale supply,
              <br />
              <span className="text-mint-strong">without the runaround.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65">
              TradeSupply brings dependable products, transparent volume pricing, and flexible
              fulfilment into one calm workspace built for growing businesses.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="btn-primary" to="/catalogue">
                Browse the catalogue <ArrowRight size={17} />
              </Link>
              <Link className="btn-light" to="/register">
                Open a business account
              </Link>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-7">
              <HeroStat value="20" label="Wholesale lines" />
              <HeroStat value="5" label="Volume tiers" />
              <HeroStat value="2" label="Fulfilment options" />
            </div>
          </div>

          <div className="relative animate-fade-up fade-delay-2">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <ProductArt product={products[0]} className="h-[420px] w-full sm:h-[500px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                <span className="badge badge-amber">Featured line</span>
                <p className="display mt-3 text-2xl font-extrabold sm:text-3xl">
                  {products[0].name}
                </p>
                <p className="mt-1 text-sm text-white/65">
                  {products[0].packSize} · SKU {products[0].sku}
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-2 hidden w-56 rounded-2xl border border-line bg-white p-4 shadow-xl sm:block lg:-left-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest">
                  <TrendingUp size={19} />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-muted">Volume savings</p>
                  <p className="display font-extrabold text-forest">Up to 15%</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-2 -top-5 hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-bold shadow-lg sm:flex lg:-right-6">
              <BadgeCheck size={16} className="text-forest" /> Verified supplier
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-shell flex flex-wrap items-center justify-center gap-x-9 gap-y-4 py-7 text-xs font-bold uppercase tracking-[0.12em] text-muted">
          <span className="normal-case tracking-normal text-ink/40">Supplying</span>
          <span>Retail & grocery</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />
          <span>Cafés & hospitality</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />
          <span>Schools & offices</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:block" />
          <span>Independent makers</span>
        </div>
      </section>

      <section className="container-shell py-20">
        <SectionHeading
          eyebrow="Why businesses choose us"
          title="A simpler way to stock up."
          body="One account, one supplier, and everything you need to reorder with confidence."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <ValueCard
            icon={<TrendingUp />}
            title="Prices that reward volume"
            body="Five transparent tiers show exactly what you save as your order grows — no hidden quotes."
          />
          <ValueCard
            icon={<Truck />}
            title="Fulfilment that fits"
            body="Collect from a nearby warehouse or have your order delivered straight to your door."
          />
          <ValueCard
            icon={<ShieldCheck />}
            title="A partner you can trust"
            body="Verified business accounts, clear order status, and a real team behind every delivery."
          />
        </div>
      </section>

      <section className="border-y border-line bg-sand py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Browse by category"
            title="Everything in one place."
            body="From everyday pantry staples to packaging and household essentials."
            action={
              <Link className="btn-secondary" to="/catalogue">
                View full catalogue <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categoriesList.map((category, i) => (
              <CategoryCard
                key={category}
                name={category}
                count={products.filter((p) => p.category === category).length}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <SectionHeading
          eyebrow="Popular with our customers"
          title="Reliable essentials, ready to order."
          body="Hand-picked lines that keep busy businesses moving."
          action={
            <Link
              className="hidden items-center gap-2 text-sm font-bold text-forest hover:underline sm:inline-flex"
              to="/catalogue"
            >
              See all products <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} productId={p.id} />
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="container-shell">
          <div className="max-w-2xl">
            <span className="eyebrow text-mint">How it works</span>
            <h2 className="display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
              From account to order in three steps.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                n: '01',
                icon: <Building2 />,
                title: 'Open your account',
                body: 'Register your business once. Approved accounts unlock wholesale pricing instantly.',
              },
              {
                n: '02',
                icon: <BarChart3 />,
                title: 'Choose your quantities',
                body: 'See tiered pricing update as you build an order, with savings calculated for you.',
              },
              {
                n: '03',
                icon: <Package />,
                title: 'Pick up or deliver',
                body: 'Confirm payment, choose a warehouse or delivery, and track it in your dashboard.',
              },
            ].map((step, i) => (
              <div
                key={step.n}
                className={`rounded-2xl border border-white/10 bg-white/5 p-6 ${i > 0 ? 'md:mt-8' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest">
                    {step.icon}
                  </span>
                  <span className="display text-3xl font-extrabold text-white/15">{step.n}</span>
                </div>
                <h3 className="display mt-6 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <div className="relative overflow-hidden rounded-3xl bg-forest px-7 py-14 text-white sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="eyebrow text-mint">Trade accounts</span>
              <h2 className="display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
                Ready to make wholesale your advantage?
              </h2>
              <p className="mt-4 leading-7 text-white/70">
                Join the businesses that buy smarter from one trusted supplier.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="btn-light" to="/register">
                Create a business account <ArrowRight size={16} />
              </Link>
              <Link
                className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-white/80 hover:text-white"
                to="/contact"
              >
                Talk to our team <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ProductCard({ productId }: { productId: string }) {
  const product = products.find((p) => p.id === productId)!;
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  return (
    <article className="panel panel-lift group flex h-full flex-col overflow-hidden">
      <Link
        to={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden bg-sand"
      >
        <ProductArt
          product={product}
          className="h-52 w-full transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-forest shadow-sm">
          {product.category}
        </span>
        {product.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold text-white">
            Popular
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
          {product.sku} · {product.unit}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="mt-1.5 block text-[15px] font-bold leading-snug transition hover:text-forest"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-muted">{product.packSize}</p>
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-line pt-4">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Unit price</p>
            <p className="mt-1 truncate text-lg font-extrabold text-forest">
              {user ? (
                <>
                  {money(product.price)}{' '}
                  <small className="text-xs font-medium text-muted">/{product.unit}</small>
                </>
              ) : (
                'Sign in to view price'
              )}
            </p>
          </div>
          {user ? (
            <button
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => add(product.id, product.moq)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest transition hover:bg-forest hover:text-white"
            >
              <Plus size={18} />
            </button>
          ) : (
            <Link
              aria-label={`Sign in to order ${product.name}`}
              to="/login"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest transition hover:bg-forest hover:text-white"
            >
              <LockKeyhole size={17} />
            </Link>
          )}
        </div>
        {user && (
          <p className="num mt-2 text-[11px] text-muted">
            MOQ {product.moq} · {product.stock} in stock
          </p>
        )}
      </div>
    </article>
  );
}

function ListProduct({ productId }: { productId: string }) {
  const p = products.find((x) => x.id === productId)!;
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  return (
    <div className="panel panel-lift flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <ProductArt product={p} className="h-28 w-full rounded-xl sm:w-36" />
      <div className="min-w-0 flex-1">
        <span className="eyebrow">
          {p.category} · {p.sku}
        </span>
        <Link to={`/products/${p.id}`} className="mt-1 block text-lg font-bold hover:text-forest">
          {p.name}
        </Link>
        <p className="mt-1 text-sm text-muted">
          {p.packSize} · MOQ {p.moq} · {p.stock} in stock
        </p>
      </div>
      <div className="flex items-center justify-between gap-5 border-t border-line pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
        <b className="text-forest">{user ? money(p.price) : 'Sign in to view price'}</b>
        {user ? (
          <button type="button" className="btn-primary px-4 py-2" onClick={() => add(p.id, p.moq)}>
            Add to order
          </button>
        ) : (
          <Link className="btn-secondary px-4 py-2" to="/login">
            Sign in to order
          </Link>
        )}
      </div>
    </div>
  );
}

function Catalogue() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [list, setList] = useState(false);
  const shown = useMemo(
    () =>
      products
        .filter(
          (p) =>
            (category === 'All' || p.category === category) &&
            `${p.name} ${p.sku}`.toLowerCase().includes(query.toLowerCase()),
        )
        .sort((a, b) =>
          sort === 'price-low'
            ? a.price - b.price
            : sort === 'price-high'
              ? b.price - a.price
              : Number(b.featured) - Number(a.featured),
        ),
    [query, category, sort],
  );
  const counts = useMemo(
    () =>
      Object.fromEntries(
        ['All', ...categoriesList].map((c) => [
          c,
          c === 'All' ? products.length : products.filter((p) => p.category === c).length,
        ]),
      ),
    [],
  );

  return (
    <Layout>
      <div className="border-b border-line bg-sand">
        <div className="container-shell py-10 sm:py-14">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Catalogue' }]} />
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">The catalogue</span>
              <h1 className="display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                Built for your next order.
              </h1>
              <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
                Browse everyday essentials from a single trusted supplier, with prices that get
                better as you buy more.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-xs font-semibold text-muted">
              <ShieldCheck size={17} className="text-forest" /> Verified stock · Business-only
              pricing
            </div>
          </div>
        </div>
      </div>

      <div className="container-shell py-10">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="panel sticky top-24 overflow-hidden">
              <div className="border-b border-line px-5 py-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
                  Categories
                </p>
              </div>
              <div className="grid gap-1 p-3" role="group" aria-label="Filter by category">
                {['All', ...categoriesList].map((c) => (
                  <button
                    type="button"
                    aria-pressed={category === c}
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
                      category === c
                        ? 'bg-mint text-forest-dark'
                        : 'text-muted hover:bg-sand hover:text-ink'
                    }`}
                  >
                    {c}
                    <span className="num text-xs opacity-70">{counts[c]}</span>
                  </button>
                ))}
              </div>
              <div className="border-t border-line bg-sand p-5">
                <div className="flex items-center gap-2 text-forest">
                  <Award size={18} />
                  <b className="text-sm">One trusted supplier</b>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted">
                  Every line is stocked and supported by the TradeSupply team.
                </p>
                <Link
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-forest hover:underline"
                  to="/about"
                >
                  Learn more <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="panel flex flex-col gap-3 p-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                  size={17}
                />
                <input
                  className="field mt-0 pl-10"
                  id="catalogue-search"
                  aria-label="Search products"
                  placeholder="Search products or SKU"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <select
                id="catalogue-sort"
                aria-label="Sort products"
                className="field mt-0 sm:w-48"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">Featured first</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <button
                type="button"
                aria-label="Toggle list view"
                aria-pressed={list}
                onClick={() => setList(!list)}
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border transition ${
                  list
                    ? 'border-forest bg-mint text-forest'
                    : 'border-line text-muted hover:text-forest'
                }`}
              >
                <SlidersHorizontal size={18} />
              </button>
            </div>

            <div
              className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden"
              role="group"
              aria-label="Filter by category"
            >
              {['All', ...categoriesList].map((c) => (
                <button
                  type="button"
                  aria-pressed={category === c}
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${
                    category === c
                      ? 'bg-forest text-white'
                      : 'border border-line bg-white text-muted'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between text-xs font-semibold text-muted">
              <span className="num" role="status" aria-live="polite">
                Showing {shown.length} products
              </span>
              {(category !== 'All' || query) && (
                <button
                  type="button"
                  className="font-bold text-forest hover:underline"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>

            <div
              className={
                list ? 'mt-5 grid gap-3' : 'mt-5 grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3'
              }
            >
              {shown.map((p) =>
                list ? (
                  <ListProduct key={p.id} productId={p.id} />
                ) : (
                  <ProductCard key={p.id} productId={p.id} />
                ),
              )}
            </div>
            {!shown.length && (
              <Empty title="No products found" body="Try another search or category." />
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

function PricingTiers({ product, quantity }: { product: Product; quantity: number }) {
  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-line">
      <div className="grid grid-cols-[1fr_auto] gap-3 bg-sand px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-muted">
        <span>Order quantity</span>
        <span>Unit price</span>
      </div>
      {product.slabs.map((slab) => {
        const sample = Math.min(product.stock, Math.max(product.moq, slab.minQuantity));
        const active =
          quantity >= slab.minQuantity && (!slab.maxQuantity || quantity <= slab.maxQuantity);
        return (
          <div
            key={slab.minQuantity}
            className={`num grid grid-cols-[1fr_auto] gap-3 border-t border-line px-4 py-2.5 text-sm ${
              active ? 'bg-mint/60 font-bold text-forest-dark' : 'text-ink-soft'
            }`}
          >
            <span>
              {slab.minQuantity}
              {slab.maxQuantity ? `–${slab.maxQuantity}` : '+'} units
            </span>
            <span className="font-bold">{money(getPrice(product, sample).unitPrice)}</span>
          </div>
        );
      })}
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  const [quantity, setQuantity] = useState(p?.moq ?? 1);
  if (!p) return <Navigate to="/catalogue" />;
  const pricing = user ? getPrice(p, quantity) : null;
  const relatedSource = products.filter((item) => item.id !== p.id && item.category === p.category);
  const related = (
    relatedSource.length ? relatedSource : products.filter((item) => item.id !== p.id)
  ).slice(0, 4);

  return (
    <Layout>
      <div className="border-b border-line bg-sand">
        <div className="container-shell py-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Catalogue', to: '/catalogue' },
              { label: p.name },
            ]}
          />
        </div>
      </div>

      <div className="container-shell py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="overflow-hidden rounded-3xl border border-line bg-sand">
              <ProductArt product={p} className="h-[400px] w-full sm:h-[540px]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="overflow-hidden rounded-xl border border-line bg-sand">
                  <ProductArt
                    product={p}
                    decorative
                    className={`h-24 w-full ${i === 1 ? 'scale-125' : i === 2 ? '-scale-110' : ''}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge badge-forest">{p.category}</span>
              <span className="badge badge-neutral">{p.sku}</span>
              {p.stock < 60 && <span className="badge badge-amber">Low stock</span>}
            </div>
            <h1 className="display mt-5 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              {p.name}
            </h1>
            <p className="mt-5 text-base leading-7 text-muted">{p.description}</p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Packing', value: p.packSize },
                { label: 'Order unit', value: p.unit },
                { label: 'Minimum order', value: `${p.moq} ${p.unit}s` },
                { label: 'Availability', value: `${p.stock} in stock` },
              ].map((spec) => (
                <div key={spec.label} className="rounded-xl border border-line bg-sand px-3 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-bold">{spec.value}</p>
                </div>
              ))}
            </div>

            {user && pricing ? (
              <div className="panel mt-8 p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                      Your unit price
                    </span>
                    <p className="display num mt-1 text-3xl font-extrabold text-forest">
                      {money(pricing.unitPrice)}
                      <span className="ml-1 text-sm font-semibold text-muted">/{p.unit}</span>
                    </p>
                  </div>
                  <div className="badge badge-forest">{pricing.slab.value}% volume tier</div>
                </div>

                <PricingTiers product={p} quantity={quantity} />

                {pricing.nextSlab && (
                  <p className="mt-4 flex items-center gap-2 text-sm font-bold text-forest">
                    <TrendingUp size={16} /> Add {pricing.unitsToNext} more to unlock{' '}
                    {pricing.nextSlab.value}% off
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="flex h-12 items-center rounded-lg border border-line">
                    <button
                      type="button"
                      className="grid h-full w-11 place-items-center text-muted transition hover:text-forest"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity(Math.max(p.moq, quantity - 1))}
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <span className="num min-w-10 text-center font-bold">{quantity}</span>
                    <button
                      type="button"
                      className="grid h-full w-11 place-items-center text-muted transition hover:text-forest"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity(Math.min(p.stock, quantity + 1))}
                    >
                      <ChevronRight size={17} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn-primary h-12 flex-1"
                    onClick={() => add(p.id, quantity)}
                  >
                    Add {quantity} to order <ShoppingBag size={17} />
                  </button>
                </div>
                <p className="num mt-3 text-xs text-muted">
                  Estimated line total: {money(pricing.total)} · You save {money(pricing.discount)}{' '}
                  at this tier
                </p>
              </div>
            ) : (
              <div className="panel mt-8 p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                    <LockKeyhole size={20} />
                  </span>
                  <div>
                    <h2 className="display text-xl font-extrabold">Business pricing is private</h2>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      Sign in with your verified business account to see wholesale tiers, savings,
                      and place an order.
                    </p>
                    <Link className="btn-primary mt-5" to="/login">
                      Sign in to view prices <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-line p-4 text-sm">
                <ShieldCheck size={18} className="shrink-0 text-forest" /> Quality-checked stock
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-line p-4 text-sm">
                <Headphones size={18} className="shrink-0 text-forest" /> Local support team
              </div>
            </div>
          </div>
        </div>

        <section className="mt-20">
          <SectionHeading
            eyebrow="You may also need"
            title="More from this category."
            action={
              <Link className="btn-secondary" to="/catalogue">
                View catalogue <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} productId={item.id} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}

function Cart() {
  const { user, cart, products: ps, updateQuantity, removeFromCart } = useTradeStore();
  if (!user) {
    return (
      <Layout>
        <div className="container-shell py-10 sm:py-14">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
          <span className="eyebrow mt-8 block">Your order</span>
          <h1 className="display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            Shopping cart
          </h1>
          <div className="panel mt-8 grid place-items-center px-5 py-16 text-center sm:py-20">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint text-forest">
              <LockKeyhole size={24} />
            </span>
            <h2 className="display mt-5 text-2xl font-extrabold">Sign in to view your order</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              TradeSupply keeps wholesale prices and cart totals private to verified business
              accounts.
            </p>
            <div className="mt-6 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
              <Link className="btn-primary" to="/login">
                Sign in to continue <ArrowRight size={17} />
              </Link>
              <Link className="btn-secondary" to="/register">
                Register business
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }
  const lines = cart.map((l) => ({
    product: ps.find((p) => p.id === l.productId)!,
    quantity: l.quantity,
  }));
  const totals = lines.length ? cartTotals(lines) : null;
  return (
    <Layout>
      <div className="container-shell py-10 sm:py-14">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
        <span className="eyebrow mt-8 block">Your order</span>
        <h1 className="display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
          Shopping cart
        </h1>
        {!totals ? (
          <Empty
            title="Your cart is ready when you are"
            body="Browse the catalogue to add your first wholesale line."
            action={
              <Link className="btn-primary" to="/catalogue">
                Browse catalogue
              </Link>
            }
          />
        ) : (
          <div className="mt-6 grid gap-5 sm:mt-10 sm:gap-8 lg:grid-cols-[1fr_360px]">
            <div className="grid gap-3">
              {totals.lines.map(({ product, quantity, pricing }) => (
                <div key={product.id} className="panel flex min-w-0 gap-3 p-3 sm:gap-4 sm:p-4">
                  <ProductArt
                    product={product}
                    className="h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                          {product.sku}
                        </p>
                        <h2 className="line-clamp-2 text-sm font-bold sm:text-base">
                          {product.name}
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                          {pricing.slab.value}% volume tier · {money(pricing.unitPrice)} /{' '}
                          {product.unit}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-ink/40 transition hover:text-coral"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                      <div className="flex items-center rounded-lg border border-line">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name} quantity`}
                          className="px-3 py-1.5 text-muted transition hover:text-forest"
                          onClick={() =>
                            updateQuantity(product.id, Math.max(product.moq, quantity - 1))
                          }
                        >
                          −
                        </button>
                        <span className="num min-w-8 text-center text-sm font-bold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name} quantity`}
                          className="px-3 py-1.5 text-muted transition hover:text-forest"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <b className="num">{money(pricing.total)}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Summary totals={totals} />
          </div>
        )}
      </div>
    </Layout>
  );
}

function Summary({
  totals,
  checkout = false,
}: {
  totals: ReturnType<typeof cartTotals>;
  checkout?: boolean;
}) {
  return (
    <div className="panel h-fit overflow-hidden">
      <div className="border-b border-line px-5 py-4 sm:px-6">
        <h2 className="display text-xl font-extrabold">Order summary</h2>
      </div>
      <div className="grid gap-3 px-5 py-5 text-sm sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <span className="min-w-0 text-muted">Original product total</span>
          <span className="num shrink-0">{money(totals.original)}</span>
        </div>
        <div className="flex items-start justify-between gap-4 text-forest">
          <span>Wholesale savings</span>
          <span className="num shrink-0">− {money(totals.discount)}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-muted">Transport</span>
          <span className="num shrink-0">
            {totals.transport ? money(totals.transport) : 'Free'}
          </span>
        </div>
        {totals.surcharge > 0 && (
          <div className="flex items-start justify-between gap-4">
            <span className="text-muted">Card surcharge (3.5%)</span>
            <span className="num shrink-0">{money(totals.surcharge)}</span>
          </div>
        )}
        <div className="my-2 border-t border-line" />
        <div className="flex items-start justify-between gap-4 text-base font-extrabold">
          <span>Total payable</span>
          <span className="num shrink-0 text-forest">{money(totals.total)}</span>
        </div>
      </div>
      {!checkout && (
        <div className="border-t border-line bg-sand px-5 py-5 sm:px-6">
          <Link className="btn-primary w-full" to="/checkout">
            Continue to checkout <ArrowRight size={17} />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
            <ShieldCheck size={13} /> Simulated checkout · no real payment taken
          </p>
        </div>
      )}
    </div>
  );
}

function Empty({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="panel mt-10 grid place-items-center px-5 py-20 text-center">
      <Package className="text-forest" size={32} />
      <h2 className="display mt-5 text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

function AuthAside() {
  return (
    <aside className="relative hidden overflow-hidden rounded-3xl bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative">
        <span className="eyebrow text-mint">TradeSupply for business</span>
        <h2 className="display mt-4 text-3xl font-extrabold leading-tight">
          One account. Better buying.
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/60">
          Unlock transparent volume tiers, faster reordering, and fulfilment that fits the way you
          work.
        </p>
      </div>
      <div className="relative mt-10 grid gap-3">
        {[
          { icon: <BarChart3 />, text: 'Volume pricing built into every line' },
          { icon: <Truck />, text: 'Pickup or delivery, your choice' },
          { icon: <ShieldCheck />, text: 'Verified supplier and business accounts' },
        ].map((item) => (
          <div
            key={item.text}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
          >
            <span className="text-mint-strong">{item.icon}</span>
            {item.text}
          </div>
        ))}
      </div>
      <p className="relative mt-10 text-xs text-white/40">
        Demonstration environment · simulated sign-in
      </p>
    </aside>
  );
}

function Login() {
  const login = useTradeStore((s) => s.login);
  const navigate = useNavigate();
  const [magicLinkEmail, setMagicLinkEmail] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<MagicLinkValues>({
    resolver: zodResolver(magicLinkSchema),
    defaultValues: { email: '' },
  });
  const sendMagicLink = handleSubmit(({ email }) => {
    setMagicLinkEmail(email);
    setMagicLinkSent(true);
  });
  const completeMagicLink = () => {
    login({ ...demoBusiness, email: magicLinkEmail });
    navigate('/dashboard');
  };
  return (
    <Layout>
      <div className="container-shell py-12 sm:py-16">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Business login' }]} />
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
              <Building2 />
            </span>
            <h1 className="display mt-6 text-4xl font-extrabold sm:text-5xl">Welcome back</h1>
            <p className="mt-3 text-sm text-muted">Sign in to manage your business orders.</p>
            <div className="panel mt-8 p-6 sm:p-8">
              {!magicLinkSent ? (
                <form noValidate onSubmit={sendMagicLink}>
                  <div className="rounded-xl border border-amber/30 bg-amber/10 p-4 text-sm leading-6">
                    <b>Sign in with your business email</b>
                    <p className="mt-1 text-muted">
                      We’ll send a secure magic link. This demonstration simulates delivery and
                      never stores passwords.
                    </p>
                  </div>
                  <label className="mt-6 block text-sm font-bold">
                    Business email
                    <input
                      className="field"
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@business.com"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'login-email-error' : undefined}
                      {...registerField('email')}
                    />
                  </label>
                  {errors.email && (
                    <p id="login-email-error" className="mt-3 text-sm text-coral" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                  <button className="btn-primary mt-6 w-full" type="submit">
                    Send magic link <Mail size={17} />
                  </button>
                </form>
              ) : (
                <div className="text-center">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
                    <Mail />
                  </span>
                  <h2 className="display mt-5 text-2xl font-extrabold">Check your inbox</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    A simulated magic link was sent to <b className="text-ink">{magicLinkEmail}</b>.
                  </p>
                  <button className="btn-primary mt-6 w-full" type="button" onClick={completeMagicLink}>
                    Open simulated magic link <ArrowRight size={17} />
                  </button>
                  <button
                    type="button"
                    className="mt-4 text-sm font-bold text-forest"
                    onClick={() => setMagicLinkSent(false)}
                  >
                    Use a different email
                  </button>
                </div>
              )}
              <Link className="mt-5 block text-center text-sm font-bold text-forest" to="/register">
                Need an account? Register your business
              </Link>
            </div>
            <p className="mt-5 text-center text-xs text-muted">
              Demo magic-link authentication only. Production would validate a server-issued token.
            </p>
          </div>
          <AuthAside />
        </div>
      </div>
    </Layout>
  );
}

function Register() {
  const [submitted, setSubmitted] = useState(false);
  const [registrationEmail, setRegistrationEmail] = useState('');
  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      contactName: '',
      businessName: '',
      brNumber: '',
      email: '',
      phone: '',
      website: '',
      address: '',
    },
  });
  const submit = handleSubmit(({ email }) => {
    setRegistrationEmail(email);
    setSubmitted(true);
  });
  if (submitted)
    return (
      <Layout>
        <div
          className="container-shell grid min-h-[650px] place-items-center py-14"
          role="status"
          aria-live="polite"
        >
          <div className="max-w-md text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
              <Check size={30} />
            </span>
            <h1 className="display mt-7 text-4xl font-extrabold">Check your email</h1>
            <p className="mt-4 leading-7 text-muted">
              Your business application is pending verification. We sent a simulated magic link to{' '}
              <b className="text-ink">{registrationEmail}</b> so you can continue without a
              password.
            </p>
            <Link className="btn-primary mt-7" to="/login">
              Continue to business login
            </Link>
          </div>
        </div>
      </Layout>
    );
  return (
    <Layout>
      <div className="container-shell py-12 sm:py-14">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Register' }]} />
        <div className="mx-auto mt-8 max-w-3xl">
          <span className="eyebrow">Join TradeSupply</span>
          <h1 className="display mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            A better way to buy for your business.
          </h1>
          <p className="mt-5 text-base leading-7 text-muted">
            Tell us a little about your business. This is a demonstration form — never submit real
            passwords or sensitive documents. Sign-in uses email magic links only.
          </p>
          <form className="panel mt-9 p-6 sm:p-9" noValidate onSubmit={submit}>
            <div className="mb-7 flex items-center gap-3 border-b border-line pb-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest">
                <Building2 size={19} />
              </span>
              <div>
                <h2 className="font-bold">Business details</h2>
                <p className="text-xs text-muted">Used to verify your wholesale account</p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Contact person"
                placeholder="Nimali Perera"
                registration={registerField('contactName')}
                error={errors.contactName?.message}
              />
              <Field
                label="Business name"
                placeholder="Your business name"
                registration={registerField('businessName')}
                error={errors.businessName?.message}
              />
              <Field
                label="Business registration number"
                placeholder="BR-2024-0000"
                registration={registerField('brNumber')}
                error={errors.brNumber?.message}
              />
              <Field
                label="Business email"
                placeholder="you@business.com"
                type="email"
                registration={registerField('email')}
                error={errors.email?.message}
              />
              <Field
                label="Phone number"
                placeholder="+94 77 000 0000"
                registration={registerField('phone')}
                error={errors.phone?.message}
              />
              <Field
                label="Business website"
                placeholder="https://"
                registration={registerField('website')}
                error={errors.website?.message}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Business address"
                  placeholder="Street, city, district"
                  registration={registerField('address')}
                  error={errors.address?.message}
                />
              </div>
              <label className="text-sm font-bold sm:col-span-2">
                Shop photograph{' '}
                <input
                  className="field file:mr-4 file:rounded-lg file:border-0 file:bg-mint file:px-3 file:py-2 file:font-bold file:text-forest"
                  type="file"
                  accept="image/*"
                />
              </label>
            </div>
            <button className="btn-primary mt-7 w-full sm:w-auto" type="submit">
              Apply and email me a magic link <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

function Field({
  label,
  placeholder,
  type = 'text',
  registration,
  error,
}: {
  label: string;
  placeholder: string;
  type?: string;
  registration?: UseFormRegisterReturn;
  error?: string;
}) {
  const fieldId = registration?.name;
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;
  return (
    <label className="text-sm font-bold">
      {label}
      <input
        className="field"
        id={fieldId}
        type={type}
        placeholder={placeholder}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={errorId}
        {...registration}
      />
      {error && (
        <span id={errorId} className="mt-1 block text-xs font-normal text-coral" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

function Checkout() {
  const {
    user,
    cart,
    products: ps,
    fulfilment,
    payment,
    setFulfilment,
    setPayment,
    warehouseId,
    setWarehouse,
    deliveryAddress,
    setDeliveryAddress,
    placeOrder,
  } = useTradeStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  if (!user) return <Navigate to="/login" />;
  const lines = cart.map((l) => ({
    product: ps.find((p) => p.id === l.productId)!,
    quantity: l.quantity,
  }));
  if (!lines.length) return <Navigate to="/catalogue" />;
  const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
  const transport = fulfilment === 'transport' ? getTransportCharge(totalQuantity) : 0;
  const totals = cartTotals(lines, transport, payment === 'card');
  const submit = () => {
    const order = placeOrder();
    if (order) navigate(`/confirmation/${order.id}`);
  };
  const steps = ['Business & fulfilment', 'Payment method', 'Review'];

  return (
    <Layout>
      <div className="container-shell py-10 sm:py-12">
        <Breadcrumb items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Secure demo checkout</span>
            <h1 className="display mt-3 text-4xl font-extrabold sm:text-5xl">
              Complete your order
            </h1>
          </div>
          <span className="badge badge-forest w-fit">Step {step} of 3</span>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="panel mb-6 grid grid-cols-3 overflow-hidden">
              {steps.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-current={step === i + 1 ? 'step' : undefined}
                  onClick={() => i + 1 < step && setStep(i + 1)}
                  className={`border-b-2 px-3 py-4 text-left text-[11px] font-bold transition sm:px-5 sm:text-sm ${
                    step === i + 1
                      ? 'border-forest bg-mint/40 text-forest-dark'
                      : step > i + 1
                        ? 'border-mint-strong text-muted'
                        : 'border-line text-ink/30'
                  }`}
                >
                  <span className="num mr-1.5">{i + 1}.</span> {label}
                </button>
              ))}
            </div>

            <div className="panel p-6 sm:p-8">
              {step === 1 && (
                <>
                  <h2 className="display text-2xl font-extrabold">How should we fulfil it?</h2>
                  <p className="mt-2 text-sm text-muted">
                    Ordering as <b className="text-ink">{user.businessName}</b> · {user.address}
                  </p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <Option
                      active={fulfilment === 'pickup'}
                      icon={<Warehouse />}
                      title="Warehouse pickup"
                      body="Free · ready from your selected hub"
                      onClick={() => setFulfilment('pickup')}
                    />
                    <Option
                      active={fulfilment === 'transport'}
                      icon={<Truck />}
                      title="Transport to me"
                      body={`From ${money(getTransportCharge(totalQuantity))} · based on ${totalQuantity} units`}
                      onClick={() => setFulfilment('transport')}
                    />
                  </div>
                  {fulfilment === 'pickup' ? (
                    <div className="mt-6">
                      <label className="block text-sm font-bold">
                        Select warehouse
                        <select
                          className="field"
                          value={warehouseId}
                          onChange={(e) => setWarehouse(e.target.value)}
                        >
                          {warehouses.map((w) => (
                            <option key={w.id} value={w.id}>
                              {w.name} · {w.address}
                            </option>
                          ))}
                        </select>
                      </label>
                      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                        <Clock size={13} /> {warehouses.find((w) => w.id === warehouseId)?.hours}
                      </p>
                    </div>
                  ) : (
                    <label className="mt-6 block text-sm font-bold">
                      Delivery address
                      <textarea
                        className="field min-h-24"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Enter your delivery address"
                      />
                    </label>
                  )}
                  <button
                    type="button"
                    className="btn-primary mt-8 w-full sm:w-auto"
                    onClick={() => setStep(2)}
                  >
                    Continue to payment <ArrowRight size={17} />
                  </button>
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="display text-2xl font-extrabold">Choose payment</h2>
                  <p className="mt-2 text-sm text-muted">
                    No real payment details are collected in this demonstration.
                  </p>
                  <div className="mt-7 grid gap-3">
                    <PaymentOption
                      active={payment === 'cash'}
                      value="cash"
                      icon={<Package />}
                      title="Cash at warehouse"
                      body="Pending collection · no surcharge"
                      onClick={() => setPayment('cash')}
                    />
                    <PaymentOption
                      active={payment === 'bank'}
                      value="bank"
                      icon={<ClipboardList />}
                      title="Bank transfer"
                      body="Pending verification · receipt upload simulated"
                      onClick={() => setPayment('bank')}
                    />
                    <PaymentOption
                      active={payment === 'card'}
                      value="card"
                      icon={<CreditCard />}
                      title="Card payment"
                      body="Simulated gateway · 3.5% bank charge"
                      onClick={() => setPayment('card')}
                    />
                  </div>
                  {payment === 'bank' && (
                    <div className="mt-5 rounded-xl border border-line bg-sand p-4 text-sm">
                      <b>Demo bank details</b>
                      <p className="mt-2 leading-6 text-muted">
                        TradeSupply Collections
                        <br />
                        Commercial Bank · 1234567890
                        <br />
                        Reference generated after confirmation
                      </p>
                    </div>
                  )}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                      Back
                    </button>
                    <button
                      type="button"
                      className="btn-primary flex-1 sm:flex-none"
                      onClick={() => setStep(3)}
                    >
                      Review order <ArrowRight size={17} />
                    </button>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <h2 className="display text-2xl font-extrabold">Review and confirm</h2>
                  <div className="mt-7 grid gap-4 text-sm">
                    <div className="flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-muted">Fulfilment</span>
                      <b className="break-words sm:text-right">
                        {fulfilment === 'pickup'
                          ? warehouses.find((w) => w.id === warehouseId)?.name
                          : deliveryAddress || 'Delivery address to be confirmed'}
                      </b>
                    </div>
                    <div className="flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-muted">Payment</span>
                      <b className="break-words sm:text-right">
                        {payment === 'cash'
                          ? 'Cash at warehouse'
                          : payment === 'bank'
                            ? 'Bank transfer'
                            : 'Card payment'}
                      </b>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-muted">Items</span>
                      <b className="break-words sm:text-right">
                        {totalQuantity} units across {lines.length} lines
                      </b>
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button type="button" className="btn-secondary" onClick={() => setStep(2)}>
                      Back
                    </button>
                    <button type="button" className="btn-primary flex-1" onClick={submit}>
                      Confirm order <Check size={17} />
                    </button>
                  </div>
                </>
              )}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <ShieldCheck size={14} className="text-forest" /> This is a simulated checkout. No
              real payment is processed.
            </p>
          </div>
          <Summary totals={totals} checkout />
        </div>
      </div>
    </Layout>
  );
}

function Option({
  active,
  icon,
  title,
  body,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-xl border p-5 text-left transition ${
        active ? 'border-forest bg-mint/40 shadow-sm' : 'border-line hover:border-forest/50'
      }`}
    >
      <span className={`${active ? 'text-forest' : 'text-ink/35'}`}>{icon}</span>
      <b className="mt-4 block">{title}</b>
      <span className="mt-1 block text-xs text-muted">{body}</span>
    </button>
  );
}

function PaymentOption(props: {
  active: boolean;
  value: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.active}
      onClick={props.onClick}
      className={`flex items-center gap-4 rounded-xl border p-4 text-left transition ${
        props.active ? 'border-forest bg-mint/40' : 'border-line hover:border-forest/50'
      }`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-forest shadow-sm">
        {props.icon}
      </span>
      <span className="min-w-0 flex-1">
        <b className="block">{props.title}</b>
        <span className="mt-1 block text-xs text-muted">{props.body}</span>
      </span>
      {props.active && <BadgeCheck className="text-forest" size={20} />}
    </button>
  );
}

function Confirmation() {
  const { id } = useParams();
  const { orders } = useTradeStore();
  const order = orders.find((o) => o.id === id) ?? orders[0];
  if (!order) return <Navigate to="/dashboard" />;
  return (
    <Layout>
      <div className="container-shell grid min-h-[650px] place-items-center py-14">
        <div className="max-w-xl text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
            <CheckCircle2 size={32} />
          </span>
          <span className="eyebrow mt-7 block">Order confirmed</span>
          <h1 className="display mt-3 text-4xl font-extrabold sm:text-5xl">You’re all set.</h1>
          <p className="mt-5 leading-7 text-muted">
            Your order reference is <b className="text-ink">{order.reference}</b>. We’ll keep you
            updated as it moves through fulfilment.
          </p>
          <div className="panel mt-8 p-6 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Total payable</span>
              <b className="num text-forest">{money(order.total)}</b>
            </div>
            <div className="mt-4 flex justify-between border-t border-line pt-4 text-sm">
              <span className="text-muted">Payment status</span>
              <b>
                {order.paymentMethod === 'cash' ? 'Pending collection' : 'Pending verification'}
              </b>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link className="btn-primary" to="/dashboard">
              View my orders
            </Link>
            <Link className="btn-secondary" to="/catalogue">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function Dashboard() {
  const { user, orders } = useTradeStore();
  if (!user) return <Navigate to="/login" />;
  const links = [
    { label: 'Overview', to: '/dashboard', icon: <LayoutDashboard size={17} />, active: true },
    { label: 'Browse catalogue', to: '/catalogue', icon: <Boxes size={17} /> },
    { label: 'Your cart', to: '/cart', icon: <ShoppingBag size={17} /> },
    { label: 'Contact support', to: '/contact', icon: <Headphones size={17} /> },
  ];
  return (
    <Layout>
      <div className="container-shell py-10 sm:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Business workspace</span>
            <h1 className="display mt-3 text-4xl font-extrabold sm:text-5xl">
              Good morning, {user.contactName.split(' ')[0]}.
            </h1>
            <p className="mt-3 text-sm text-muted">Here’s the latest from {user.businessName}.</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
            <div className="panel sticky top-24 overflow-hidden">
              <div className="border-b border-line px-5 py-4">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
                  Your workspace
                </p>
              </div>
              <div className="grid gap-1 p-3">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                      link.active
                        ? 'bg-mint text-forest-dark'
                        : 'text-muted hover:bg-sand hover:text-ink'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-line bg-sand p-5">
                <p className="flex items-center gap-2 text-xs font-bold text-forest">
                  <BadgeCheck size={15} /> Verified account
                </p>
                <p className="mt-2 text-xs leading-5 text-muted">
                  Wholesale pricing is active on your business account.
                </p>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat
                label="Account status"
                value="Verified"
                detail="Approved business"
                icon={<BadgeCheck />}
              />
              <Stat
                label="Orders this year"
                value={String(orders.length)}
                detail="Keep growing"
                icon={<ClipboardList />}
              />
              <Stat
                label="Saved this year"
                value={money(orders.reduce((s, o) => s + Math.round(o.subtotal * 0.08), 0))}
                detail="Estimated wholesale savings"
                icon={<Sparkles />}
              />
            </div>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_300px]">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="display text-2xl font-extrabold">Recent orders</h2>
                  <Link className="text-sm font-bold text-forest hover:underline" to="/contact">
                    Get statement help
                  </Link>
                </div>
                {orders.length ? (
                  <div className="mt-5 grid gap-3">
                    {orders.map((o) => (
                      <OrderRow key={o.id} order={o} />
                    ))}
                  </div>
                ) : (
                  <Empty
                    title="Your first order is waiting"
                    body="Your order history will appear here once you checkout."
                    action={
                      <Link className="btn-primary" to="/catalogue">
                        Browse products
                      </Link>
                    }
                  />
                )}
              </div>

              <div>
                <h2 className="display text-2xl font-extrabold">Business profile</h2>
                <div className="panel mt-5 p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest">
                      <Building2 size={19} />
                    </span>
                    <div>
                      <b>{user.businessName}</b>
                      <p className="text-xs text-muted">{user.brNumber}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 border-t border-line pt-5 text-sm">
                    <p>
                      <span className="block text-xs text-muted">Contact</span>
                      {user.contactName}
                    </p>
                    <p>
                      <span className="block text-xs text-muted">Email</span>
                      {user.email}
                    </p>
                    <p>
                      <span className="block text-xs text-muted">Address</span>
                      {user.address}
                    </p>
                  </div>
                  <Link className="btn-secondary mt-5 w-full" to="/contact">
                    Update profile details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function Stat({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="panel panel-lift p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest">
          {icon}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted">{label}</span>
      </div>
      <p className="display num mt-5 text-3xl font-extrabold">{value}</p>
      <p className="mt-1 text-xs text-muted">{detail}</p>
    </div>
  );
}

function OrderRow({ order }: { order: Order }) {
  const navigate = useNavigate();
  const reorder = useTradeStore((s) => s.reorder);
  return (
    <div className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-sand text-forest">
          <Package size={19} />
        </span>
        <div>
          <b>{order.reference}</b>
          <p className="num mt-1 text-xs text-muted">
            {new Date(order.createdAt).toLocaleDateString('en-GB')} ·{' '}
            {order.items.reduce((s, i) => s + i.quantity, 0)} units
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 sm:justify-end sm:border-0 sm:pt-0">
        <div className="text-right">
          <b className="num">{money(order.total)}</b>
          <p className="mt-1 text-xs text-muted">
            {order.paymentMethod === 'cash' ? 'Pending collection' : 'Pending verification'}
          </p>
        </div>
        <span className="badge badge-forest">{order.status}</span>
        <button
          type="button"
          className="btn-secondary px-3 py-2 text-xs"
          onClick={() => {
            reorder(order.id);
            navigate('/cart');
          }}
        >
          Reorder
        </button>
      </div>
    </div>
  );
}

function ContentPage({ title, eyebrow, body }: { title: string; eyebrow: string; body: string[] }) {
  return (
    <Layout>
      <div className="border-b border-line bg-sand">
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: eyebrow }]} />
          <span className="eyebrow mt-8 block">{eyebrow}</span>
          <h1 className="display mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">
            {title}
          </h1>
        </div>
      </div>
      <div className="container-shell grid min-h-[420px] gap-10 py-14 lg:grid-cols-[1fr_300px]">
        <div className="max-w-3xl">
          <div className="grid gap-5 text-lg leading-8 text-muted">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <aside>
          <div className="panel p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest">
                <Headphones size={19} />
              </span>
              <div>
                <b className="text-sm">Talk to TradeSupply</b>
                <p className="text-xs text-muted">Mon–Sat, 8:00–17:00</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 border-t border-line pt-5 text-sm text-muted">
              <a
                className="flex items-center gap-2 hover:text-forest"
                href={`mailto:${brand.supportEmail}`}
              >
                <Mail size={15} className="text-forest" /> {brand.supportEmail}
              </a>
              <a className="flex items-center gap-2 hover:text-forest" href={`tel:${brand.phone}`}>
                <Phone size={15} className="text-forest" /> {brand.phone}
              </a>
              <p className="flex items-center gap-2">
                <MapPin size={15} className="text-forest" /> Colombo, Sri Lanka
              </p>
            </div>
            <Link className="btn-secondary mt-5 w-full" to="/catalogue">
              Browse catalogue
            </Link>
          </div>
        </aside>
      </div>
    </Layout>
  );
}

type AdminSection = 'overview' | 'products' | 'orders' | 'businesses' | 'settings';

function Admin() {
  const { products: ps, orders, reset, updateProductPrice } = useTradeStore();
  const [section, setSection] = useState<AdminSection>('overview');
  const [notice, setNotice] = useState('');
  const navigation: Array<{ id: AdminSection; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={17} /> },
    { id: 'products', label: 'Products & inventory', icon: <Package size={17} /> },
    { id: 'orders', label: 'Orders', icon: <ClipboardList size={17} /> },
    { id: 'businesses', label: 'Business approvals', icon: <Users size={17} /> },
    { id: 'settings', label: 'Demo settings', icon: <Settings size={17} /> },
  ];

  const priceRows = section === 'products' ? ps : ps.slice(0, 6);

  return (
    <div className="min-h-screen bg-sand">
      <a className="skip-link" href="#admin-main-content">
        Skip to main content
      </a>
      <div className="border-b border-line bg-ink text-white">
        <div className="container-shell flex min-h-16 flex-wrap items-center justify-between gap-3 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
          <Link to="/" className="display flex min-w-0 items-center gap-2 font-extrabold">
            {brand.name}
            <span className="text-amber">.</span>
            <span className="ml-2 hidden text-xs font-medium text-white/50 sm:inline">
              Supplier console
            </span>
          </Link>
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-mint-strong"
          >
            View storefront <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="container-shell grid gap-8 py-10 lg:grid-cols-[230px_1fr]">
        <aside>
          <p className="eyebrow">Control centre</p>
          <nav className="mt-5 grid gap-1" aria-label="Supplier console sections">
            {navigation.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={section === item.id ? 'page' : undefined}
                onClick={() => {
                  setSection(item.id);
                  setNotice('');
                }}
                className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  section === item.id
                    ? 'bg-white text-forest shadow-sm'
                    : 'text-muted hover:bg-white/70 hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
                {item.id === 'businesses' && <span className="badge badge-amber">3</span>}
              </button>
            ))}
          </nav>
          <div className="panel mt-6 hidden p-4 lg:block">
            <p className="flex items-center gap-2 text-xs font-bold text-forest">
              <ShieldCheck size={15} /> Demo environment
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              All customers, orders, and payments are simulated locally in this browser.
            </p>
          </div>
        </aside>

        <main id="admin-main-content" className="min-w-0">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Supplier console</span>
              <h1 className="display mt-2 text-4xl font-extrabold">
                {section === 'overview'
                  ? 'Good morning, admin.'
                  : navigation.find((n) => n.id === section)?.label}
              </h1>
              <p className="mt-2 text-sm text-muted">
                Manage your demonstration storefront and customer operations.
              </p>
            </div>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                reset();
                setNotice('Demo data has been reset.');
              }}
            >
              Reset demonstration data
            </button>
          </div>
          {notice && (
            <p className="mt-5 rounded-xl border border-mint-strong bg-mint p-4 text-sm font-bold text-forest">
              {notice}
            </p>
          )}

          {(section === 'overview' || section === 'settings') && (
            <>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Stat
                  label="Catalogue"
                  value={String(ps.length)}
                  detail="Active products"
                  icon={<Package />}
                />
                <Stat
                  label="Orders"
                  value={String(orders.length)}
                  detail="All time"
                  icon={<ClipboardList />}
                />
                <Stat label="Pending review" value="3" detail="Businesses" icon={<UserPlus />} />
              </div>
              <section className="mt-10">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="display text-2xl font-extrabold">Pricing configuration</h2>
                  <span className="badge badge-forest">Live in demo storefront</span>
                </div>
                <PriceTable products={priceRows} onChange={updateProductPrice} />
              </section>
              {section === 'overview' && (
                <section className="mt-10">
                  <h2 className="display text-2xl font-extrabold">Operations checklist</h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <Checklist
                      icon={<Building2 />}
                      title="Review business applications"
                      detail="3 accounts are awaiting verification"
                    />
                    <Checklist
                      icon={<CreditCard />}
                      title="Verify bank transfers"
                      detail="All demo payments are simulated"
                    />
                    <Checklist
                      icon={<Truck />}
                      title="Transport fees"
                      detail="Default delivery fee: LKR 2,000"
                    />
                    <Checklist
                      icon={<ShieldCheck />}
                      title="System status"
                      detail="Mock services operational"
                    />
                  </div>
                </section>
              )}
              {section === 'settings' && (
                <section className="mt-10">
                  <h2 className="display text-2xl font-extrabold">About this demo</h2>
                  <div className="panel mt-5 grid gap-4 p-6 text-sm leading-6 text-muted sm:grid-cols-2">
                    <p>
                      <b className="text-ink">Local-first state.</b> Accounts, cart, and orders live
                      in browser storage for presentations only.
                    </p>
                    <p>
                      <b className="text-ink">Simulated payments.</b> No card data, passwords, or
                      documents are collected or stored.
                    </p>
                  </div>
                </section>
              )}
            </>
          )}

          {section === 'products' && (
            <section className="mt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="display text-2xl font-extrabold">All product lines</h2>
                <span className="badge badge-neutral">{ps.length} active</span>
              </div>
              <PriceTable products={ps} onChange={updateProductPrice} />
            </section>
          )}

          {section === 'orders' && (
            <section className="mt-8">
              <h2 className="display text-2xl font-extrabold">Customer orders</h2>
              {orders.length ? (
                <div className="panel mt-5 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                    <caption className="sr-only">Customer orders</caption>
                    <thead className="border-b border-line bg-white text-[11px] font-extrabold uppercase tracking-wider text-muted">
                      <tr>
                        <th scope="col" className="px-4 py-3">Reference</th>
                        <th scope="col" className="px-4 py-3">Date</th>
                        <th scope="col" className="px-4 py-3">Payment</th>
                        <th scope="col" className="px-4 py-3">Status</th>
                        <th scope="col" className="px-4 py-3 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-line last:border-0">
                          <td className="px-4 py-3 font-bold">{order.reference}</td>
                          <td className="px-4 py-3 text-muted">
                            {new Date(order.createdAt).toLocaleDateString('en-GB')}
                          </td>
                          <td className="px-4 py-3 capitalize text-muted">{order.paymentMethod}</td>
                          <td className="px-4 py-3">
                            <span className="badge badge-forest">{order.status}</span>
                          </td>
                          <td className="num px-4 py-3 text-right font-bold">
                            {money(order.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <Empty
                  title="No orders yet"
                  body="Orders placed in the storefront will appear here."
                />
              )}
            </section>
          )}

          {section === 'businesses' && (
            <section className="mt-8">
              <h2 className="display text-2xl font-extrabold">Business approvals</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {['Harvest Home Retail', 'Café Nine', 'Lanka Office Supplies'].map((name) => (
                  <div key={name} className="panel p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest">
                      <Building2 size={18} />
                    </span>
                    <b className="mt-4 block text-sm">{name}</b>
                    <p className="mt-1 text-xs text-muted">Awaiting verification</p>
                    <button
                      type="button"
                      className="btn-secondary mt-4 w-full py-2 text-xs"
                      onClick={() => setNotice('Demo: business approvals are simulated.')}
                    >
                      Review application
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function PriceTable({
  products: rows,
  onChange,
}: {
  products: Product[];
  onChange: (id: string, price: number) => void;
}) {
  return (
    <div className="panel mt-5 overflow-x-auto">
      <div className="grid min-w-[620px] grid-cols-[1fr_130px_130px_100px] gap-4 border-b border-line bg-white px-4 py-3 text-[11px] font-extrabold uppercase tracking-wider text-muted">
        <span>Product</span>
        <span>Base price</span>
        <span>50+ units</span>
        <span>Stock</span>
      </div>
      {rows.map((p) => (
        <div
          key={p.id}
          className="grid min-w-[620px] grid-cols-[1fr_130px_130px_100px] items-center gap-4 border-b border-line px-4 py-3 last:border-0"
        >
          <div className="min-w-0">
            <b className="block truncate text-sm">{p.name}</b>
            <p className="text-xs text-muted">
              {p.sku} · {p.category}
            </p>
          </div>
          <label className="text-sm">
            <span className="sr-only">Base price for {p.name}</span>
            <input
              className="field num mt-0"
              type="number"
              value={p.price}
              onChange={(e) => onChange(p.id, Number(e.target.value))}
            />
          </label>
          <span className="num text-sm font-bold text-forest">
            {money(Math.round(p.price * 0.88))}
          </span>
          <span className="num text-xs text-muted">{p.stock} available</span>
        </div>
      ))}
    </div>
  );
}

function Checklist({
  icon,
  title,
  detail,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div className="panel flex items-center gap-4 p-5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint text-forest">
        {icon}
      </span>
      <div className="min-w-0">
        <b className="block text-sm">{title}</b>
        <p className="mt-1 text-xs text-muted">{detail}</p>
      </div>
      <ChevronRight className="ml-auto shrink-0 text-ink/25" size={18} />
    </div>
  );
}

function Protected({ children }: { children: React.ReactNode }) {
  const user = useTradeStore((s) => s.user);
  return user ? <>{children}</> : <Navigate to="/login" />;
}
function RouterRoot() {
  return <Outlet />;
}

const rootRoute = createRootRoute({
  component: RouterRoot,
  shellComponent: ({ children }) => (
    <>
      <HeadContent />
      {children}
    </>
  ),
  notFoundComponent: () => <Navigate to="/" />,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
  head: seo.home,
});
const catalogueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalogue',
  component: Catalogue,
  head: seo.catalogue,
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/$id',
  component: ProductDetail,
  head: ({ params }) => seo.product(params.id),
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: Cart,
  head: seo.cart,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
  head: seo.login,
});
const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: Register,
  head: seo.register,
});
const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: () => (
    <Protected>
      <Checkout />
    </Protected>
  ),
  head: seo.checkout,
});
const confirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/confirmation/$id',
  component: () => (
    <Protected>
      <Confirmation />
    </Protected>
  ),
  head: ({ params }) => seo.confirmation(params.id),
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <Protected>
      <Dashboard />
    </Protected>
  ),
  head: seo.dashboard,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: () => (
    <ContentPage
      eyebrow="About TradeSupply"
      title="A steady partner for ambitious businesses."
      body={[
        'We believe wholesale should feel like a competitive advantage, not a weekly admin task. TradeSupply connects independent retailers, cafés, hospitality teams, and makers with dependable stock and a better way to buy.',
        'Our teams combine local market knowledge with a simple digital ordering experience: clear pricing, practical fulfilment, and support when you need it.',
      ]}
    />
  ),
  head: seo.about,
});
const visionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vision',
  component: () => (
    <ContentPage
      eyebrow="Our vision & mission"
      title="Make every business easier to run."
      body={[
        'Our vision is a more connected, resilient network of businesses across Sri Lanka — where good operators can spend less time chasing stock and more time serving their customers.',
        'Our mission is to make wholesale access clear, fair, and dependable through thoughtful technology and human service.',
      ]}
    />
  ),
  head: seo.vision,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: () => (
    <ContentPage
      eyebrow="Contact us"
      title="Let’s make your next order easier."
      body={[
        `Talk to our team at ${brand.supportEmail} or ${brand.phone}. We’re available Monday to Saturday, 8:00 AM to 5:00 PM.`,
        'For this prototype, contact links are informational. In production they can be connected to your CRM or support inbox.',
      ]}
    />
  ),
  head: seo.contact,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: () => (
    <ContentPage
      eyebrow="Privacy policy"
      title="Your business data deserves care."
      body={[
        'TradeSupply is a demonstration prototype. It stores only non-sensitive session, cart, and order data in your browser so you can explore the experience.',
        'Never enter real passwords, card details, or sensitive business documents into this demo. A production deployment would add audited authentication, consent, retention, and access controls.',
      ]}
    />
  ),
  head: seo.privacy,
});
const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms',
  component: () => (
    <ContentPage
      eyebrow="Terms & conditions"
      title="A clear agreement for every order."
      body={[
        'This prototype is for evaluation and presentation only. Product availability, prices, order statuses, and payment confirmations are simulated.',
        'A production service would publish binding commercial terms, delivery policies, returns rules, and payment conditions before accepting orders.',
      ]}
    />
  ),
  head: seo.terms,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: Admin,
  head: seo.admin,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  catalogueRoute,
  productRoute,
  cartRoute,
  loginRoute,
  registerRoute,
  checkoutRoute,
  confirmationRoute,
  dashboardRoute,
  aboutRoute,
  visionRoute,
  contactRoute,
  privacyRoute,
  termsRoute,
  adminRoute,
]);

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
