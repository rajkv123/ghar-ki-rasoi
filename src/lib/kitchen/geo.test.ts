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
  assert.equal(findDeliveryArea("Begur", "560068")?.id, "begur");
  assert.equal(findDeliveryArea("Vittasandra Road", "560068")?.id, "vittasandra-road");
  assert.equal(findDeliveryArea("Hulimavu", "560068"), undefined);
  assert.equal(findDeliveryArea("Unknown area", "560076"), undefined);
});

test("JP Nagar delivery distance and fee use the configured origin coordinates", () => {
  assert.deepEqual(DELIVERY_ORIGIN, { lat: 12.864861, lng: 77.623832 });
  const jpNagar = findDeliveryArea("JP Nagar", "560078");
  assert.ok(jpNagar);

  const distance = haversineKm(DELIVERY_ORIGIN, jpNagar);

  assert.ok(distance > 6 && distance < 6.4);
  assert.equal(deliveryFeePaise(distance), 8400);
});

test("delivery fee is ₹48 for the first kilometre plus ₹6 per started kilometre", () => {
  assert.equal(deliveryFeePaise(0), 4800);
  assert.equal(deliveryFeePaise(1), 4800);
  assert.equal(deliveryFeePaise(1.01), 5400);
  assert.equal(deliveryFeePaise(2), 5400);
  assert.equal(deliveryFeePaise(2.01), 6000);
  assert.throws(() => deliveryFeePaise(Number.NaN), RangeError);
  assert.throws(() => deliveryFeePaise(-1), RangeError);
});
