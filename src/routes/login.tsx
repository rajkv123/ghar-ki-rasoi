import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SITE_NAME } from "@/lib/kitchen/format";
import { DELIVERY_AREAS } from "@/lib/kitchen/geo";
import { saveMyProfile } from "@/lib/kitchen/server";
import { useCurrentUserState } from "@/lib/auth/use-current-user";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => {
    const redirectTo = typeof search.redirectTo === "string" ? search.redirectTo : "/";
    return {
      redirectTo:
        redirectTo === "/kitchen" || /^\/orders\/\d+$/.test(redirectTo) ? redirectTo : "/",
    };
  },
  component: Login,
});

function Login() {
  const { redirectTo } = Route.useSearch();
  const { user, isPending } = useCurrentUserState();
  const userId = user?.id;
  const [audience, setAudience] = useState<"choose" | "customer">("choose");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [profileSaveFailed, setProfileSaveFailed] = useState(false);

  useEffect(() => {
    if (!isPending && userId && !busy && !profileSaveFailed) {
      window.location.replace(redirectTo);
    }
  }, [busy, isPending, profileSaveFailed, redirectTo, userId]);

  if (profileSaveFailed) {
    return (
      <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12">
        <Card className="w-full space-y-4 p-6">
          <h1 className="font-display text-2xl">Account created</h1>
          <p className="text-sm text-muted" role="alert">
            Your account was created, but your delivery details could not be saved. Please finish
            them from your account page.
          </p>
          <Link to="/account" className="text-sm font-medium underline-offset-4 hover:underline">
            Go to your account
          </Link>
        </Card>
      </div>
    );
  }
  if (userId && !busy) return null;

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12">
      <Card className="w-full space-y-5 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{SITE_NAME}</p>
          <h1 className="mt-2 font-display text-3xl">
            {audience === "choose"
              ? "Choose your sign-in"
              : mode === "in"
                ? "Customer sign in"
                : "Create customer account"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {audience === "choose"
              ? "Choose the account type you use."
              : "Customer accounts are for ordering meals and managing subscriptions."}
          </p>
        </div>
        {audience === "choose" ? (
          <div className="grid gap-3">
            <Button className="min-h-12" onClick={() => setAudience("customer")}>
              Customer
            </Button>
            <Link
              to="/admin/login"
              search={{ role: "owner" }}
              className="grid min-h-12 place-items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-fg/5"
            >
              Kitchen Owner
            </Link>
            <Link
              to="/admin/login"
              search={{ role: "staff" }}
              className="grid min-h-12 place-items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-fg/5"
            >
              Kitchen Staff
            </Link>
          </div>
        ) : authEnabled ? (
          <>
            <div className="space-y-2">
              {GROK_PROVIDERS.map((p) => (
                <Button
                  key={p.providerId}
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => signIn(p.providerId, { callbackURL: redirectTo })}
                >
                  Continue with {p.label}
                </Button>
              ))}
            </div>
            <p className="text-center text-xs uppercase tracking-[0.16em] text-subtle">or email</p>
            <form
              className="space-y-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                setError(null);
                setProfileSaveFailed(false);
                try {
                  if (mode === "up") {
                    const res = await authClient.signUp.email({
                      email,
                      password,
                      name: name.trim(),
                      callbackURL: redirectTo,
                    });
                    if (res.error) throw new Error(res.error.message);
                    const area =
                      DELIVERY_AREAS.find((deliveryArea) => deliveryArea.pincode === pincode) ??
                      DELIVERY_AREAS[0];
                    try {
                      await saveMyProfile({
                        data: {
                          display_name: name.trim(),
                          phone: `+91${phone}`,
                          address_line: address.trim(),
                          area: area.name,
                          city: area.city,
                          pincode,
                          lat: area.lat,
                          lng: area.lng,
                          theme: null,
                        },
                      });
                    } catch {
                      setProfileSaveFailed(true);
                      throw new Error(
                        "Your account was created, but your delivery details could not be saved.",
                      );
                    }
                  } else {
                    const res = await authClient.signIn.email({
                      email,
                      password,
                      rememberMe: true,
                      callbackURL: redirectTo,
                    });
                    if (res.error) throw new Error(res.error.message);
                  }
                  window.location.href = redirectTo;
                } catch (err) {
                  setError(err instanceof Error ? err.message : "Sign-in failed");
                } finally {
                  setBusy(false);
                }
              }}
            >
              {mode === "up" && (
                <>
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="mobile">Mobile number</Label>
                    <div className="flex h-11 items-center rounded-md bg-elevated shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)] focus-within:shadow-[inset_0_0_0_2px_var(--tg-primary)]">
                      <span className="px-3 text-sm text-muted">+91</span>
                      <Input
                        id="mobile"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        aria-label="Mobile number"
                        className="h-full rounded-l-none bg-transparent pl-0 shadow-none focus-visible:shadow-none"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        pattern="[0-9]{10}"
                        title="Enter a 10-digit mobile number"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="customer-address">Customer address</Label>
                    <Input
                      id="customer-address"
                      autoComplete="street-address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pincode">PIN code</Label>
                    <Input
                      id="pincode"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      value={pincode}
                      onChange={(e) =>
                        setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      pattern="[0-9]{6}"
                      title="Enter a 6-digit PIN code"
                      maxLength={6}
                      required
                    />
                  </div>
                </>
              )}
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete={mode === "in" ? "current-password" : "new-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                />
              </div>
              {error && <p className="text-sm text-primary">{error}</p>}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? "Please wait…" : mode === "in" ? "Sign in with email" : "Create account"}
              </Button>
            </form>
            {mode === "in" && (
              <Link
                to="/forgot-password"
                className="block text-sm text-muted underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            )}
            <button
              type="button"
              className="text-sm text-muted underline-offset-4 hover:underline"
              onClick={() => setMode(mode === "in" ? "up" : "in")}
            >
              {mode === "in" ? "Need an account? Create one" : "Have an account? Sign in"}
            </button>
            <button
              type="button"
              className="block text-sm text-muted underline-offset-4 hover:underline"
              onClick={() => {
                setAudience("choose");
                setError(null);
                setMode("in");
              }}
            >
              Choose a different account type
            </button>
          </>
        ) : (
          <p className="text-sm text-muted">Sign-in is disabled.</p>
        )}
        <Link to="/" className="block text-sm text-muted underline-offset-4 hover:underline">
          Back to the kitchen
        </Link>
      </Card>
    </div>
  );
}
