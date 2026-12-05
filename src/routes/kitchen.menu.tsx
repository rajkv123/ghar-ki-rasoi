import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ImageUpload } from "@/components/image-upload";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { INDIAN_STATES } from "@/lib/kitchen/catalog";
import { todayIsoDate } from "@/lib/kitchen/format";
import {
  getWeeklyMenu,
  listKitchenMenu,
  saveMenuItem,
  saveWeeklyMenu,
  setMenuAvailability,
} from "@/lib/kitchen/server";
import type { MenuItem } from "@/lib/kitchen/types";
import { formatInr } from "@/lib/kitchen/format";
import {
  DEFAULT_WEEKLY_MENU_AVAILABILITY,
  normalizeWeeklyMenu,
  weeklyMenuDishOptions,
  WEEKLY_MENU_CATEGORIES,
  WEEKLY_MENU_DAYS,
  WEEKLY_MENU_MEALS,
  type WeeklyMenuEntry,
  type WeeklyMenuDiet,
  type WeeklyMenuAvailability,
} from "@/lib/kitchen/weekly-menu";

export const Route = createFileRoute("/kitchen/menu")({
  component: KitchenMenuPage,
});

const emptyForm = {
  name: "",
  description: "",
  state_origin: "Karnataka",
  flavor: "",
  category: "thali",
  meal_slot: "lunch",
  price_rupees: 199,
  calories: 600,
  protein_g: 20,
  carbs_g: 70,
  fat_g: 18,
  is_veg: true,
  spice_level: 2,
  image_url: "/dishes/home-thali.jpg",
  is_available: true,
  available_date: todayIsoDate(),
  is_weekly_special: false,
  is_alacarte: true,
};

const MENU_ITEM_CATEGORIES = [
  { value: "bread", label: "Bread" },
  { value: "rice", label: "Rice" },
  { value: "curry", label: "Curry" },
  { value: "dal", label: "Dal" },
  { value: "salad_pickle", label: "Salad & pickle" },
  { value: "special", label: "Special" },
  { value: "thali", label: "Thali" },
  { value: "sweet", label: "Sweet" },
] as const;

type MenuForm = Omit<typeof emptyForm, "available_date"> & {
  available_date: string | null;
};

function KitchenMenuPage() {
  const q = useQuery({
    queryKey: ["kitchen-menu"],
    queryFn: () => listKitchenMenu(),
  });
  const weeklyQ = useQuery({
    queryKey: ["weekly-menu"],
    queryFn: () => getWeeklyMenu(),
  });
  const [activeView, setActiveView] = useState<"board" | "weekly">("board");
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const [form, setForm] = useState<MenuForm>(emptyForm);
  const [busy, setBusy] = useState(false);
  const [weeklyEntries, setWeeklyEntries] = useState<WeeklyMenuEntry[]>([]);
  const [weeklyAvailability, setWeeklyAvailability] = useState<WeeklyMenuAvailability>(
    DEFAULT_WEEKLY_MENU_AVAILABILITY,
  );
  const [weeklyDiet, setWeeklyDiet] = useState<WeeklyMenuDiet>("veg");
  const [selectedDay, setSelectedDay] = useState(0);
  const [weeklyBusy, setWeeklyBusy] = useState(false);

  useEffect(() => {
    if (weeklyQ.data) {
      setWeeklyEntries(normalizeWeeklyMenu(weeklyQ.data.entries));
      setWeeklyAvailability(weeklyQ.data.availability);
    }
  }, [weeklyQ.data]);

  function openNew() {
    setEditing("new");
    setForm({ ...emptyForm, available_date: todayIsoDate() });
  }

  function openEdit(item: MenuItem) {
    setEditing(item.id);
    setForm({
      name: item.name,
      description: item.description,
      state_origin: item.state_origin,
      flavor: item.flavor,
      category: item.category,
      meal_slot: item.meal_slot,
      price_rupees: item.price_paise / 100,
      calories: item.calories,
      protein_g: item.protein_g,
      carbs_g: item.carbs_g,
      fat_g: item.fat_g,
      is_veg: item.is_veg,
      spice_level: item.spice_level,
      image_url: item.image_url,
      is_available: item.is_available,
      available_date: item.available_date ?? todayIsoDate(),
      is_weekly_special: item.is_weekly_special,
      is_alacarte: item.is_alacarte,
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">
            {activeView === "board" ? "Daily board" : "Weekly menu"}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {activeView === "board"
              ? "Manage the dishes customers can order today."
              : "Set the lunch and dinner rotation customers see before subscribing."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeView === "board" ? "default" : "outline"}
            onClick={() => setActiveView("board")}
          >
            Daily board
          </Button>
          <Button
            variant={activeView === "weekly" ? "default" : "outline"}
            onClick={() => setActiveView("weekly")}
          >
            Weekly menu
          </Button>
          {activeView === "board" && <Button onClick={openNew}>Add today's dish</Button>}
        </div>
      </div>

      {activeView === "weekly" ? (
        weeklyQ.isLoading ? (
          <Card className="p-5 text-sm text-muted">Loading the weekly menu…</Card>
        ) : weeklyQ.isError ? (
          <Card className="space-y-3 p-5">
            <p className="text-sm text-muted">
              {weeklyQ.error instanceof Error
                ? weeklyQ.error.message
                : "Could not load the weekly menu."}
            </p>
            <Button variant="outline" onClick={() => void weeklyQ.refetch()}>
              Try again
            </Button>
          </Card>
        ) : (
          <Card className="p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  Menu rotation
                </p>
                <h3 className="mt-1 font-display text-xl">
                  {WEEKLY_MENU_DAYS[selectedDay]} · {weeklyDiet === "veg" ? "Veg" : "Non-veg"}
                </h3>
              </div>
              <Badge>7 days · lunch & dinner</Badge>
            </div>
            <div className="mt-4 flex gap-2" role="tablist" aria-label="Weekly menu type">
              {(["veg", "non-veg"] as const).map((diet) => (
                <button
                  key={diet}
                  type="button"
                  role="tab"
                  aria-selected={weeklyDiet === diet}
                  onClick={() => setWeeklyDiet(diet)}
                  className={`min-h-11 rounded-full px-5 text-sm font-medium capitalize ${
                    weeklyDiet === diet
                      ? "bg-primary text-primary-fg"
                      : "bg-fg/6 text-muted hover:bg-fg/10"
                  }`}
                >
                  {diet === "veg" ? "Veg menu" : "Non-veg menu"}
                </button>
              ))}
            </div>
            <section
              className="mt-5 grid gap-3 sm:grid-cols-2"
              aria-label="Subscription availability"
            >
              {[
                { diet: "veg", label: "Vegetarian menu", enabled: weeklyAvailability.veg },
                {
                  diet: "non-veg",
                  label: "Non-vegetarian menu",
                  enabled: weeklyAvailability.nonVeg,
                },
              ].map(({ diet, label, enabled }) => (
                <label
                  key={diet}
                  className="flex min-h-14 items-center gap-3 rounded-lg border border-border px-4 py-3"
                >
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(event) =>
                      setWeeklyAvailability((current) =>
                        diet === "veg"
                          ? { ...current, veg: event.target.checked }
                          : { ...current, nonVeg: event.target.checked },
                      )
                    }
                    className="size-4 accent-primary"
                  />
                  <span className="flex-1 text-sm font-medium">{label}</span>
                  <Badge tone={enabled ? "primary" : undefined}>
                    {enabled ? "Available" : "Unavailable"}
                  </Badge>
                </label>
              ))}
            </section>
            <p className="mt-2 text-sm text-muted">
              Turn off a menu when you’re not cooking it. Customers can subscribe only to available
              menus.
            </p>
            <section className="mt-5 space-y-3" aria-label="Weekend subscription menu visibility">
              <h4 className="font-display text-lg">Weekend subscription menu</h4>
              <p className="text-sm text-muted">
                Choose whether weekend menus appear in the customer subscription preview.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { day: "saturday", label: "Show Saturday" },
                    { day: "sunday", label: "Show Sunday" },
                  ] as const
                ).map(({ day, label }) => (
                  <label
                    key={day}
                    className="flex min-h-14 items-center gap-3 rounded-lg border border-border px-4 py-3"
                  >
                    <input
                      type="checkbox"
                      checked={weeklyAvailability[day]}
                      onChange={(event) =>
                        setWeeklyAvailability((current) => ({
                          ...current,
                          [day]: event.target.checked,
                        }))
                      }
                      className="size-4 accent-primary"
                    />
                    <span className="flex-1 text-sm font-medium">{label}</span>
                    <Badge tone={weeklyAvailability[day] ? "primary" : undefined}>
                      {weeklyAvailability[day] ? "Visible" : "Hidden"}
                    </Badge>
                  </label>
                ))}
              </div>
            </section>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {WEEKLY_MENU_DAYS.map((day, index) => (
                <button
                  key={day}
                  type="button"
                  aria-pressed={selectedDay === index}
                  onClick={() => setSelectedDay(index)}
                  className={`min-h-11 rounded-md px-2 text-sm font-medium ${
                    selectedDay === index
                      ? "bg-primary text-primary-fg"
                      : "bg-fg/6 text-muted hover:bg-fg/10"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {WEEKLY_MENU_MEALS.map((meal) => (
                <section key={meal} className="rounded-lg border border-border p-4">
                  <h4 className="font-display text-lg capitalize">{meal}</h4>
                  <div className="mt-3 space-y-3">
                    {WEEKLY_MENU_CATEGORIES.map(({ key, label }) => {
                      const entryIndex = weeklyEntries.findIndex(
                        (entry) =>
                          entry.day_of_week === selectedDay &&
                          entry.meal_slot === meal &&
                          entry.category === key &&
                          entry.is_veg === (weeklyDiet === "veg"),
                      );
                      const entry = weeklyEntries[entryIndex];
                      const options = weeklyMenuDishOptions(
                        key,
                        q.data ?? [],
                        weeklyDiet,
                        entry?.dish_name ?? "",
                      );
                      return (
                        <div key={key} className="space-y-1">
                          <Label htmlFor={`weekly-${meal}-${key}`}>{label}</Label>
                          <select
                            id={`weekly-${meal}-${key}`}
                            value={entry?.dish_name ?? ""}
                            className="flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]"
                            onChange={(event) => {
                              const dish_name = event.target.value;
                              setWeeklyEntries((current) =>
                                current.map((item, index) =>
                                  index === entryIndex ? { ...item, dish_name } : item,
                                ),
                              );
                            }}
                          >
                            <option value="">Not serving</option>
                            {options.map((dish) => (
                              <option key={dish} value={dish}>
                                {dish}
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                disabled={weeklyBusy || weeklyQ.isFetching}
                onClick={async () => {
                  setWeeklyBusy(true);
                  try {
                    const saved = await saveWeeklyMenu({
                      data: { entries: weeklyEntries, availability: weeklyAvailability },
                    });
                    setWeeklyEntries(normalizeWeeklyMenu(saved.entries));
                    setWeeklyAvailability(saved.availability);
                    toast("Weekly menu saved");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Could not save weekly menu");
                  } finally {
                    setWeeklyBusy(false);
                  }
                }}
              >
                {weeklyBusy ? "Saving…" : "Save weekly menu"}
              </Button>
              <p className="text-sm text-muted">Changes appear on the subscription page.</p>
            </div>
          </Card>
        )
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <ul className="space-y-2">
              {(q.data ?? []).map((item) => (
                <li key={item.id}>
                  <Card className="flex items-center gap-3 p-3">
                    <img src={item.image_url} alt="" className="size-14 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{item.name}</p>
                      <p className="text-xs text-muted">
                        {item.state_origin} · {formatInr(item.price_paise)} · {item.calories} kcal
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {item.is_weekly_special && <Badge tone="primary">Special</Badge>}
                        {!item.is_available && <Badge>Hidden</Badge>}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => openEdit(item)}>
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={async () => {
                        await setMenuAvailability({
                          data: { id: item.id, is_available: !item.is_available },
                        });
                        void q.refetch();
                      }}
                    >
                      {item.is_available ? "Hide" : "Show"}
                    </Button>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
          {editing !== null && (
            <Card className="h-fit space-y-3 p-4">
              <h3 className="font-display text-xl">
                {editing === "new" ? "New dish" : "Edit dish"}
              </h3>
              <ImageUpload
                label="Photo"
                value={form.image_url}
                onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
              />
              <div className="space-y-1.5">
                <Label htmlFor="dn">Name</Label>
                <Input
                  id="dn"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dd">Description</Label>
                <Textarea
                  id="dd"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>State</Label>
                  <select
                    value={form.state_origin}
                    onChange={(e) => setForm((f) => ({ ...f, state_origin: e.target.value }))}
                    className="flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label>Meal</Label>
                  <select
                    value={form.meal_slot}
                    onChange={(e) => setForm((f) => ({ ...f, meal_slot: e.target.value }))}
                    className="flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]"
                  >
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="any">Any</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label>Dish category</Label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]"
                  >
                    {MENU_ITEM_CATEGORIES.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fl">Flavour</Label>
                <Input
                  id="fl"
                  value={form.flavor}
                  onChange={(e) => setForm((f) => ({ ...f, flavor: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="pr">Price (₹)</Label>
                  <Input
                    id="pr"
                    type="number"
                    value={form.price_rupees}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, price_rupees: Number(e.target.value) }))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cal">Calories</Label>
                  <Input
                    id="cal"
                    type="number"
                    value={form.calories}
                    onChange={(e) => setForm((f) => ({ ...f, calories: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Protein g</Label>
                  <Input
                    type="number"
                    value={form.protein_g}
                    onChange={(e) => setForm((f) => ({ ...f, protein_g: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Carbs g</Label>
                  <Input
                    type="number"
                    value={form.carbs_g}
                    onChange={(e) => setForm((f) => ({ ...f, carbs_g: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Fat g</Label>
                  <Input
                    type="number"
                    value={form.fat_g}
                    onChange={(e) => setForm((f) => ({ ...f, fat_g: Number(e.target.value) }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Spice 1–5</Label>
                  <Input
                    type="number"
                    min={1}
                    max={5}
                    value={form.spice_level}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, spice_level: Number(e.target.value) }))
                    }
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_veg}
                  onChange={(e) => setForm((f) => ({ ...f, is_veg: e.target.checked }))}
                />
                Vegetarian
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_weekly_special}
                  onChange={(e) => setForm((f) => ({ ...f, is_weekly_special: e.target.checked }))}
                />
                Weekly state special
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_alacarte}
                  onChange={(e) => setForm((f) => ({ ...f, is_alacarte: e.target.checked }))}
                />
                A la carte
              </label>
              <div className="space-y-1.5">
                <Label>Available date (daily board)</Label>
                <Input
                  type="date"
                  value={form.available_date ?? ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, available_date: e.target.value || null }))
                  }
                />
              </div>
              <div className="flex gap-2">
                <Button
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await saveMenuItem({
                        data: {
                          id: editing === "new" ? undefined : editing,
                          ...form,
                          available_date: form.is_weekly_special ? null : form.available_date,
                        },
                      });
                      toast("Dish saved");
                      setEditing(null);
                      void q.refetch();
                    } catch (err) {
                      toast.error(err instanceof Error ? err.message : "Could not save");
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  {busy ? "Saving…" : "Save"}
                </Button>
                <Button variant="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
