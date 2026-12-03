import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, authEnabled } from "@/lib/auth/client";
import { SITE_NAME } from "@/lib/kitchen/format";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPassword });

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12">
      <Card className="w-full space-y-5 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{SITE_NAME}</p>
          <h1 className="mt-2 font-display text-3xl">Reset your password</h1>
          <p className="mt-1 text-sm text-muted">
            Enter your account email and we’ll send a secure reset link if it matches an account.
          </p>
        </div>
        {!authEnabled ? (
          <p className="text-sm text-muted">
            Password reset is unavailable while sign-in is disabled.
          </p>
        ) : sent ? (
          <p className="text-sm" role="status">
            If an account uses that email, a password reset link is on its way. The link expires
            after one hour.
          </p>
        ) : (
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setBusy(true);
              setError(null);
              try {
                const result = await authClient.requestPasswordReset({
                  email,
                  redirectTo: `${window.location.origin}/reset-password`,
                });
                if (result.error) throw new Error(result.error.message ?? "Request failed");
                setSent(true);
              } catch {
                setError("We couldn’t send the reset email. Please try again later.");
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-sm text-primary" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Sending…" : "Send reset link"}
            </Button>
          </form>
        )}
        <Link
          to="/login"
          search={{ redirectTo: "/" }}
          className="block text-sm text-muted underline-offset-4 hover:underline"
        >
          Back to sign in
        </Link>
      </Card>
    </div>
  );
}
