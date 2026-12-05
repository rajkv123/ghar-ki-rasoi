import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CookingPot, Salad, Soup, Wheat, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatInr } from "@/lib/kitchen/format";
import type { MenuItem, Plan } from "@/lib/kitchen/types";
import {
  availableWeeklyMenuDiets,
  defaultWeeklyMenuDiet,
  selectWeeklyMenuItems,
  WEEKLY_MENU_CATEGORIES,
  WEEKLY_MENU_DAYS,
  WEEKLY_MENU_MEALS,
  TRIAL_PLATE_ESTIMATED_MACROS,
  TRIAL_PLATE_CART_ITEM_ID,
  trialPlatePricePaise,
  type WeeklyMenuAvailability,
  type WeeklyMenuDiet,
  type WeeklyMenuEntry,
  type WeeklyMenuMeal,
  type WeeklyMenuCategory,
  type TrialPlateSelection,
} from "@/lib/kitchen/weekly-menu";

const CATEGORY_ICONS: Record<WeeklyMenuCategory, LucideIcon> = {
  bread: Wheat,
  rice: Soup,
  curry: CookingPot,
  dal: Soup,
  salad_pickle: Salad,
};

export function TodayPlate({
  dayOfWeek,
  entries,
  availability,
  plans,
  onTrialAdded,
}: {
  dayOfWeek: number;
  entries: WeeklyMenuEntry[];
  availability: WeeklyMenuAvailability;
  plans: Plan[];
  onTrialAdded?: () => void;
}) {
  const addToCart = useCart((state) => state.add);
  const cartLines = useCart((state) => state.lines);
  const availableDiets = availableWeeklyMenuDiets(availability);
  const [diet, setDiet] = useState<WeeklyMenuDiet>(() => defaultWeeklyMenuDiet(availability));
  const [meal, setMeal] = useState<WeeklyMenuMeal>("lunch");
  const dayName = WEEKLY_MENU_DAYS[dayOfWeek] ?? "Today";
  const dietsWithMenu = availableDiets.filter((option) =>
    WEEKLY_MENU_MEALS.some(
      (mealSlot) => selectWeeklyMenuItems(entries, dayOfWeek, mealSlot, option).length > 0,
    ),
  );
  const activeDiet = dietsWithMenu.includes(diet)
    ? diet
    : (dietsWithMenu[0] ?? defaultWeeklyMenuDiet(availability));
  const availableMeals = WEEKLY_MENU_MEALS.filter(
    (mealSlot) => selectWeeklyMenuItems(entries, dayOfWeek, mealSlot, activeDiet).length > 0,
  );
  const activeMeal = availableMeals.includes(meal) ? meal : (availableMeals[0] ?? "lunch");
  const menuItems = selectWeeklyMenuItems(entries, dayOfWeek, activeMeal, activeDiet);
  const mainItem = menuItems.find((item) => item.category === "curry") ?? menuItems[0];
  const plateItems = mainItem ? [mainItem, ...menuItems.filter((item) => item !== mainItem)] : [];
  const fullMealPlan = plans.find((plan) => plan.slug === `${activeDiet}-solo-${activeMeal}-full`);
  const subscriptionPrice =
    fullMealPlan &&
    Number.isSafeInteger(fullMealPlan.per_meal_price_paise) &&
    fullMealPlan.per_meal_price_paise > 0
      ? fullMealPlan.per_meal_price_paise
      : undefined;
  const trialPrice =
    subscriptionPrice === undefined ? undefined : trialPlatePricePaise(subscriptionPrice);
  const trialAlreadyInCart = cartLines.some((line) => line.item.id === TRIAL_PLATE_CART_ITEM_ID);

  function addTrialPlate() {
    if (!fullMealPlan || trialPrice === undefined || plateItems.length === 0) return;
    const selection: TrialPlateSelection = {
      dayOfWeek,
      mealSlot: activeMeal,
      diet: activeDiet,
    };
    const item: MenuItem = {
      id: TRIAL_PLATE_CART_ITEM_ID,
      name: `Trial Full Meal — ${activeDiet === "veg" ? "Vegetarian" : "Non-vegetarian"} ${activeMeal}`,
      description: plateItems.map((plateItem) => plateItem.dish_name).join(", "),
      state_origin: "Gharaunda Rasoi",
      flavor: "Home-style",
      category: "trial_plate",
      meal_slot: activeMeal,
      price_paise: trialPrice,
      calories: fullMealPlan.calories_per_day,
      ...TRIAL_PLATE_ESTIMATED_MACROS,
      is_veg: activeDiet === "veg",
      spice_level: 0,
      image_url: "/dishes/home-thali.jpg",
      is_available: true,
      available_date: null,
      is_weekly_special: false,
      is_alacarte: false,
      sort_order: 0,
    };
    addToCart(item, 1, selection);
    onTrialAdded?.();
  }

  if (plateItems.length === 0) {
    return (
      <section aria-labelledby="today-plate-heading" className="mt-6">
        <div className="today-menu-highlight flex flex-col gap-4 rounded-3xl border-2 border-primary/35 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-2">
            <div className="w-fit rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-fg motion-safe:animate-pulse">
              Today’s menu
            </div>
            <h3 id="today-plate-heading" className="font-display text-2xl">
              {dayName}’s menu is being prepared
            </h3>
            <p className="text-sm text-muted">
              The kitchen hasn’t added dishes to {dayName}’s weekly menu yet.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/subscribe">See the weekly menu</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="today-plate-heading" className="mt-6">
      <div className="today-menu-highlight grid overflow-hidden rounded-3xl border-2 border-primary/35 bg-surface lg:grid-cols-2">
        <div className="grid place-items-center bg-accent/5 p-5 sm:p-8">
          <div className="w-full max-w-sm rounded-3xl border-4 border-border bg-elevated p-3 shadow-card sm:p-4">
            <div className="grid aspect-square grid-cols-5 grid-rows-3 gap-2 sm:gap-3">
              {plateItems.map((item, index) => {
                const isMain = index === 0;
                const isLast = index === plateItems.length - 1;
                const CategoryIcon = CATEGORY_ICONS[item.category];
                return (
                  <div
                    key={item.category}
                    className={`flex min-w-0 flex-col justify-center overflow-hidden rounded-2xl border border-primary/15 bg-surface p-2 sm:p-3 ${
                      isMain
                        ? "col-span-3 row-span-2 bg-primary/10"
                        : isLast
                          ? "col-span-3"
                          : "col-span-2"
                    }`}
                  >
                    <CategoryIcon
                      aria-hidden="true"
                      className={isMain ? "size-8 text-primary sm:size-10" : "size-6 text-primary"}
                    />
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted sm:text-xs">
                      {WEEKLY_MENU_CATEGORIES.find(({ key }) => key === item.category)?.label}
                    </p>
                    <p
                      className={`mt-0.5 line-clamp-2 font-semibold leading-snug ${
                        isMain ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                      }`}
                    >
                      {item.dish_name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="w-fit rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-fg motion-safe:animate-pulse">
            <span className="mr-2 inline-block size-2 rounded-full bg-primary-fg" />
            Today’s menu
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {dayName} · {activeMeal} · {activeDiet === "veg" ? "Vegetarian" : "Non-vegetarian"}
          </p>
          <h3 id="today-plate-heading" className="mt-2 font-display text-3xl sm:text-4xl">
            Today’s Trial {activeMeal} plate (Full Meal)
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            A comforting home-style spread, straight from the kitchen’s saved weekly menu.
          </p>

          {availableMeals.length > 1 && (
            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Meal time">
              {availableMeals.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={activeMeal === option}
                  onClick={() => setMeal(option)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium capitalize ${
                    activeMeal === option
                      ? "bg-primary text-primary-fg"
                      : "bg-fg/6 text-muted hover:bg-fg/10"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {dietsWithMenu.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Menu type">
              {dietsWithMenu.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={activeDiet === option}
                  onClick={() => setDiet(option)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium ${
                    activeDiet === option
                      ? "bg-accent text-accent-fg"
                      : "bg-fg/6 text-muted hover:bg-fg/10"
                  }`}
                >
                  {option === "veg" ? "Veg" : "Non-veg"}
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 space-y-1 text-sm">
            {trialPrice !== undefined && subscriptionPrice !== undefined ? (
              <>
                <p className="font-medium tabular-nums">Trial price: {formatInr(trialPrice)}</p>
                <p className="text-muted tabular-nums">
                  Subscription price: {formatInr(subscriptionPrice)} per full meal
                </p>
              </>
            ) : (
              <p className="text-muted">Pricing for this full meal is unavailable.</p>
            )}
            <p className="text-xs text-subtle">
              One trial order per mobile number and delivery address.
            </p>
            <p className="text-xs text-subtle">
              Nutrition macros are estimates for a typical full meal.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              disabled={
                !fullMealPlan ||
                trialPrice === undefined ||
                plateItems.length === 0 ||
                trialAlreadyInCart
              }
              onClick={addTrialPlate}
            >
              {trialAlreadyInCart ? "Trial plate in bag" : "Add trial plate to bag"}
            </Button>
            <Button asChild size="lg">
              <Link to="/subscribe">Explore meal plans</Link>
            </Button>
            <Link
              to="/menu"
              className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium underline-offset-4 hover:underline"
            >
              Browse one-time menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
