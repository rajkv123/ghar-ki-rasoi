import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  availableWeeklyMenuDiets,
  defaultWeeklyMenuDiet,
  WEEKLY_MENU_CATEGORIES,
  WEEKLY_MENU_DAYS,
  WEEKLY_MENU_MEALS,
  isSubscriptionMenuDayAvailable,
  type WeeklyMenuEntry,
  type WeeklyMenuDiet,
  type WeeklyMenuAvailability,
} from "@/lib/kitchen/weekly-menu";

type WeeklyMenuPreviewProps = {
  entries: WeeklyMenuEntry[];
  availability: WeeklyMenuAvailability;
};

export function WeeklyMenuPreview({ entries, availability }: WeeklyMenuPreviewProps) {
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const availableDiets = availableWeeklyMenuDiets(availability);
  const [diet, setDiet] = useState<WeeklyMenuDiet>(() => defaultWeeklyMenuDiet(availability));
  const activeDiet = availableDiets.includes(diet) ? diet : defaultWeeklyMenuDiet(availability);
  const menu = new Map(
    entries.map((entry) => [
      `${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`,
      entry.dish_name,
    ]),
  );
  const hasDishes = entries.some(
    (entry) =>
      entry.is_veg === (activeDiet === "veg") &&
      entry.dish_name.trim() &&
      isSubscriptionMenuDayAvailable(entry.day_of_week, availability),
  );
  const visibleDays = WEEKLY_MENU_DAYS.map((day, dayIndex) => ({ day, dayIndex })).filter(
    ({ dayIndex }) => isSubscriptionMenuDayAvailable(dayIndex, availability),
  );

  return (
    <section className="mt-8" aria-labelledby="weekly-menu-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Before you subscribe
          </p>
          <h2 id="weekly-menu-heading" className="mt-1 font-display text-3xl">
            What’s cooking this week
          </h2>
        </div>
        <div className="grid gap-2 sm:justify-items-end">
          {availableDiets.length > 1 && (
            <div className="flex gap-2" role="tablist" aria-label="Menu type">
              {availableDiets.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={activeDiet === option}
                  onClick={() => setDiet(option)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium ${
                    activeDiet === option
                      ? "bg-primary text-primary-fg"
                      : "bg-fg/6 text-muted hover:bg-fg/10"
                  }`}
                >
                  {option === "veg" ? "Veg menu" : "Non-veg menu"}
                </button>
              ))}
            </div>
          )}
          <div className="flex rounded-full bg-fg/6 p-1" role="group" aria-label="Menu period">
            {(["weekly", "monthly"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={period === option}
                onClick={() => setPeriod(option)}
                className={`min-h-10 rounded-full px-4 text-sm font-medium capitalize ${
                  period === option ? "bg-surface text-fg shadow-card" : "text-muted"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        {period === "weekly"
          ? `See the ${activeDiet === "veg" ? "vegetarian" : "non-vegetarian"} lunch and dinner rotation for days the kitchen has made available.`
          : `Your kitchen’s ${activeDiet === "veg" ? "vegetarian" : "non-vegetarian"} weekly menu repeats through the month, so you can preview the meals in your monthly plan.`}
      </p>
      {!hasDishes && (
        <Card className="mt-4 p-5 text-sm text-muted">
          {availableDiets.length === 0
            ? "Weekly subscriptions are currently unavailable. Please check back soon."
            : `The kitchen is preparing its ${diet === "veg" ? "vegetarian" : "non-vegetarian"} menu. Check back soon to see this week’s dishes.`}
        </Card>
      )}
      {availableDiets.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDays.map(({ day, dayIndex }) => (
            <Card key={day} className="p-4">
              <h3 className="font-display text-xl">{day}</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {WEEKLY_MENU_MEALS.map((meal) => (
                  <section key={meal} aria-label={`${day} ${meal}`}>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {meal}
                    </h4>
                    <dl className="mt-2 space-y-1.5">
                      {WEEKLY_MENU_CATEGORIES.map(({ key, label }) => {
                        const dish = menu
                          .get(`${activeDiet === "veg"}:${dayIndex}:${meal}:${key}`)
                          ?.trim();
                        if (!dish && !hasDishes) return null;
                        return (
                          <div
                            key={key}
                            className="grid grid-cols-[7rem_1fr] gap-2 text-sm leading-5"
                          >
                            <dt className="text-muted">{label}</dt>
                            <dd className={dish ? "font-medium" : "text-muted"}>
                              {dish || "To be announced"}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </section>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
