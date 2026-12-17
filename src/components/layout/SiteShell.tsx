import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  CircleUserRound,
  Leaf,
  Mail,
  Menu,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react';
import { brand } from '../../lib/config';
import { Link } from '../../app/routing';
import { useTradeStore } from '../../stores/useTradeStore';

export function Header() {
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const { user, cart, logout } = useTradeStore();
  const closeMenu = () => setOpen(false);
  const itemCount = cart.reduce((total, line) => total + line.quantity, 0);

  useEffect(() => {
    if (!accountOpen) return;
    const closeAccountMenu = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeAccountMenu);
    return () => document.removeEventListener('pointerdown', closeAccountMenu);
  }, [accountOpen]);

  return (
    <>
      <div className="bg-ink text-white/65">
        <div className="container-shell flex h-9 items-center justify-between gap-4 text-[11px] font-medium">
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-mint-strong" />
            One supplier for every business essential
          </span>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <a
              href={`mailto:${brand.supportEmail}`}
              className="flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail size={12} /> {brand.supportEmail}
            </a>
            <span className="hidden md:inline">Mon–Sat, 8:00–17:00</span>
            <span className="hidden items-center gap-1.5 lg:flex">
              <Phone size={12} /> {brand.phone}
            </span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-shell relative flex h-[76px] items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3"
            onClick={closeMenu}
            aria-label="TradeSupply home"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest text-white shadow-sm">
              <Leaf size={22} />
            </span>
            <span className="leading-none">
              <span className="display block text-lg font-extrabold tracking-tight text-ink">
                {brand.name}
                <span className="text-amber">.</span>
              </span>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-muted">
                Wholesale supply
              </span>
            </span>
          </Link>

          <nav
            id="primary-navigation"
            aria-label="Primary navigation"
            className={`${
              open
                ? 'absolute left-0 right-0 top-full flex flex-col border-b border-line bg-white px-5 py-6 shadow-xl'
                : 'hidden'
            } gap-1 lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            <Link className="nav-link" to="/catalogue" onClick={closeMenu}>
              Catalogue
            </Link>
            <Link className="nav-link" to="/about" onClick={closeMenu}>
              Why TradeSupply
            </Link>
            <Link className="nav-link" to="/vision" onClick={closeMenu}>
              Our vision
            </Link>
            <Link className="nav-link" to="/contact" onClick={closeMenu}>
              Contact
            </Link>
            <span className="my-2 hidden h-5 w-px bg-line lg:mx-2 lg:block" />
            {!user && (
              <Link
                className="nav-link flex items-center gap-2"
                to="/login"
                onClick={closeMenu}
              >
                <CircleUserRound size={16} />
                Business login
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            {user && (
              <div ref={accountMenuRef} className="relative">
                <button
                  type="button"
                  className="nav-link flex max-w-full items-center gap-2"
                  aria-controls="account-menu"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  onClick={() => setAccountOpen((current) => !current)}
                >
                  <CircleUserRound size={16} />
                  <span className="max-w-44 truncate">{user.businessName}</span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${accountOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {accountOpen && (
                  <div
                    id="account-menu"
                    role="menu"
                    className="absolute right-0 top-full z-50 mt-2 min-w-44 rounded-xl border border-line bg-white p-1.5 shadow-xl"
                  >
                    <Link
                      role="menuitem"
                      className="block rounded-lg px-3 py-2 text-sm font-bold text-forest transition hover:bg-mint"
                      to="/catalogue"
                      onClick={() => {
                        setAccountOpen(false);
                        closeMenu();
                      }}
                    >
                      New order
                    </Link>
                    <Link
                      role="menuitem"
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-mint hover:text-ink"
                      to="/dashboard"
                      onClick={() => {
                        setAccountOpen(false);
                        closeMenu();
                      }}
                    >
                      Edit profile
                    </Link>
                    <Link
                      role="menuitem"
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-mint hover:text-ink"
                      to="/dashboard"
                      onClick={() => {
                        setAccountOpen(false);
                        closeMenu();
                      }}
                    >
                      Account settings
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-muted transition hover:bg-mint hover:text-ink"
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                        closeMenu();
                      }}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            )}
            <Link
              aria-label="Cart"
              to="/cart"
              className="relative grid h-11 w-11 place-items-center rounded-xl border border-line bg-white transition hover:border-forest hover:text-forest"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="num absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-amber px-1 text-[10px] font-bold text-ink">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white transition hover:border-forest hover:text-forest lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-controls="primary-navigation"
              aria-expanded={open}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="container-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-white">
                <Leaf size={19} />
              </span>
              <span className="display text-lg font-extrabold">
                {brand.name}
                <span className="text-amber">.</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
              A single, dependable wholesale supplier for businesses across Sri Lanka — clear
              pricing, verified stock, and flexible fulfilment.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="badge badge-forest">Verified supplier</span>
              <span className="badge badge-neutral">Business only</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">Platform</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <Link className="hover:text-forest" to="/catalogue">
                Product catalogue
              </Link>
              <Link className="hover:text-forest" to="/about">
                About TradeSupply
              </Link>
              <Link className="hover:text-forest" to="/vision">
                Vision & mission
              </Link>
              <Link className="hover:text-forest" to="/contact">
                Contact us
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
              For businesses
            </p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <Link className="hover:text-forest" to="/register">
                Create an account
              </Link>
              <Link className="hover:text-forest" to="/login">
                Business login
              </Link>
              <Link className="hover:text-forest" to="/dashboard">
                Order history
              </Link>
              <Link className="hover:text-forest" to="/catalogue">
                Business pricing
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
              Talk to us
            </p>
            <div className="panel mt-4 grid gap-3 p-4 text-sm">
              <a
                className="flex items-center gap-2 text-muted hover:text-forest"
                href={`mailto:${brand.supportEmail}`}
              >
                <Mail size={15} className="text-forest" /> {brand.supportEmail}
              </a>
              <a
                className="flex items-center gap-2 text-muted hover:text-forest"
                href={`tel:${brand.phone}`}
              >
                <Phone size={15} className="text-forest" /> {brand.phone}
              </a>
              <p className="border-t border-line pt-3 text-xs text-muted">Mon–Sat, 8:00–17:00</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4 py-5 text-xs text-muted">
          <span>© 2026 {brand.name}. Demonstration environment.</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-forest" to="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-forest" to="/terms">
              Terms
            </Link>
            <Link className="hover:text-forest" to="/admin">
              Supplier console
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
