import { useMemo, useState } from "react";
import { QrCode, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UpiProviderOptions } from "@/components/upi-provider-options";
import { UpiQrCode } from "@/components/upi-qr-code";
import { formatInr, orderCode } from "@/lib/kitchen/format";
import { genericUpiUri, UPI_APPS, upiUri } from "@/lib/kitchen/upi";
import { saveOrderUpiProvider, submitUpiRef } from "@/lib/kitchen/server";
import type { KitchenPublic, Order } from "@/lib/kitchen/types";

export function UpiPay({
  order,
  kitchen,
  onPaid,
}: {
  order: Order;
  kitchen: KitchenPublic;
  onPaid: () => void;
}) {
  const [appId, setAppId] = useState<string | null>(order.upi_provider);
  const [showQr, setShowQr] = useState(false);
  const [qrLocked, setQrLocked] = useState(false);
  const [ref, setRef] = useState("");
  const [busy, setBusy] = useState(false);
  const [launchingAppId, setLaunchingAppId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pay = useMemo(
    () => ({
      vpa: kitchen.upi_vpa,
      name: kitchen.upi_name,
      paise: order.total_paise,
      note: `Gharaunda Rasoi ${orderCode(order.id)}`,
      tr: orderCode(order.id),
    }),
    [kitchen, order],
  );
  const app = UPI_APPS.find((a) => a.id === appId);
  const qrUri = useMemo(() => genericUpiUri(pay), [pay]);

  return (
    <Card className="p-5 sm:p-6">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Pay with any UPI</p>
      <h2 className="mt-1 font-display text-2xl">{formatInr(order.total_paise)}</h2>

      {order.payment_ref ? (
        <p className="mt-4 text-sm text-muted" role="status">
          UPI reference submitted. Your order will move to the kitchen after we verify the payment.
        </p>
      ) : (
        <>
          <div className="mt-5 grid gap-6 md:grid-cols-[288px_1fr]">
            <UpiQrCode
              id="upi-payment-qr"
              value={qrUri}
              alt={`UPI payment QR code for ${formatInr(order.total_paise)}`}
              sizeClass="size-72"
              visible={showQr}
              locked={qrLocked}
              disabled={qrLocked || launchingAppId !== null}
              onToggle={() => setShowQr((visible) => !visible)}
            />
            <div>
              <div className="space-y-3">
                <p className="flex items-start gap-2 text-sm text-muted">
                  <QrCode className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    Show the QR to pay {formatInr(order.total_paise)}. If your app doesn’t fill in
                    the amount, enter it before paying.
                  </span>
                </p>
              </div>
              <div className="mt-4">
                <p className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <Smartphone className="size-5 text-primary" aria-hidden="true" />
                  Select how you want to pay
                </p>
                <UpiProviderOptions
                  name="order-upi-provider"
                  value={appId}
                  onChange={setAppId}
                  disabled={launchingAppId !== null}
                />
                {appId && (
                  <p className="mt-3 text-sm font-bold text-fg" role="status">
                    Pay with the selected app or scan the QR code, then enter the UTR from your
                    receipt for kitchen verification.
                  </p>
                )}
                <Button
                  type="button"
                  className="mt-3 w-full"
                  disabled={!app || launchingAppId !== null}
                  onClick={async () => {
                    if (!app) return;
                    setLaunchingAppId(app.id);
                    setError(null);
                    try {
                      await saveOrderUpiProvider({
                        data: { orderId: order.id, provider: app.id },
                      });
                      setShowQr(true);
                      setQrLocked(true);
                      await new Promise<void>((resolve) => {
                        window.requestAnimationFrame(() =>
                          window.requestAnimationFrame(() => resolve()),
                        );
                      });
                      window.location.href = upiUri(app, pay);
                    } catch (err) {
                      setError(
                        err instanceof Error
                          ? err.message
                          : "Could not save your UPI app selection",
                      );
                    } finally {
                      setLaunchingAppId(null);
                    }
                  }}
                >
                  {launchingAppId
                    ? "Opening payment app…"
                    : app
                      ? `Continue with ${app.label}`
                      : "Choose a UPI app"}
                </Button>
              </div>
              <p className="mt-2 text-xs text-subtle">
                BHIM and CRED app icon artwork by Arcticons Team, licensed under CC BY-SA 4.0
                (github.com/Arcticons-Team/Arcticons).
              </p>
              <p className="mt-3 text-sm text-muted">
                When you return to this order page, enter the UTR shown in your UPI app’s receipt.
                If the app doesn’t return automatically, switch back to this browser or reopen the
                saved order from Your orders. A direct UPI app link cannot send payment status or
                the UTR back to this website automatically. The kitchen must verify the payment.
              </p>
            </div>
          </div>

          <form
            className="mt-6 space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError(null);
              try {
                await submitUpiRef({
                  data: { orderId: order.id, payment_ref: ref, upi_provider: appId },
                });
                onPaid();
              } catch (err) {
                setError(err instanceof Error ? err.message : "Could not record payment");
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="utr">UPI reference / UTR</Label>
              <Input
                id="utr"
                autoFocus
                value={ref}
                onChange={(e) => setRef(e.target.value)}
                placeholder="e.g. 3241XXXXXX"
                required
                minLength={6}
                maxLength={100}
              />
            </div>
            {error && <p className="text-sm text-primary">{error}</p>}
            <Button type="submit" disabled={busy}>
              {busy ? "Submitting…" : "Submit payment reference"}
            </Button>
          </form>
        </>
      )}
    </Card>
  );
}
