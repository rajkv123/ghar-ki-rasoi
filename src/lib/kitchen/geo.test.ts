import assert from "node:assert/strict";
import test from "node:test";
import {
  DELIVERY_ORIGIN,
  deliveryFeePaise,
  findDeliveryArea,
  haversineKm,
} from "./geo.ts";

test("delivery area and PIN must match a supported neighbourhood", () => {
  assert.equal(findDeliveryArea("Hulimavu", "560076")?.id, "hulimavu");
  assert.equal(findDeliveryArea("Signsandra", "560068")?.id, "signsandra");
  assert.equal(findDeliveryArea("Hulimavu", "560068"), undefined);
  assert.equal(findDeliveryArea("Unknown area", "560076"), undefined);
});

test("JP Nagar delivery distance and fee use the configured origin coordinates", () => {
  assert.deepEqual(DELIVERY_ORIGIN, { lat: 12.864861, lng: 77.623832 });
  const jpNagar = findDeliveryArea("JP Nagar", "560078");
  assert.ok(jpNagar);

  const distance = haversineKm(DELIVERY_ORIGIN, jpNagar);

  assert.ok(distance > 6 && distance < 6.4);
  assert.equal(deliveryFeePaise(distance), 4900);
});
