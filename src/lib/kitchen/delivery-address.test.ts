import assert from "node:assert/strict";
import test from "node:test";
import {
  createEmptyDeliveryAddressDraft,
  deliveryAddressFromProfile,
} from "./delivery-address.ts";
import { DELIVERY_AREAS } from "./geo.ts";
import type { Profile } from "./types.ts";

test("prefills every checkout address field from the saved profile", () => {
  const area = DELIVERY_AREAS.find((candidate) => candidate.id === "jayanagar");
  assert.ok(area);
  const profile: Profile = {
    user_id: "customer-1",
    display_name: "Customer Name",
    phone: "+919876543210",
    address_line: "12 Example Street",
    area: area.name,
    city: area.city,
    pincode: area.pincode,
    lat: area.lat,
    lng: area.lng,
    theme: null,
  };

  assert.deepEqual(
    deliveryAddressFromProfile(profile, "Auth Name", createEmptyDeliveryAddressDraft()),
    {
      name: profile.display_name,
      phone: profile.phone,
      address: profile.address_line,
      pincode: profile.pincode,
      areaId: area.id,
    },
  );
});

test("uses saved coordinates to disambiguate neighbourhoods sharing a PIN code", () => {
  const area = DELIVERY_AREAS.find((candidate) => candidate.id === "signsandra");
  assert.ok(area);
  const profile: Profile = {
    user_id: "customer-2",
    display_name: null,
    phone: "+919876543210",
    address_line: "12 Example Street",
    area: null,
    city: area.city,
    pincode: area.pincode,
    lat: area.lat,
    lng: area.lng,
    theme: null,
  };

  const draft = deliveryAddressFromProfile(
    profile,
    "Auth Name",
    createEmptyDeliveryAddressDraft(),
  );

  assert.equal(draft.name, "Auth Name");
  assert.equal(draft.areaId, area.id);
  assert.equal(draft.pincode, profile.pincode);
});

test("uses the selected neighbourhood's PIN when profile details conflict", () => {
  const area = DELIVERY_AREAS.find((candidate) => candidate.id === "jayanagar");
  assert.ok(area);
  const profile: Profile = {
    user_id: "customer-3",
    display_name: null,
    phone: null,
    address_line: null,
    area: area.name,
    city: area.city,
    pincode: "560003",
    lat: null,
    lng: null,
    theme: null,
  };

  const draft = deliveryAddressFromProfile(
    profile,
    "Auth Name",
    createEmptyDeliveryAddressDraft(),
  );

  assert.equal(draft.areaId, area.id);
  assert.equal(draft.pincode, area.pincode);
});
