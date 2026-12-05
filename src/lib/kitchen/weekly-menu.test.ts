import assert from "node:assert/strict";
import test from "node:test";
import {
  availableWeeklyMenuDiets,
  createEmptyWeeklyMenu,
  defaultWeeklyMenuDiet,
  isSubscriptionMenuDayAvailable,
  normalizeWeeklyMenu,
  selectWeeklyMenuItems,
  todayWeeklyMenuDayIndex,
  trialPlatePricePaise,
  TRIAL_PLATE_ESTIMATED_MACROS,
  weeklyMenuDishOptions,
} from "./weekly-menu.ts";

test("reports only menu types enabled by the kitchen", () => {
  assert.deepEqual(
    availableWeeklyMenuDiets({ veg: true, nonVeg: false, saturday: true, sunday: true }),
    ["veg"],
  );
  assert.deepEqual(
    availableWeeklyMenuDiets({ veg: false, nonVeg: true, saturday: true, sunday: true }),
    ["non-veg"],
  );
  assert.deepEqual(
    availableWeeklyMenuDiets({ veg: false, nonVeg: false, saturday: true, sunday: true }),
    [],
  );
  assert.equal(
    defaultWeeklyMenuDiet({ veg: true, nonVeg: true, saturday: true, sunday: true }),
    "veg",
  );
  assert.equal(
    defaultWeeklyMenuDiet({ veg: false, nonVeg: true, saturday: true, sunday: true }),
    "non-veg",
  );
});

test("respects the kitchen's Saturday and Sunday subscription menu settings", () => {
  const weekdaysOnly = { veg: true, nonVeg: true, saturday: false, sunday: false };

  assert.equal(isSubscriptionMenuDayAvailable(4, weekdaysOnly), true);
  assert.equal(isSubscriptionMenuDayAvailable(5, weekdaysOnly), false);
  assert.equal(isSubscriptionMenuDayAvailable(6, weekdaysOnly), false);
  assert.equal(isSubscriptionMenuDayAvailable(7, weekdaysOnly), false);
});

test("sets the one-time trial plate price five rupees above the subscription rate", () => {
  assert.equal(trialPlatePricePaise(16000), 16500);
  assert.equal(trialPlatePricePaise(15000), 15500);
});

test("provides the selected typical trial meal macro estimates", () => {
  assert.deepEqual(TRIAL_PLATE_ESTIMATED_MACROS, {
    protein_g: 42.5,
    carbs_g: 185,
    fat_g: 55,
  });
});

test("creates an editable slot for every day, meal, and menu category", () => {
  const entries = createEmptyWeeklyMenu();
  const keys = new Set(
    entries.map(
      (entry) => `${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`,
    ),
  );

  assert.equal(entries.length, 140);
  assert.equal(keys.size, 140);
  assert.ok(entries.every((entry) => entry.dish_name === ""));
});

test("uses the Bengaluru weekday even when UTC is still on the previous day", () => {
  assert.equal(todayWeeklyMenuDayIndex(new Date("2026-12-04T18:45:00.000Z")), 5);
});

test("selects only the saved dishes for today's meal and diet in menu order", () => {
  const entries = [
    { day_of_week: 4, meal_slot: "lunch", category: "rice", is_veg: true, dish_name: "Jeera Rice" },
    { day_of_week: 4, meal_slot: "dinner", category: "bread", is_veg: true, dish_name: "Paratha" },
    {
      day_of_week: 4,
      meal_slot: "lunch",
      category: "bread",
      is_veg: true,
      dish_name: "2 Chapati",
    },
    {
      day_of_week: 4,
      meal_slot: "lunch",
      category: "curry",
      is_veg: false,
      dish_name: "Egg Curry",
    },
    { day_of_week: 5, meal_slot: "lunch", category: "curry", is_veg: true, dish_name: "Aloo Gobi" },
    { day_of_week: 4, meal_slot: "lunch", category: "dal", is_veg: true, dish_name: "  " },
  ] as const;

  assert.deepEqual(
    selectWeeklyMenuItems([...entries], 4, "lunch", "veg").map((entry) => entry.dish_name),
    ["2 Chapati", "Jeera Rice"],
  );
});

test("fills missing weekly menu slots when normalizing persisted entries", () => {
  const entries = normalizeWeeklyMenu([
    {
      day_of_week: 0,
      meal_slot: "lunch",
      category: "bread",
      is_veg: true,
      dish_name: "Chapati",
    },
    {
      day_of_week: 0,
      meal_slot: "lunch",
      category: "curry",
      is_veg: false,
      dish_name: "Butter Chicken",
    },
  ]);
  const mondayLunchBread = entries.find(
    (entry) =>
      entry.is_veg &&
      entry.day_of_week === 0 &&
      entry.meal_slot === "lunch" &&
      entry.category === "bread",
  );
  const sundayDinnerDal = entries.find(
    (entry) =>
      !entry.is_veg &&
      entry.day_of_week === 6 &&
      entry.meal_slot === "dinner" &&
      entry.category === "dal",
  );
  const mondayLunchNonVegCurry = entries.find(
    (entry) =>
      !entry.is_veg &&
      entry.day_of_week === 0 &&
      entry.meal_slot === "lunch" &&
      entry.category === "curry",
  );

  assert.equal(entries.length, 140);
  assert.equal(mondayLunchBread?.dish_name, "Chapati");
  assert.equal(sundayDinnerDal?.dish_name, "");
  assert.equal(mondayLunchNonVegCurry?.dish_name, "Butter Chicken");
});

test("offers Chapati quantities from two through five", () => {
  const choices = weeklyMenuDishOptions("bread", [], "veg");

  assert.ok(choices.includes("Chapati"));
  assert.ok(choices.includes("2 Chapati"));
  assert.ok(choices.includes("3 Chapati"));
  assert.ok(choices.includes("4 Chapati"));
  assert.ok(choices.includes("5 Chapati"));
  assert.ok(!choices.includes("Roti"));
});

test("provides spreadsheet choices and matching kitchen dishes without fixing a day", () => {
  const choices = weeklyMenuDishOptions(
    "curry",
    [
      { name: "Seasonal Curry", category: "curry", is_veg: true },
      { name: "Weekly Special", category: "special", is_veg: true },
      { name: "Jeera Rice", category: "rice", is_veg: true },
    ],
    "veg",
    "Older saved curry",
  );

  assert.ok(choices.includes("Aloo Gobi"));
  assert.ok(choices.includes("Seasonal Curry"));
  assert.ok(choices.includes("Weekly Special"));
  assert.ok(choices.includes("Older saved curry"));
  assert.ok(!choices.includes("Jeera Rice"));
  assert.ok(createEmptyWeeklyMenu().every((entry) => entry.dish_name === ""));
});

test("provides non-veg curries and filters kitchen catalog choices by diet", () => {
  const choices = weeklyMenuDishOptions(
    "curry",
    [
      { name: "Chicken Curry", category: "special", is_veg: false },
      { name: "Aloo Gobi", category: "curry", is_veg: true },
    ],
    "non-veg",
  );

  assert.ok(choices.includes("Butter Chicken"));
  assert.ok(choices.includes("Chicken Curry"));
  assert.ok(choices.includes("Egg Curry"));
  assert.ok(!choices.includes("Aloo Gobi"));
});
