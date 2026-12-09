import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ShoppingBag } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { SignedIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { cartCount, useCart } from "@/lib/cart";
import {
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_TEL,
} from "@/lib/kitchen/format";
import { getKitchenRole } from "@/lib/kitchen/server";
import { cn } from "@/lib/utils";
import { useEffect, useState, type ReactNode } from "react";

const NAV = [
  { to: "/menu", label: "Daily board" },
  { to: "/specials", label: "A la carte" },
  { to: "/subscribe", label: "Subscribe" },
  { to: "/licence", label: "Licence" },
  { to: "/contact", label: "Contact" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(lines) : 0;
  const { user } = useCurrentUserState();
  const kitchenRole = useQuery({
    queryKey: ["kitchen-role", user?.id],
    queryFn: () => getKitchenRole(),
    enabled: !!user,
  });
  const canAccessKitchen =
    !!kitchenRole.data && (kitchenRole.data.role !== null || kitchenRole.data.canClaim);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
          <Link
            to="/"
            aria-label={SITE_NAME}
            className="flex min-w-0 items-center gap-2.5 text-fg"
          >
            <img
              src="/gharaunda-rasoi-logo.jpeg"
              alt=""
              className="size-12 shrink-0 rounded-xl shadow-sm"
            />
            <span className="hidden truncate font-display text-lg leading-none tracking-tight sm:inline">
              {SITE_NAME}
            </span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-md bg-fg/8 px-3 py-2 text-sm text-fg transition-colors duration-150 hover:bg-fg/14",
                  item.to === "/subscribe"
                    ? "bg-amber-400 font-bold text-amber-950 hover:bg-amber-300"
                    : pathname === item.to || pathname.startsWith(`${item.to}/`)
                      ? "bg-fg/16 font-semibold"
                      : "font-medium",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <ThemeSwitcher />
            <Link
              to="/cart"
              aria-label={`Bag, ${count} items`}
              className="relative grid size-11 place-items-center rounded-md hover:bg-fg/5"
            >
              <ShoppingBag className="size-5" />
              {count > 0 && (
                <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-medium tabular-nums text-primary-fg">
                  {count}
                </span>
              )}
            </Link>
            <div className="flex min-w-0 items-center md:hidden">
              {user ? (
                <div className="max-w-[9rem] min-w-0">
                  <UserButton />
                </div>
              ) : (
                <Link
                  to="/login"
                  search={{ redirectTo: "/" }}
                  className="whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium hover:bg-fg/5"
                >
                  Sign in
                </Link>
              )}
            </div>
            <div className="hidden items-center gap-1 md:flex">
              {user ? (
                <div className="max-w-[14rem] min-w-0">
                  <UserButton />
                </div>
              ) : (
                <Link
                  to="/login"
                  search={{ redirectTo: "/" }}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium hover:bg-fg/5"
                >
                  Sign in
                </Link>
              )}
              <SignedIn>
                <Link
                  to="/account"
                  className="hidden rounded-md px-3 py-2 text-sm text-muted hover:text-fg lg:inline"
                >
                  Account
                </Link>
                {canAccessKitchen && (
                  <Link
                    to="/kitchen"
                    className="hidden rounded-md px-3 py-2 text-sm text-muted hover:text-fg lg:inline"
                  >
                    Kitchen
                  </Link>
                )}
              </SignedIn>
            </div>
          </div>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto border-t border-border px-3 py-1 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center rounded-full bg-fg/8 px-3 py-2 text-xs text-fg transition-colors hover:bg-fg/14",
                item.to === "/subscribe"
                  ? "bg-amber-400 font-bold text-amber-950 hover:bg-amber-300"
                  : pathname === item.to || pathname.startsWith(`${item.to}/`)
                    ? "bg-fg/16 font-semibold"
                    : "font-medium",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Contact Us:
            </p>
            <p className="font-display text-xl">{SITE_NAME}</p>
            <p className="mt-1 text-sm text-muted">Home kitchen · {SITE_LOCATION}</p>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-1 inline-block text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
            >
              Email: {SITE_EMAIL}
            </a>
            <a
              href={SITE_PHONE_TEL}
              className="mt-1 block text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
            >
              Hello: {SITE_PHONE}
            </a>
            <Link
              to="/contact"
              className="mt-2 block text-sm font-medium underline-offset-4 hover:underline"
            >
              Contact options
            </Link>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Food licence on display. Calories counted per plate. UPI on every
            order. Built to feed a thousand tables from one hearth.
          </p>
          <Link
            to="/admin/login"
            search={{ role: "owner" }}
            className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
          >
            Kitchen staff sign in
          </Link>
        </div>
      </footer>
    </div>
  );
}
