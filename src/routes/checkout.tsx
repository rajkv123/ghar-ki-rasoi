import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CalorieMeter } from "@/components/calorie-meter";
import {
  DeliveryAddressFields,
  type DeliveryAddressDraft,
} from "@/components/delivery-address-fields";
import { UpiPay } from "@/components/upi-pay";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { cartMacros, cartSubtotal, useCart } from "@/lib/cart";
import {
  DELIVERY_AREAS,
  deliveryFeePaise,
  findArea,
  haversineKm,
  rideMinutes,
} from "@/lib/kitchen/geo";
import { formatInr, formatKm, orderCode } from "@/lib/kitchen/format";
import { getKitchen, getMyProfile, placeOrder, saveMyProfile } from "@/lib/kitchen/server";
import type { Order } from "@/lib/kitchen/types";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/checkout")({
  loader: async () => ({ kitchen: await getKitchen() }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { kitchen } = Route.useLoaderData();
  const { user, isPending } = useCurrentUserState();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const navigate = useNavigate();
  const profileQ = useQuery({
    queryKey: ["profile"],
    queryFn: () => getMyProfile(),
    enabled: !!user,
  });
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddressDraft>({
    name: "",
    phone: "",
    address: "",
    pincode: DELIVERY_AREAS[0].pincode,
    areaId: DELIVERY_AREAS[0].id,
  });
  const [saveAddressToProfile, setSaveAddressToProfile] = useState(true);
  const [busy, setBusy] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const area = findArea(deliveryAddress.areaId) ?? DELIVERY_AREAS[0];

  useEffect(() => {
    if (profileQ.isPending) return;
    const profile = profileQ.data;
    const savedArea =
      DELIVERY_AREAS.find((deliveryArea) => deliveryArea.name === profile?.area) ??
      DELIVERY_AREAS.find((deliveryArea) => deliveryArea.pincode === profile?.pincode);
    setDeliveryAddress((previous) => ({
      name: profile?.display_name || user?.displayName || previous.name,
      phone: profile?.phone ?? previous.phone,
      address: profile?.address_line ?? previous.address,
      pincode: profile?.pincode ?? savedArea?.pincode ?? previous.pincode,
      areaId: savedArea?.id ?? previous.areaId,
    }));
  }, [profileQ.data, profileQ.isPending, user?.displayName]);

  const distance = haversineKm(
    { lat: kitchen.lat, lng: kitchen.lng },
    { lat: area.lat, lng: area.lng },
  );
  const fee = deliveryFeePaise(distance);
  const eta = kitchen.avg_prep_minutes + rideMinutes(distance);
  const macros = cartMacros(lines);
  const subtotal = cartSubtotal(lines);
  const total = subtotal + fee;
  const inRange = distance <= kitchen.delivery_radius_km + 0.4;

  const osm = useMemo(() => {
    const d = 0.025;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${area.lng - d}%2C${area.lat - d}%2C${area.lng + d}%2C${area.lat + d}&layer=mapnik&marker=${area.lat}%2C${area.lng}`;
  }, [area]);

  if (isPending) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="mt-6 h-64 w-full" />
      </div>
    );
  }
  if (!user) return <RedirectToSignIn />;

  if (placedOrder) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {orderCode(placedOrder.id)}
          </p>
          <h1 className="mt-1 font-display text-4xl">Order placed — pay now</h1>
          <p className="mt-2 text-sm text-muted">
            Your order is awaiting UPI payment. Scan the QR below and submit the payment reference.
            The kitchen will start preparing it after verifying the payment.
          </p>
        </div>
        <UpiPay
          order={placedOrder}
          kitchen={kitchen}
          onPaid={() => {
            void navigate({
              to: "/orders/$id",
              params: { id: String(placedOrder.id) },
            });
          }}
        />
        <Link
          to="/orders/$id"
          params={{ id: String(placedOrder.id) }}
          className={buttonVariants({ variant: "outline" })}
        >
          View order details
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px]">
      <div>
        <h1 className="font-display text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-muted">
          Meals leave Gharaunda Rasoi · 560068. Pin a neighbourhood we ride to.
        </p>
        {lines.length === 0 ? (
          <p className="mt-6">
            Nothing to check out.{" "}
            <Link to="/menu" className="font-medium underline-offset-4 hover:underline">
              Add dishes
            </Link>
            .
          </p>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!inRange) return;
              setBusy(true);
              try {
                if (saveAddressToProfile) {
                  await saveMyProfile({
                    data: {
                      display_name: deliveryAddress.name,
                      phone: deliveryAddress.phone,
                      address_line: deliveryAddress.address,
                      area: area.name,
                      city: area.city,
                      pincode: deliveryAddress.pincode,
                      lat: area.lat,
                      lng: area.lng,
                      theme: profileQ.data?.theme ?? null,
                    },
                  });
                }
                const order = await placeOrder({
                  data: {
                    lines: lines.map((l) => ({
                      menuItemId: l.item.id,
                      qty: l.qty,
                    })),
                    delivery_name: deliveryAddress.name,
                    delivery_phone: deliveryAddress.phone,
                    delivery_address: deliveryAddress.address,
                    delivery_pincode: deliveryAddress.pincode,
                    delivery_area: area.name,
                    delivery_lat: area.lat,
                    delivery_lng: area.lng,
                    payment_method: "upi",
                  },
                });
                clear();
                setPlacedOrder(order);
                toast("Order placed. Scan the QR below to pay.");
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "Could not place order");
              } finally {
                setBusy(false);
              }
            }}
          >
            <Card className="space-y-4 p-5">
              {profileQ.isError && (
                <p className="text-sm text-primary" role="alert">
                  Could not load your saved address. Enter it below to continue.
                </p>
              )}
              {profileQ.isPending ? (
                <p className="text-sm text-muted" role="status">
                  Loading your saved delivery address…
                </p>
              ) : (
                <DeliveryAddressFields
                  value={deliveryAddress}
                  setValue={setDeliveryAddress}
                  hasSavedAddress={Boolean(profileQ.data?.address_line)}
                  saveToProfile={saveAddressToProfile}
                  onSaveToProfileChange={setSaveAddressToProfile}
                />
              )}
            </Card>
            <Card className="overflow-hidden">
              <iframe title="Delivery pin" src={osm} className="h-56 w-full border-0" />
            </Card>
            <Button
              type="submit"
              disabled={busy || profileQ.isPending || !inRange}
              className="w-full sm:w-auto"
            >
              {busy ? "Placing…" : "Place order & pay now"}
            </Button>
          </form>
        )}
      </div>
      <aside>
        <Card className="sticky top-24 space-y-4 p-5">
          <h2 className="font-display text-xl">Ride & calories</h2>
          <CalorieMeter macros={macros} />
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Distance</dt>
              <dd className="tabular-nums">{formatKm(distance)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">ETA</dt>
              <dd className="tabular-nums">{eta} min</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{formatInr(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd className="tabular-nums">{fee === 0 ? "Free" : formatInr(fee)}</dd>
            </div>
            <div className="flex justify-between font-medium">
              <dt>To pay</dt>
              <dd className="tabular-nums">{formatInr(total)}</dd>
            </div>
          </dl>
          {!inRange && (
            <p className="text-sm text-primary">
              This pin is outside our {kitchen.delivery_radius_km} km ride from the home kitchen.
            </p>
          )}
        </Card>
      </aside>
    </div>
  );
}
