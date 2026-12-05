import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CalorieMeter } from "@/components/calorie-meter";
import { DeliveryAddressFields } from "@/components/delivery-address-fields";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { cartMacros, cartSubtotal, useCart } from "@/lib/cart";
import {
  createEmptyDeliveryAddressDraft,
  deliveryAddressFromProfile,
} from "@/lib/kitchen/delivery-address";
import {
  DELIVERY_ORIGIN,
  DELIVERY_AREAS,
  deliveryFeePaise,
  findArea,
  haversineKm,
  rideMinutes,
} from "@/lib/kitchen/geo";
import { formatInr, formatKm } from "@/lib/kitchen/format";
import { getKitchen, getMyProfile, placeOrder, saveMyProfile } from "@/lib/kitchen/server";
import { Skeleton } from "@/components/ui/skeleton";
import { TRIAL_PLATE_CART_ITEM_ID } from "@/lib/kitchen/weekly-menu";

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
  const [deliveryAddress, setDeliveryAddress] = useState(createEmptyDeliveryAddressDraft);
  const [saveAddressToProfile, setSaveAddressToProfile] = useState(true);
  const [busy, setBusy] = useState(false);
  const area = findArea(deliveryAddress.areaId) ?? DELIVERY_AREAS[0];
  const areaMatchesPincode = area.pincode === deliveryAddress.pincode;

  useEffect(() => {
    if (profileQ.isPending) return;
    setDeliveryAddress((previous) =>
      deliveryAddressFromProfile(profileQ.data, user?.displayName, previous),
    );
  }, [profileQ.data, profileQ.isPending, user?.displayName]);

  const distance = haversineKm(DELIVERY_ORIGIN, { lat: area.lat, lng: area.lng });
  const fee = deliveryFeePaise(distance);
  const eta = kitchen.avg_prep_minutes + rideMinutes(distance);
  const macros = cartMacros(lines);
  const subtotal = cartSubtotal(lines);
  const hasTrialPlate = lines.some((line) => line.item.id === TRIAL_PLATE_CART_ITEM_ID);
  const total = subtotal + fee;
  const inRange = distance <= kitchen.delivery_radius_km + 0.4;

  const googleMapUrl = useMemo(() => {
    const query = [deliveryAddress.address.trim(), area.name, area.city, deliveryAddress.pincode]
      .filter(Boolean)
      .join(", ");
    return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  }, [deliveryAddress.address, deliveryAddress.pincode, area]);

  if (isPending) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="mt-6 h-64 w-full" />
      </div>
    );
  }
  if (!user) return <RedirectToSignIn />;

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
              if (!inRange || !areaMatchesPincode) return;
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
                      trial: l.trial,
                    })),
                    delivery_name: deliveryAddress.name,
                    delivery_phone: deliveryAddress.phone,
                    delivery_address: deliveryAddress.address,
                    delivery_pincode: deliveryAddress.pincode,
                    delivery_area: area.name,
                    payment_method: "upi",
                  },
                });
                clear();
                toast("Order placed. Continue to payment on your order page.");
                try {
                  await navigate({
                    to: "/orders/$id",
                    params: { id: String(order.id) },
                  });
                } catch {
                  toast.error(
                    "Your order was placed, but its page could not be opened. Find it under Your orders.",
                  );
                }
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
              <iframe
                title={`Google Maps delivery preview for ${area.name}, ${deliveryAddress.pincode}`}
                src={googleMapUrl}
                loading="lazy"
                className="h-56 w-full border-0"
              />
              <p className="px-4 py-3 text-xs text-muted">
                Google Maps uses your street address, neighbourhood, and PIN to show this preview.
              </p>
            </Card>
            <Button
              type="submit"
              disabled={busy || profileQ.isPending || !inRange || !areaMatchesPincode}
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
          <CalorieMeter
            macros={macros}
            note={hasTrialPlate ? "Trial plate macro values are estimates." : undefined}
          />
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
              <dt className="text-muted">
                Delivery
                <span className="block text-xs">
                  {area.name} · {area.pincode}
                </span>
              </dt>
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
          {!areaMatchesPincode && (
            <p className="text-sm text-primary" role="alert">
              Choose a neighbourhood that matches the delivery PIN code.
            </p>
          )}
        </Card>
      </aside>
    </div>
  );
}
