import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { _ as todayIsoDate, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { _ as listKitchenMenu, g as getWeeklyMenu, j as setMenuAvailability, k as saveWeeklyMenu, w as saveMenuItem } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { g as Button } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { r as INDIAN_STATES } from "./catalog-SOfiC0u6.mjs";
import { c as weeklyMenuDishOptions, i as WEEKLY_MENU_MEALS, n as WEEKLY_MENU_CATEGORIES, r as WEEKLY_MENU_DAYS, s as normalizeWeeklyMenu, t as DEFAULT_WEEKLY_MENU_AVAILABILITY } from "./weekly-menu-CUws0fZr.mjs";
import { t as Badge } from "./badge-BXlGDwhF.mjs";
import { n as Textarea, t as ImageUpload } from "./textarea-nKnA5Qfo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kitchen.menu-DltU_7SI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyForm = {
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
	is_alacarte: true
};
var MENU_ITEM_CATEGORIES = [
	{
		value: "bread",
		label: "Bread"
	},
	{
		value: "rice",
		label: "Rice"
	},
	{
		value: "curry",
		label: "Curry"
	},
	{
		value: "dal",
		label: "Dal"
	},
	{
		value: "salad_pickle",
		label: "Salad & pickle"
	},
	{
		value: "special",
		label: "Special"
	},
	{
		value: "thali",
		label: "Thali"
	},
	{
		value: "sweet",
		label: "Sweet"
	}
];
function KitchenMenuPage() {
	const q = useQuery({
		queryKey: ["kitchen-menu"],
		queryFn: () => listKitchenMenu()
	});
	const weeklyQ = useQuery({
		queryKey: ["weekly-menu"],
		queryFn: () => getWeeklyMenu()
	});
	const [activeView, setActiveView] = (0, import_react.useState)("board");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [weeklyEntries, setWeeklyEntries] = (0, import_react.useState)([]);
	const [weeklyAvailability, setWeeklyAvailability] = (0, import_react.useState)(DEFAULT_WEEKLY_MENU_AVAILABILITY);
	const [weeklyDiet, setWeeklyDiet] = (0, import_react.useState)("veg");
	const [selectedDay, setSelectedDay] = (0, import_react.useState)(0);
	const [weeklyBusy, setWeeklyBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (weeklyQ.data) {
			setWeeklyEntries(normalizeWeeklyMenu(weeklyQ.data.entries));
			setWeeklyAvailability(weeklyQ.data.availability);
		}
	}, [weeklyQ.data]);
	function openNew() {
		setEditing("new");
		setForm({
			...emptyForm,
			available_date: todayIsoDate()
		});
	}
	function openEdit(item) {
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
			is_alacarte: item.is_alacarte
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: activeView === "board" ? "Daily board" : "Weekly menu"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: activeView === "board" ? "Manage the dishes customers can order today." : "Set the lunch and dinner rotation customers see before subscribing."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: activeView === "board" ? "default" : "outline",
						onClick: () => setActiveView("board"),
						children: "Daily board"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: activeView === "weekly" ? "default" : "outline",
						onClick: () => setActiveView("weekly"),
						children: "Weekly menu"
					}),
					activeView === "board" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: openNew,
						children: "Add today's dish"
					})
				]
			})]
		}), activeView === "weekly" ? weeklyQ.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "p-5 text-sm text-muted",
			children: "Loading the weekly menu…"
		}) : weeklyQ.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "space-y-3 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: weeklyQ.error instanceof Error ? weeklyQ.error.message : "Could not load the weekly menu."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => void weeklyQ.refetch(),
				children: "Try again"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-4 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-[0.14em] text-muted",
						children: "Menu rotation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-1 font-display text-xl",
						children: [
							WEEKLY_MENU_DAYS[selectedDay],
							" · ",
							weeklyDiet === "veg" ? "Veg" : "Non-veg"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "7 days · lunch & dinner" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex gap-2",
					role: "tablist",
					"aria-label": "Weekly menu type",
					children: ["veg", "non-veg"].map((diet) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": weeklyDiet === diet,
						onClick: () => setWeeklyDiet(diet),
						className: `min-h-11 rounded-full px-5 text-sm font-medium capitalize ${weeklyDiet === diet ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted hover:bg-fg/10"}`,
						children: diet === "veg" ? "Veg menu" : "Non-veg menu"
					}, diet))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-5 grid gap-3 sm:grid-cols-2",
					"aria-label": "Subscription availability",
					children: [{
						diet: "veg",
						label: "Vegetarian menu",
						enabled: weeklyAvailability.veg
					}, {
						diet: "non-veg",
						label: "Non-vegetarian menu",
						enabled: weeklyAvailability.nonVeg
					}].map(({ diet, label, enabled }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-14 items-center gap-3 rounded-lg border border-border px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: enabled,
								onChange: (event) => setWeeklyAvailability((current) => diet === "veg" ? {
									...current,
									veg: event.target.checked
								} : {
									...current,
									nonVeg: event.target.checked
								}),
								className: "size-4 accent-primary"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 text-sm font-medium",
								children: label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								tone: enabled ? "primary" : void 0,
								children: enabled ? "Available" : "Unavailable"
							})
						]
					}, diet))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Turn off a menu when you’re not cooking it. Customers can subscribe only to available menus."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7",
					children: WEEKLY_MENU_DAYS.map((day, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": selectedDay === index,
						onClick: () => setSelectedDay(index),
						className: `min-h-11 rounded-md px-2 text-sm font-medium ${selectedDay === index ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted hover:bg-fg/10"}`,
						children: day.slice(0, 3)
					}, day))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 grid gap-4 md:grid-cols-2",
					children: WEEKLY_MENU_MEALS.map((meal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-lg border border-border p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "font-display text-lg capitalize",
							children: meal
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 space-y-3",
							children: WEEKLY_MENU_CATEGORIES.map(({ key, label }) => {
								const entryIndex = weeklyEntries.findIndex((entry) => entry.day_of_week === selectedDay && entry.meal_slot === meal && entry.category === key && entry.is_veg === (weeklyDiet === "veg"));
								const entry = weeklyEntries[entryIndex];
								const options = weeklyMenuDishOptions(key, q.data ?? [], weeklyDiet, entry?.dish_name ?? "");
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: `weekly-${meal}-${key}`,
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										id: `weekly-${meal}-${key}`,
										value: entry?.dish_name ?? "",
										className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
										onChange: (event) => {
											const dish_name = event.target.value;
											setWeeklyEntries((current) => current.map((item, index) => index === entryIndex ? {
												...item,
												dish_name
											} : item));
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											children: "Not serving"
										}), options.map((dish) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: dish,
											children: dish
										}, dish))]
									})]
								}, key);
							})
						})]
					}, meal))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: weeklyBusy || weeklyQ.isFetching,
						onClick: async () => {
							setWeeklyBusy(true);
							try {
								const saved = await saveWeeklyMenu({ data: {
									entries: weeklyEntries,
									availability: weeklyAvailability
								} });
								setWeeklyEntries(normalizeWeeklyMenu(saved.entries));
								setWeeklyAvailability(saved.availability);
								toast("Weekly menu saved");
							} catch (err) {
								toast.error(err instanceof Error ? err.message : "Could not save weekly menu");
							} finally {
								setWeeklyBusy(false);
							}
						},
						children: weeklyBusy ? "Saving…" : "Save weekly menu"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Changes appear on the subscription page."
					})]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1fr_380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: (q.data ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center gap-3 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.image_url,
							alt: "",
							className: "size-14 rounded-md object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-medium",
									children: item.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted",
									children: [
										item.state_origin,
										" · ",
										formatInr(item.price_paise),
										" · ",
										item.calories,
										" kcal"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap gap-1",
									children: [item.is_weekly_special && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "primary",
										children: "Special"
									}), !item.is_available && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Hidden" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => openEdit(item),
							children: "Edit"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: async () => {
								await setMenuAvailability({ data: {
									id: item.id,
									is_available: !item.is_available
								} });
								q.refetch();
							},
							children: item.is_available ? "Hide" : "Show"
						})
					]
				}) }, item.id))
			}) }), editing !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "h-fit space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl",
						children: editing === "new" ? "New dish" : "Edit dish"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
						label: "Photo",
						value: form.image_url,
						onChange: (url) => setForm((f) => ({
							...f,
							image_url: url
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "dn",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "dn",
							value: form.name,
							onChange: (e) => setForm((f) => ({
								...f,
								name: e.target.value
							}))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "dd",
							children: "Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "dd",
							value: form.description,
							onChange: (e) => setForm((f) => ({
								...f,
								description: e.target.value
							}))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: form.state_origin,
									onChange: (e) => setForm((f) => ({
										...f,
										state_origin: e.target.value
									})),
									className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
									children: INDIAN_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Meal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: form.meal_slot,
									onChange: (e) => setForm((f) => ({
										...f,
										meal_slot: e.target.value
									})),
									className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "breakfast",
											children: "Breakfast"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "lunch",
											children: "Lunch"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "dinner",
											children: "Dinner"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "any",
											children: "Any"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Dish category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: form.category,
									onChange: (e) => setForm((f) => ({
										...f,
										category: e.target.value
									})),
									className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
									children: MENU_ITEM_CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: category.value,
										children: category.label
									}, category.value))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "fl",
							children: "Flavour"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "fl",
							value: form.flavor,
							onChange: (e) => setForm((f) => ({
								...f,
								flavor: e.target.value
							}))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pr",
									children: "Price (₹)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pr",
									type: "number",
									value: form.price_rupees,
									onChange: (e) => setForm((f) => ({
										...f,
										price_rupees: Number(e.target.value)
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cal",
									children: "Calories"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cal",
									type: "number",
									value: form.calories,
									onChange: (e) => setForm((f) => ({
										...f,
										calories: Number(e.target.value)
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Protein g" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: form.protein_g,
									onChange: (e) => setForm((f) => ({
										...f,
										protein_g: Number(e.target.value)
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Carbs g" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: form.carbs_g,
									onChange: (e) => setForm((f) => ({
										...f,
										carbs_g: Number(e.target.value)
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Fat g" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									value: form.fat_g,
									onChange: (e) => setForm((f) => ({
										...f,
										fat_g: Number(e.target.value)
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Spice 1–5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 1,
									max: 5,
									value: form.spice_level,
									onChange: (e) => setForm((f) => ({
										...f,
										spice_level: Number(e.target.value)
									}))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.is_veg,
							onChange: (e) => setForm((f) => ({
								...f,
								is_veg: e.target.checked
							}))
						}), "Vegetarian"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.is_weekly_special,
							onChange: (e) => setForm((f) => ({
								...f,
								is_weekly_special: e.target.checked
							}))
						}), "Weekly state special"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.is_alacarte,
							onChange: (e) => setForm((f) => ({
								...f,
								is_alacarte: e.target.checked
							}))
						}), "A la carte"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Available date (daily board)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: form.available_date ?? "",
							onChange: (e) => setForm((f) => ({
								...f,
								available_date: e.target.value || null
							}))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							onClick: async () => {
								setBusy(true);
								try {
									await saveMenuItem({ data: {
										id: editing === "new" ? void 0 : editing,
										...form,
										available_date: form.is_weekly_special ? null : form.available_date
									} });
									toast("Dish saved");
									setEditing(null);
									q.refetch();
								} catch (err) {
									toast.error(err instanceof Error ? err.message : "Could not save");
								} finally {
									setBusy(false);
								}
							},
							children: busy ? "Saving…" : "Save"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setEditing(null),
							children: "Cancel"
						})]
					})
				]
			})]
		})]
	});
}
//#endregion
export { KitchenMenuPage as component };
