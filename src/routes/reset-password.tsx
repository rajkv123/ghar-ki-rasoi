import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, authEnabled } from "@/lib/auth/client";
import { SITE_NAME } from "@/lib/kitchen/format";

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const { token } = Route.useSearch();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12">
      <Card className="w-full space-y-5 p-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{SITE_NAME}</p>
          <h1 className="mt-2 font-display text-3xl">Choose a new password</h1>
          <p className="mt-1 text-sm text-muted">
            Use at least 8 characters. Your password is never sent by email.
          </p>
        </div>
        {!authEnabled ? (
          <p className="text-sm text-muted">
            Password reset is unavailable while sign-in is disabled.
          </p>
        ) : complete ? (
          <div className="space-y-3">
            <p className="text-sm" role="status">
              Your password has been updated. You can now sign in with it.
            </p>
            <Link
              to="/login"
              search={{ redirectTo: "/" }}
              className="inline-flex text-sm font-medium underline-offset-4 hover:underline"
            >
              Go to sign in
            </Link>
          </div>
        ) : !token ? (
          <div className="space-y-3">
            <p className="text-sm text-muted" role="alert">
              This reset link is missing or invalid. Request a new one to continue.
            </p>
            <Link
              to="/forgot-password"
              className="inline-flex text-sm font-medium underline-offset-4 hover:underline"
            >
              Request a new reset link
            </Link>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={async (event) => {
              event.preventDefault();
              setError(null);
              if (password !== confirmPassword) {
                setError("The passwords do not match.");
                return;
              }
              setBusy(true);
              try {
                const result = await authClient.resetPassword({ newPassword: password, token });
                if (result.error) throw new Error(result.error.message ?? "Reset failed");
                setComplete(true);
              } catch {
                setError("This reset link may have expired. Request a new one and try again.");
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="new-password">New password</Label>
              <Input
                id="new-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirm-password">Confirm new password</Label>
              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-sm text-primary" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Updating…" : "Save new password"}
            </Button>
          </form>
        )}
        {!complete && (
          <Link
            to="/login"
            search={{ redirectTo: "/" }}
            className="block text-sm text-muted underline-offset-4 hover:underline"
          >
            Back to sign in
          </Link>
        )}
      </Card>
    </div>
  );
}
