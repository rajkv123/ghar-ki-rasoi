import type { Dispatch, SetStateAction } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DELIVERY_AREAS, findArea } from "@/lib/kitchen/geo";

export type DeliveryAddressDraft = {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  areaId: string;
};

type Props = {
  value: DeliveryAddressDraft;
  setValue: Dispatch<SetStateAction<DeliveryAddressDraft>>;
  hasSavedAddress: boolean;
  saveToProfile?: boolean;
  onSaveToProfileChange?: (checked: boolean) => void;
};

export function DeliveryAddressFields({
  value,
  setValue,
  hasSavedAddress,
  saveToProfile,
  onSaveToProfileChange,
}: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-xl">Delivery address</h2>
        <p className="mt-1 text-sm text-muted">
          {hasSavedAddress
            ? "Your saved profile address is filled in below. Edit it if this delivery needs a different address."
            : "Enter where you would like this order delivered."}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="delivery-name">Name</Label>
          <Input
            id="delivery-name"
            autoComplete="name"
            value={value.name}
            onChange={(event) =>
              setValue((previous) => ({ ...previous, name: event.target.value }))
            }
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="delivery-phone">Mobile number</Label>
          <Input
            id="delivery-phone"
            type="tel"
            autoComplete="tel"
            value={value.phone}
            onChange={(event) =>
              setValue((previous) => ({ ...previous, phone: event.target.value }))
            }
            required
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="delivery-address">House / street address</Label>
        <Input
          id="delivery-address"
          autoComplete="street-address"
          value={value.address}
          onChange={(event) =>
            setValue((previous) => ({ ...previous, address: event.target.value }))
          }
          required
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="delivery-pincode">PIN code</Label>
          <Input
            id="delivery-pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            value={value.pincode}
            onChange={(event) =>
              setValue((previous) => ({
                ...previous,
                pincode: event.target.value.replace(/\D/g, "").slice(0, 6),
              }))
            }
            pattern="[0-9]{6}"
            title="Enter a 6-digit PIN code"
            maxLength={6}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="delivery-area">Neighbourhood</Label>
          <select
            id="delivery-area"
            value={value.areaId}
            onChange={(event) => {
              const area = findArea(event.target.value) ?? DELIVERY_AREAS[0];
              setValue((previous) => ({
                ...previous,
                areaId: area.id,
                pincode: area.pincode,
              }));
            }}
            className="flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]"
          >
            {DELIVERY_AREAS.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name} · {area.pincode}
              </option>
            ))}
          </select>
        </div>
      </div>
      {onSaveToProfileChange && (
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-primary"
            checked={saveToProfile ?? false}
            onChange={(event) => onSaveToProfileChange(event.target.checked)}
          />
          <span>Save these delivery details to my profile for next time</span>
        </label>
      )}
    </section>
  );
}
