import { DELIVERY_AREAS, haversineKm, type DeliveryArea } from "./geo.ts";
import type { Profile } from "./types.ts";

export type DeliveryAddressDraft = {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  areaId: string;
};

export function createEmptyDeliveryAddressDraft(): DeliveryAddressDraft {
  const defaultArea = DELIVERY_AREAS[0];
  return {
    name: "",
    phone: "",
    address: "",
    pincode: defaultArea.pincode,
    areaId: defaultArea.id,
  };
}

function areaFromProfile(profile: Profile | null | undefined): DeliveryArea | undefined {
  const savedAreaName = profile?.area?.trim();
  const byName = DELIVERY_AREAS.find((area) => area.name === savedAreaName);
  if (byName) return byName;

  const savedPincode = profile?.pincode?.trim();
  const matchingPincode = DELIVERY_AREAS.filter((area) => area.pincode === savedPincode);
  if (!matchingPincode.length) return undefined;

  if (profile?.lat != null && profile.lng != null) {
    const point = { lat: profile.lat, lng: profile.lng };
    return matchingPincode.reduce((closest, candidate) =>
      haversineKm(point, candidate) < haversineKm(point, closest) ? candidate : closest,
    );
  }

  return matchingPincode[0];
}

export function deliveryAddressFromProfile(
  profile: Profile | null | undefined,
  fallbackName: string | null | undefined,
  previous: DeliveryAddressDraft,
): DeliveryAddressDraft {
  const savedArea = areaFromProfile(profile);
  return {
    name: profile?.display_name?.trim() || fallbackName || previous.name,
    phone: profile?.phone?.trim() || previous.phone,
    address: profile?.address_line?.trim() || previous.address,
    pincode: savedArea?.pincode ?? previous.pincode,
    areaId: savedArea?.id ?? previous.areaId,
  };
}
