import { useState } from 'react';
import { CircleUserRound, Leaf, Menu, ShoppingBag, X } from 'lucide-react';
import { brand } from '../../lib/config';
import { Link } from '../../app/routing';
import { useTradeStore } from '../../stores/useTradeStore';

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, cart, logout } = useTradeStore();
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-[#fbfaf7]/95 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-white">
            <Leaf size={21} />
          </span>
          <span className="display text-lg font-bold tracking-tight">
            {brand.name}
            <span className="text-amber">.</span>
          </span>
        </Link>
        <nav
          className={`${open ? 'absolute left-0 right-0 top-20 flex border-b bg-[#fbfaf7] p-5' : 'hidden'} flex-col gap-5 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          <Link
            className="text-sm font-medium hover:text-forest"
            to="/catalogue"
            onClick={closeMenu}
          >
            Catalogue
          </Link>
          <Link className="text-sm font-medium hover:text-forest" to="/about" onClick={closeMenu}>
            Why TradeSupply
          </Link>
          <Link className="text-sm font-medium hover:text-forest" to="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <span className="h-px bg-ink/10 md:h-5 md:w-px" />
          <Link
            className="flex items-center gap-2 text-sm font-bold"
            to={user ? '/dashboard' : '/login'}
            onClick={closeMenu}
          >
            <CircleUserRound size={17} />
            {user ? user.businessName : 'Business login'}
          </Link>
          {user && (
            <>
              <Link className="text-sm font-bold text-forest" to="/catalogue" onClick={closeMenu}>
                New order
              </Link>
              <button
                className="text-left text-sm font-bold text-ink/60 hover:text-forest"
                onClick={() => {
                  logout();
                  closeMenu();
                }}
              >
                Sign out
              </button>
            </>
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            aria-label="Cart"
            to="/cart"
            className="relative rounded-full border border-ink/10 bg-white p-2.5"
          >
            <ShoppingBag size={19} />
            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-amber text-[10px] font-bold">
                {cart.length}
              </span>
            )}
          </Link>
          <button
            className="rounded-full border border-ink/10 p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-white">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest text-white">
              <Leaf size={16} />
            </span>
            <b>{brand.name}.</b>
          </div>
          <p className="max-w-xs text-sm leading-6 text-ink/60">
            The reliable wholesale partner for independent businesses across Sri Lanka.
          </p>
        </div>
        <div>
          <b className="text-sm">Explore</b>
          <div className="mt-4 grid gap-3 text-sm text-ink/60">
            <Link to="/catalogue">Catalogue</Link>
            <Link to="/about">About us</Link>
            <Link to="/vision">Vision & mission</Link>
          </div>
        </div>
        <div>
          <b className="text-sm">For businesses</b>
          <div className="mt-4 grid gap-3 text-sm text-ink/60">
            <Link to="/register">Create an account</Link>
            <Link to="/login">Business login</Link>
            <Link to="/dashboard">Order history</Link>
          </div>
        </div>
        <div>
          <b className="text-sm">Need a hand?</b>
          <p className="mt-4 text-sm leading-6 text-ink/60">
            {brand.supportEmail}
            <br />
            {brand.phone}
            <br />
            Mon–Sat, 8:00–17:00
          </p>
        </div>
      </div>
      <div className="container-shell flex flex-wrap justify-between gap-4 border-t border-ink/10 py-5 text-xs text-ink/50">
        <span>© 2026 {brand.name}. Demo environment.</span>
        <span className="flex gap-4">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </span>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
