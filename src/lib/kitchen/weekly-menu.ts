export const WEEKLY_MENU_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export function todayWeeklyMenuDayIndex(now = new Date()): number {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Kolkata",
  }).format(now);
  return WEEKLY_MENU_DAYS.findIndex((day) => day === weekday);
}

export const WEEKLY_MENU_MEALS = ["lunch", "dinner"] as const;
export const TRIAL_PLATE_CART_ITEM_ID = -1;
export const TRIAL_PRICE_PREMIUM_PAISE = 500;
export const TRIAL_PLATE_ESTIMATED_MACROS = {
  protein_g: 42.5,
  carbs_g: 185,
  fat_g: 55,
} as const;

export const WEEKLY_MENU_CATEGORIES = [
  { key: "bread", label: "Bread" },
  { key: "rice", label: "Rice" },
  { key: "curry", label: "Curry" },
  { key: "dal", label: "Dal" },
  { key: "salad_pickle", label: "Salad & pickle" },
] as const;

export const WEEKLY_MENU_DISH_OPTIONS: Record<
  "veg" | "non-veg",
  Record<WeeklyMenuCategory, string[]>
> = {
  veg: {
    bread: ["Chapati", "2 Chapati", "3 Chapati", "4 Chapati", "5 Chapati", "Paratha"],
    rice: ["Plain Rice", "Jeera Rice", "Lemon Rice"],
    curry: [
      "Aloo Gobi",
      "Palak Paneer",
      "Lauki Chana Dal",
      "Aloo Dum",
      "Matar Paneer Gravy",
      "Chole Masala",
      "Bhendi Curry",
      "Paneer Malai Kofta",
      "Mix Vegetable Sabji",
      "Rajma Masala",
    ],
    dal: ["Chana Dal", "Arhar Dal", "Plain Dal", "Masoor Dal", "Dal Fry"],
    salad_pickle: [
      "Salad & Pickle",
      "Salad",
      "Beetroot Raita",
      "Brinjal Fry",
      "Cucumber Raita",
      "Dhaniya Chutney",
      "Tomato Sweet Chutney",
    ],
  },
  "non-veg": {
    bread: ["Chapati", "2 Chapati", "3 Chapati", "4 Chapati", "5 Chapati", "Paratha"],
    rice: ["Plain Rice", "Jeera Rice", "Lemon Rice"],
    curry: [
      "Butter Chicken",
      "Chicken Curry",
      "Egg Curry",
      "Chicken Korma",
      "Chicken Keema",
      "Fish Curry",
      "Pepper Chicken Curry",
      "Mutton Curry",
    ],
    dal: ["Chana Dal", "Arhar Dal", "Plain Dal", "Masoor Dal", "Dal Fry"],
    salad_pickle: [
      "Salad & Pickle",
      "Salad",
      "Beetroot Raita",
      "Brinjal Fry",
      "Cucumber Raita",
      "Dhaniya Chutney",
      "Tomato Sweet Chutney",
    ],
  },
};

export type WeeklyMenuDiet = "veg" | "non-veg";

export type WeeklyMenuAvailability = {
  veg: boolean;
  nonVeg: boolean;
  saturday: boolean;
  sunday: boolean;
};

export const DEFAULT_WEEKLY_MENU_AVAILABILITY: WeeklyMenuAvailability = {
  veg: true,
  nonVeg: true,
  saturday: true,
  sunday: true,
};

export function availableWeeklyMenuDiets(availability: WeeklyMenuAvailability): WeeklyMenuDiet[] {
  return [
    ...(availability.veg ? (["veg"] as const) : []),
    ...(availability.nonVeg ? (["non-veg"] as const) : []),
  ];
}

export function isSubscriptionMenuDayAvailable(
  dayOfWeek: number,
  availability: WeeklyMenuAvailability,
): boolean {
  if (dayOfWeek === 5) return availability.saturday;
  if (dayOfWeek === 6) return availability.sunday;
  return dayOfWeek >= 0 && dayOfWeek < WEEKLY_MENU_DAYS.length;
}

export function defaultWeeklyMenuDiet(availability: WeeklyMenuAvailability): WeeklyMenuDiet {
  return availability.veg ? "veg" : "non-veg";
}

export type WeeklyMenuMeal = (typeof WEEKLY_MENU_MEALS)[number];
export type WeeklyMenuCategory = (typeof WEEKLY_MENU_CATEGORIES)[number]["key"];

export type TrialPlateSelection = {
  dayOfWeek: number;
  mealSlot: WeeklyMenuMeal;
  diet: WeeklyMenuDiet;
};

export function trialPlatePricePaise(subscriptionPricePaise: number): number {
  return subscriptionPricePaise + TRIAL_PRICE_PREMIUM_PAISE;
}

export function weeklyMenuDishOptions(
  category: WeeklyMenuCategory,
  dishes: { name: string; category: string; is_veg: boolean }[],
  diet: WeeklyMenuDiet,
  selectedDish = "",
): string[] {
  const isVeg = diet === "veg";
  const catalogDishes = dishes
    .filter(
      (dish) =>
        dish.is_veg === isVeg &&
        (dish.category === category || (category === "curry" && dish.category === "special")),
    )
    .map((dish) => dish.name);
  return [
    ...new Set([
      ...WEEKLY_MENU_DISH_OPTIONS[diet][category],
      ...catalogDishes,
      ...(selectedDish ? [selectedDish] : []),
    ]),
  ];
}

export type WeeklyMenuEntry = {
  day_of_week: number;
  meal_slot: WeeklyMenuMeal;
  category: WeeklyMenuCategory;
  is_veg: boolean;
  dish_name: string;
};

export function selectWeeklyMenuItems(
  entries: WeeklyMenuEntry[],
  dayOfWeek: number,
  mealSlot: WeeklyMenuMeal,
  diet: WeeklyMenuDiet,
): WeeklyMenuEntry[] {
  return WEEKLY_MENU_CATEGORIES.flatMap(({ key: category }) => {
    const entry = entries.find(
      (candidate) =>
        candidate.day_of_week === dayOfWeek &&
        candidate.meal_slot === mealSlot &&
        candidate.is_veg === (diet === "veg") &&
        candidate.category === category &&
        candidate.dish_name.trim().length > 0,
    );
    return entry ? [entry] : [];
  });
}

export function createEmptyWeeklyMenu(): WeeklyMenuEntry[] {
  return [true, false].flatMap((is_veg) =>
    WEEKLY_MENU_DAYS.flatMap((_, day_of_week) =>
      WEEKLY_MENU_MEALS.flatMap((meal_slot) =>
        WEEKLY_MENU_CATEGORIES.map(({ key: category }) => ({
          day_of_week,
          meal_slot,
          category,
          is_veg,
          dish_name: "",
        })),
      ),
    ),
  );
}

export function normalizeWeeklyMenu(entries: WeeklyMenuEntry[]): WeeklyMenuEntry[] {
  const entriesByKey = new Map(
    entries.map((entry) => [
      `${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`,
      entry.dish_name,
    ]),
  );
  return createEmptyWeeklyMenu().map((entry) => ({
    ...entry,
    dish_name:
      entriesByKey.get(
        `${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`,
      ) ?? "",
  }));
}
