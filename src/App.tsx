/* Route-bound views are intentionally co-located until each feature page is split further. */
/* eslint-disable react-refresh/only-export-components */
import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Outlet, createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  LockKeyhole,
  Mail,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Truck,
  UserPlus,
  X,
} from 'lucide-react';
import { brand, money } from './lib/config';
import { categoriesList, demoBusiness, products, warehouses } from './mocks/data';
import { getPrice, cartTotals } from './services/pricing';
import { getTransportCharge } from './services/transport';
import { useTradeStore } from './stores/useTradeStore';
import type { Order } from './types';
import { Link, Navigate, useNavigate, useParams } from './app/routing';
import { Layout } from './components/layout/SiteShell';
import {
  magicLinkSchema,
  registrationSchema,
  type MagicLinkValues,
  type RegistrationValues,
} from './features/authentication/validation';

function Home() {
  return (
    <Layout>
      <section className="overflow-hidden bg-sand">
        <div className="container-shell grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="eyebrow">Wholesale, without the wait</span>
            <h1 className="display mt-5 max-w-2xl text-5xl font-bold leading-[1.04] tracking-[-.05em] sm:text-7xl">
              Stock your shelves with <span className="text-forest">confidence.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-ink/65">
              TradeSupply brings dependable products, volume pricing, and flexible fulfilment
              together in one calm, simple workspace for your business.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="btn-primary" to="/catalogue">
                Browse the catalogue <ArrowRight size={17} />
              </Link>
              <Link className="btn-secondary" to="/register">
                Open a business account
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-7 text-sm text-ink/65">
              <span className="flex items-center gap-2">
                <Check className="text-forest" size={18} /> Volume pricing
              </span>
              <span className="flex items-center gap-2">
                <Check className="text-forest" size={18} /> Pickup or delivery
              </span>
              <span className="flex items-center gap-2">
                <Check className="text-forest" size={18} /> Local support
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-mint/70 rotate-3" />
            <div className="relative overflow-hidden rounded-[2rem] bg-forest">
              <img
                src={products[0].image}
                alt="Colourful fresh produce"
                className="h-[470px] w-full object-cover opacity-90 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 text-white">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-mint">
                      Made for business
                    </p>
                    <p className="display mt-2 text-3xl font-bold">Better buying starts here.</p>
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-amber text-ink">
                    <ArrowRight />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="grid gap-8 md:grid-cols-3">
          <Benefit
            icon={<Sparkles />}
            title="Prices that reward volume"
            body="Transparent tiers show you exactly what you save as your order grows."
          />
          <Benefit
            icon={<Truck />}
            title="Fulfilment that fits"
            body="Collect from a nearby warehouse or let us bring your order to you."
          />
          <Benefit
            icon={<ShieldCheck />}
            title="A partner you can trust"
            body="Verified business accounts, clear order status, and support from real people."
          />
        </div>
      </section>
      <section className="container-shell pb-16">
        <div className="flex items-end justify-between">
          <div>
            <span className="eyebrow">Popular this week</span>
            <h2 className="display mt-3 text-3xl font-bold">Reliable essentials</h2>
          </div>
          <Link
            className="hidden items-center gap-2 text-sm font-bold text-forest sm:flex"
            to="/catalogue"
          >
            View all products <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} productId={p.id} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
function Benefit({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="border-t-2 border-forest pt-5">
      <span className="text-forest">{icon}</span>
      <h3 className="display mt-5 text-xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/60">{body}</p>
    </div>
  );
}
function ProductCard({ productId }: { productId: string }) {
  const product = products.find((p) => p.id === productId)!;
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  return (
    <article className="group">
      <Link to={`/products/${product.id}`} className="block overflow-hidden rounded-2xl bg-sand">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-forest">
              {product.category}
            </p>
            <Link to={`/products/${product.id}`} className="mt-1 block font-bold hover:text-forest">
              {product.name}
            </Link>
          </div>
          {user ? (
            <button
              aria-label={`Add ${product.name} to cart`}
              onClick={() => add(product.id, product.moq)}
              className="rounded-full bg-mint p-2 text-forest transition hover:bg-forest hover:text-white"
            >
              <Plus size={17} />
            </button>
          ) : (
            <Link
              aria-label={`Sign in to order ${product.name}`}
              to="/login"
              className="rounded-full bg-mint p-2 text-forest transition hover:bg-forest hover:text-white"
            >
              <LockKeyhole size={17} />
            </Link>
          )}
        </div>
        <div className="mt-3 flex items-end justify-between">
          <span className="font-bold text-forest">
            {user ? (
              <>
                {money(product.price)}{' '}
                <small className="font-normal text-ink/50">/{product.unit}</small>
              </>
            ) : (
              'Sign in to view price'
            )}
          </span>
          {user && <span className="text-xs text-ink/50">MOQ {product.moq}</span>}
        </div>
      </div>
    </article>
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
  return (
    <Layout>
      <div className="container-shell py-14">
        <div className="max-w-2xl">
          <span className="eyebrow">The catalogue</span>
          <h1 className="display mt-3 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
            Built for your next order.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/60">
            Browse everyday essentials with prices that get better as you buy more.
          </p>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-b border-ink/10 pb-5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" size={18} />
            <input
              className="field mt-0 pl-11"
              aria-label="Search products"
              placeholder="Search products or SKU"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-auto">
            {['All', ...categoriesList].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${category === c ? 'bg-ink text-white' : 'bg-white text-ink/60'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <select
            aria-label="Sort products"
            className="field mt-0 w-auto"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
          <button
            aria-label="Toggle list view"
            onClick={() => setList(!list)}
            className="hidden rounded-xl border border-ink/10 p-3 sm:block"
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>
        <div
          className={
            list ? 'mt-8 grid gap-4' : 'mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4'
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
    </Layout>
  );
}
function ListProduct({ productId }: { productId: string }) {
  const p = products.find((x) => x.id === productId)!;
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  return (
    <div className="panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
      <img src={p.image} alt={p.name} className="h-28 w-full rounded-xl object-cover sm:w-36" />
      <div className="flex-1">
        <span className="eyebrow">{p.category}</span>
        <Link to={`/products/${p.id}`} className="mt-1 block text-lg font-bold">
          {p.name}
        </Link>
        <p className="mt-1 text-sm text-ink/55">
          {p.packSize} · {p.stock} in stock
        </p>
      </div>
      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
        <b className="text-forest">{user ? money(p.price) : 'Sign in to view price'}</b>
        {user ? (
          <button className="btn-primary px-4 py-2" onClick={() => add(p.id, p.moq)}>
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
function ProductDetail() {
  const { id } = useParams();
  const p = products.find((x) => x.id === id);
  const user = useTradeStore((s) => s.user);
  const add = useTradeStore((s) => s.addToCart);
  const [quantity, setQuantity] = useState(p?.moq ?? 1);
  if (!p) return <Navigate to="/catalogue" />;
  const pricing = user ? getPrice(p, quantity) : null;
  return (
    <Layout>
      <div className="container-shell py-14">
        <Link
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-ink/60"
          to="/catalogue"
        >
          <ChevronLeft size={17} /> Back to catalogue
        </Link>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl bg-sand">
            <img src={p.image} alt={p.name} className="h-[520px] w-full object-cover" />
          </div>
          <div className="py-3">
            <span className="eyebrow">
              {p.category} · {p.sku}
            </span>
            <h1 className="display mt-4 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
              {p.name}
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink/60">{p.description}</p>
            {user && pricing ? (
              <>
                <div className="mt-8 border-y border-ink/10 py-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-sm text-ink/50">Your unit price</span>
                      <div className="mt-1 text-3xl font-bold text-forest">
                        {money(pricing.unitPrice)}
                      </div>
                    </div>
                    <div className="text-right text-sm text-ink/50">
                      {p.packSize}
                      <br />
                      MOQ {p.moq} {p.unit}s
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-5 gap-1">
                    {p.slabs.map((s, i) => (
                      <div
                        key={i}
                        className={`rounded-lg px-2 py-2 text-center text-[10px] ${pricing.slab === s ? 'bg-mint font-bold text-forest' : 'bg-sand text-ink/60'}`}
                      >
                        <b>
                          {s.minQuantity}
                          {s.maxQuantity ? `–${s.maxQuantity}` : '+'}
                        </b>
                        <br />
                        {s.value}% off
                      </div>
                    ))}
                  </div>
                  {pricing.nextSlab && (
                    <p className="mt-4 text-sm font-bold text-forest">
                      Add {pricing.unitsToNext} more to unlock {pricing.nextSlab.value}% off
                    </p>
                  )}
                </div>
                <div className="mt-7 flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-ink/15">
                    <button
                      className="p-3"
                      onClick={() => setQuantity(Math.max(p.moq, quantity - 1))}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="min-w-10 text-center font-bold">{quantity}</span>
                    <button
                      className="p-3"
                      onClick={() => setQuantity(Math.min(p.stock, quantity + 1))}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  <button className="btn-primary flex-1" onClick={() => add(p.id, quantity)}>
                    Add {quantity} to order <ShoppingBag size={17} />
                  </button>
                </div>
                <p className="mt-4 text-xs text-ink/50">
                  Estimated line total: {money(pricing.total)} · {p.stock} available
                </p>
              </>
            ) : (
              <div className="panel mt-8 p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                    <LockKeyhole size={20} />
                  </span>
                  <div>
                    <h2 className="font-bold">Business pricing is private</h2>
                    <p className="mt-2 text-sm leading-6 text-ink/60">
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
          </div>
        </div>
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
          <span className="eyebrow">Your order</span>
          <h1 className="display mt-3 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
            Shopping cart
          </h1>
          <div className="panel mt-8 grid place-items-center px-5 py-16 text-center sm:py-20">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mint text-forest">
              <LockKeyhole size={24} />
            </span>
            <h2 className="display mt-5 text-2xl font-bold">Sign in to view your order</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-ink/60">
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
        <span className="eyebrow">Your order</span>
        <h1 className="display mt-3 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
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
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="line-clamp-2 text-sm font-bold sm:text-base">
                          {product.name}
                        </h2>
                        <p className="mt-1 text-xs text-ink/50">
                          {pricing.slab.value}% volume tier · {money(pricing.unitPrice)} /{' '}
                          {product.unit}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-ink/40 hover:text-coral"
                      >
                        <X size={18} />
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                      <div className="flex items-center rounded-full border border-ink/15">
                        <button
                          className="px-3 py-1.5"
                          onClick={() =>
                            updateQuantity(product.id, Math.max(product.moq, quantity - 1))
                          }
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm font-bold">{quantity}</span>
                        <button
                          className="px-3 py-1.5"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <b>{money(pricing.total)}</b>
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
    <div className="panel h-fit p-5 sm:p-6">
      <h2 className="display text-xl font-bold">Order summary</h2>
      <div className="mt-6 grid gap-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <span className="min-w-0 text-ink/60">Original product total</span>
          <span className="shrink-0">{money(totals.original)}</span>
        </div>
        <div className="flex items-start justify-between gap-4 text-forest">
          <span>Wholesale savings</span>
          <span className="shrink-0">− {money(totals.discount)}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-ink/60">Transport</span>
          <span className="shrink-0">{totals.transport ? money(totals.transport) : 'Free'}</span>
        </div>
        {totals.surcharge > 0 && (
          <div className="flex items-start justify-between gap-4">
            <span className="text-ink/60">Card surcharge (3.5%)</span>
            <span className="shrink-0">{money(totals.surcharge)}</span>
          </div>
        )}
        <div className="my-2 border-t border-ink/10" />
        <div className="flex items-start justify-between gap-4 text-lg font-bold">
          <span>Total payable</span>
          <span className="shrink-0 text-forest">{money(totals.total)}</span>
        </div>
      </div>
      {!checkout && (
        <Link className="btn-primary mt-7 w-full" to="/checkout">
          Continue to checkout <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}
function Empty({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className="panel mt-10 grid place-items-center px-5 py-20 text-center">
      <Package className="text-forest" size={32} />
      <h2 className="display mt-5 text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-ink/55">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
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
      <div className="container-shell grid min-h-[650px] place-items-center py-14">
        <div className="w-full max-w-md">
          <div className="text-center">
            <span className="grid mx-auto h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
              <Building2 />
            </span>
            <h1 className="display mt-6 text-4xl font-bold sm:text-5xl">Welcome back</h1>
            <p className="mt-3 text-sm text-ink/55">Sign in to manage your business orders.</p>
          </div>
          <div className="panel mt-8 p-7">
            {!magicLinkSent ? (
              <form noValidate onSubmit={sendMagicLink}>
                <div className="rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm leading-6">
                  <b>Sign in with your business email</b>
                  <p className="mt-1 text-ink/60">
                    We’ll send a secure magic link. This demonstration simulates delivery and never
                    stores passwords.
                  </p>
                </div>
                <label className="mt-6 block text-sm font-bold">
                  Business email
                  <input
                    className="field"
                    type="email"
                    autoComplete="email"
                    placeholder="you@business.com"
                    {...registerField('email')}
                  />
                </label>
                {errors.email && <p className="mt-3 text-sm text-coral">{errors.email.message}</p>}
                <button className="btn-primary mt-6 w-full" type="submit">
                  Send magic link <Mail size={17} />
                </button>
              </form>
            ) : (
              <div className="text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest">
                  <Mail />
                </span>
                <h2 className="display mt-5 text-2xl font-bold">Check your inbox</h2>
                <p className="mt-3 text-sm leading-6 text-ink/60">
                  A simulated magic link was sent to <b className="text-ink">{magicLinkEmail}</b>.
                </p>
                <button className="btn-primary mt-6 w-full" onClick={completeMagicLink}>
                  Open simulated magic link <ArrowRight size={17} />
                </button>
                <button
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
          <p className="mt-5 text-center text-xs text-ink/45">
            Demo magic-link authentication only. Production would validate a server-issued token.
          </p>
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
        <div className="container-shell grid min-h-[650px] place-items-center py-14">
          <div className="max-w-md text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint text-forest">
              <Check size={30} />
            </span>
            <h1 className="display mt-7 text-4xl font-bold">Check your email</h1>
            <p className="mt-4 leading-7 text-ink/60">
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
      <div className="container-shell py-14">
        <div className="mx-auto max-w-2xl">
          <span className="eyebrow">Join TradeSupply</span>
          <h1 className="display mt-3 text-4xl font-bold tracking-[-.04em] sm:text-5xl">
            A better way to buy for your business.
          </h1>
          <p className="mt-5 text-lg text-ink/60">
            Tell us a little about your business. This is a demonstration form — never submit real
            passwords or sensitive documents. Sign-in uses email magic links only.
          </p>
          <form className="panel mt-10 p-6 sm:p-9" noValidate onSubmit={submit}>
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
                  className="field file:mr-4 file:rounded-full file:border-0 file:bg-mint file:px-3 file:py-2 file:font-bold"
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
  return (
    <label className="text-sm font-bold">
      {label}
      <input className="field" type={type} placeholder={placeholder} {...registration} />
      {error && <span className="mt-1 block text-xs font-normal text-coral">{error}</span>}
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
  return (
    <Layout>
      <div className="container-shell py-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="eyebrow">Secure demo checkout</span>
            <h1 className="display mt-3 text-4xl font-bold sm:text-5xl">Complete your order</h1>
          </div>
          <span className="hidden rounded-full bg-mint px-4 py-2 text-xs font-bold text-forest sm:block">
            Step {step} of 3
          </span>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-7 grid grid-cols-3 gap-2">
              {['Business & fulfilment', 'Payment method', 'Review'].map((label, i) => (
                <button
                  key={label}
                  onClick={() => i + 1 < step && setStep(i + 1)}
                  className={`border-b-2 pb-3 text-left text-xs font-bold sm:text-sm ${step === i + 1 ? 'border-forest text-forest' : step > i + 1 ? 'border-mint text-ink/50' : 'border-ink/10 text-ink/35'}`}
                >
                  {i + 1}. {label}
                </button>
              ))}
            </div>
            <div className="panel p-6 sm:p-8">
              {step === 1 && (
                <>
                  <h2 className="display text-2xl font-bold">How should we fulfil it?</h2>
                  <p className="mt-2 text-sm text-ink/55">
                    Ordering as <b>{user.businessName}</b> · {user.address}
                  </p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <Option
                      active={fulfilment === 'pickup'}
                      icon={<Package />}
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
                      <label className="text-sm font-bold">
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
                      <p className="mt-3 text-xs text-ink/50">
                        {warehouses.find((w) => w.id === warehouseId)?.hours}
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
                  <button className="btn-primary mt-8 w-full sm:w-auto" onClick={() => setStep(2)}>
                    Continue to payment <ArrowRight size={17} />
                  </button>
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="display text-2xl font-bold">Choose payment</h2>
                  <p className="mt-2 text-sm text-ink/55">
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
                    <div className="mt-5 rounded-xl bg-sand p-4 text-sm">
                      <b>Demo bank details</b>
                      <p className="mt-2 text-ink/60">
                        TradeSupply Collections
                        <br />
                        Commercial Bank · 1234567890
                        <br />
                        Reference generated after confirmation
                      </p>
                    </div>
                  )}
                  <div className="mt-8 flex gap-3">
                    <button className="btn-secondary" onClick={() => setStep(1)}>
                      Back
                    </button>
                    <button className="btn-primary flex-1 sm:flex-none" onClick={() => setStep(3)}>
                      Review order <ArrowRight size={17} />
                    </button>
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <h2 className="display text-2xl font-bold">Review and confirm</h2>
                  <div className="mt-7 grid gap-4 text-sm">
                    <div className="flex flex-col gap-1 border-b border-ink/10 pb-4 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-ink/50">Fulfilment</span>
                      <b className="break-words sm:text-right">
                        {fulfilment === 'pickup'
                          ? warehouses.find((w) => w.id === warehouseId)?.name
                          : deliveryAddress || 'Delivery address to be confirmed'}
                      </b>
                    </div>
                    <div className="flex flex-col gap-1 border-b border-ink/10 pb-4 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-ink/50">Payment</span>
                      <b className="break-words sm:text-right">
                        {payment === 'cash'
                          ? 'Cash at warehouse'
                          : payment === 'bank'
                            ? 'Bank transfer'
                            : 'Card payment'}
                      </b>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                      <span className="text-ink/50">Items</span>
                      <b className="break-words sm:text-right">
                        {lines.reduce((s, l) => s + l.quantity, 0)} units across {lines.length}{' '}
                        lines
                      </b>
                    </div>
                  </div>
                  <div className="mt-8 flex gap-3">
                    <button className="btn-secondary" onClick={() => setStep(2)}>
                      Back
                    </button>
                    <button className="btn-primary flex-1" onClick={submit}>
                      Confirm order <Check size={17} />
                    </button>
                  </div>
                </>
              )}
            </div>
            <Summary totals={totals} checkout />
          </div>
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
      onClick={onClick}
      className={`rounded-2xl border p-5 text-left ${active ? 'border-forest bg-mint/40' : 'border-ink/10'}`}
    >
      <span className={`${active ? 'text-forest' : 'text-ink/40'}`}>{icon}</span>
      <b className="mt-4 block">{title}</b>
      <span className="mt-1 block text-xs text-ink/55">{body}</span>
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
      onClick={props.onClick}
      className={`flex items-center gap-4 rounded-xl border p-4 text-left ${props.active ? 'border-forest bg-mint/40' : 'border-ink/10'}`}
    >
      <span className="text-forest">{props.icon}</span>
      <span className="min-w-0 flex-1">
        <b className="block">{props.title}</b>
        <span className="mt-1 block text-xs text-ink/55">{props.body}</span>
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
            <Check size={32} />
          </span>
          <span className="eyebrow mt-7 block">Order confirmed</span>
          <h1 className="display mt-3 text-4xl font-bold sm:text-5xl">You’re all set.</h1>
          <p className="mt-5 leading-7 text-ink/60">
            Your order reference is <b className="text-ink">{order.reference}</b>. We’ll keep you
            updated as it moves through fulfilment.
          </p>
          <div className="panel mt-8 p-6 text-left">
            <div className="flex justify-between text-sm">
              <span className="text-ink/50">Total payable</span>
              <b className="text-forest">{money(order.total)}</b>
            </div>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-ink/50">Payment status</span>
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
  const { user, orders, logout } = useTradeStore();
  if (!user) return <Navigate to="/login" />;
  return (
    <Layout>
      <div className="container-shell py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Business workspace</span>
            <h1 className="display mt-3 text-4xl font-bold sm:text-5xl">
              Good morning, {user.contactName.split(' ')[0]}.
            </h1>
            <p className="mt-3 text-ink/55">Here’s the latest from {user.businessName}.</p>
          </div>
          <div className="flex gap-3">
            <Link className="btn-primary" to="/catalogue">
              New order <Plus size={17} />
            </Link>
            <button className="btn-secondary" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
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
            detail="Wholesale savings"
            icon={<Sparkles />}
          />
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="display text-2xl font-bold">Recent orders</h2>
              <button className="text-sm font-bold text-forest">Download statements</button>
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
            <h2 className="display text-2xl font-bold">Business profile</h2>
            <div className="panel mt-5 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-forest">
                  <Building2 size={19} />
                </span>
                <div>
                  <b>{user.businessName}</b>
                  <p className="text-xs text-ink/50">{user.brNumber}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 border-t border-ink/10 pt-5 text-sm">
                <p>
                  <span className="block text-xs text-ink/45">Contact</span>
                  {user.contactName}
                </p>
                <p>
                  <span className="block text-xs text-ink/45">Email</span>
                  {user.email}
                </p>
                <p>
                  <span className="block text-xs text-ink/45">Address</span>
                  {user.address}
                </p>
              </div>
              <button className="btn-secondary mt-5 w-full">Manage profile</button>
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
    <div className="panel p-5">
      <div className="flex items-start justify-between">
        <span className="text-forest">{icon}</span>
        <span className="text-xs text-ink/45">{label}</span>
      </div>
      <p className="display mt-5 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-ink/50">{detail}</p>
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
          <p className="mt-1 text-xs text-ink/50">
            {new Date(order.createdAt).toLocaleDateString('en-GB')} ·{' '}
            {order.items.reduce((s, i) => s + i.quantity, 0)} units
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
        <div className="text-right">
          <b>{money(order.total)}</b>
          <p className="mt-1 text-xs text-ink/50">
            {order.paymentMethod === 'cash' ? 'Pending collection' : 'Pending verification'}
          </p>
        </div>
        <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">
          {order.status}
        </span>
        <button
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
      <div className="container-shell grid min-h-[600px] max-w-4xl content-center py-20">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display mt-4 text-4xl font-bold tracking-[-.04em] sm:text-5xl">{title}</h1>
        <div className="mt-8 grid gap-5 text-lg leading-8 text-ink/65">
          {body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Layout>
  );
}
function Admin() {
  const { products: ps, orders, reset, updateProductPrice } = useTradeStore();
  const [notice, setNotice] = useState('');
  return (
    <div className="min-h-screen bg-sand">
      <div className="border-b border-ink/10 bg-ink text-white">
        <div className="container-shell flex min-h-16 flex-wrap items-center justify-between gap-3 py-3 sm:h-16 sm:flex-nowrap sm:py-0">
          <Link to="/" className="display min-w-0 font-bold">
            {brand.name}
            <span className="text-amber">.</span>{' '}
            <span className="ml-2 text-xs font-normal text-white/50">Admin workspace</span>
          </Link>
          <Link to="/catalogue" className="text-sm font-bold text-mint">
            View storefront ↗
          </Link>
        </div>
      </div>
      <div className="container-shell grid gap-8 py-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <p className="eyebrow">Control centre</p>
          <nav className="mt-5 grid gap-1 text-sm">
            <a className="rounded-xl bg-white px-4 py-3 font-bold text-forest">Overview</a>
            <a className="px-4 py-3 text-ink/60">
              Business approvals{' '}
              <span className="float-right rounded-full bg-amber px-2 py-0.5 text-[10px] text-ink">
                3
              </span>
            </a>
            <a className="px-4 py-3 text-ink/60">Products & inventory</a>
            <a className="px-4 py-3 text-ink/60">Pricing slabs</a>
            <a className="px-4 py-3 text-ink/60">Warehouses & fees</a>
            <a className="px-4 py-3 text-ink/60">Payment verification</a>
          </nav>
        </aside>
        <main>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Admin overview</span>
              <h1 className="display mt-2 text-4xl font-bold">Good morning, admin.</h1>
              <p className="mt-2 text-sm text-ink/55">
                Manage your demonstration storefront and customer operations.
              </p>
            </div>
            <button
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
            <p className="mt-5 rounded-xl bg-mint p-4 text-sm font-bold text-forest">{notice}</p>
          )}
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
            <div className="flex items-center justify-between">
              <h2 className="display text-2xl font-bold">Pricing configuration</h2>
              <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">
                Live in demo storefront
              </span>
            </div>
            <div className="panel mt-5 overflow-hidden">
              <div className="hidden grid-cols-[1fr_130px_130px_100px] gap-4 border-b border-ink/10 bg-white p-4 text-xs font-bold uppercase tracking-wider text-ink/45 sm:grid">
                <span>Product</span>
                <span>Base price</span>
                <span>50+ units</span>
                <span>Stock</span>
              </div>
              {ps.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  className="grid gap-2 border-b border-ink/10 p-4 last:border-0 sm:grid-cols-[1fr_130px_130px_100px] sm:items-center sm:gap-4"
                >
                  <div>
                    <b className="text-sm">{p.name}</b>
                    <p className="text-xs text-ink/45">
                      {p.sku} · {p.category}
                    </p>
                  </div>
                  <label className="text-sm">
                    <span className="sr-only">Base price for {p.name}</span>
                    <input
                      className="field mt-0"
                      type="number"
                      value={p.price}
                      onChange={(e) => updateProductPrice(p.id, Number(e.target.value))}
                    />
                  </label>
                  <span className="text-sm font-bold text-forest">
                    {money(Math.round(p.price * 0.88))}
                  </span>
                  <span className="text-xs text-ink/55">{p.stock} available</span>
                </div>
              ))}
            </div>
          </section>
          <section className="mt-10">
            <h2 className="display text-2xl font-bold">Operations checklist</h2>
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
        </main>
      </div>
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
      <span className="text-forest">{icon}</span>
      <div>
        <b className="text-sm">{title}</b>
        <p className="mt-1 text-xs text-ink/50">{detail}</p>
      </div>
      <ChevronRight className="ml-auto text-ink/30" size={18} />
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
  notFoundComponent: () => <Navigate to="/" />,
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });
const catalogueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/catalogue',
  component: Catalogue,
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/$id',
  component: ProductDetail,
});
const cartRoute = createRoute({ getParentRoute: () => rootRoute, path: '/cart', component: Cart });
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
});
const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: Register,
});
const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: () => (
    <Protected>
      <Checkout />
    </Protected>
  ),
});
const confirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/confirmation/$id',
  component: () => (
    <Protected>
      <Confirmation />
    </Protected>
  ),
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <Protected>
      <Dashboard />
    </Protected>
  ),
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
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: Admin,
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
