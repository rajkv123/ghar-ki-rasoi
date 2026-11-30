import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { o as Route$10 } from "./router-1WQcbcSZ.mjs";
import { n as DAILY_BOARD_STATES } from "./catalog-SOfiC0u6.mjs";
import { t as DishCard } from "./dish-card-CSzUQNZh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menu-DcLzomCr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILTERS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "lunch",
		label: "Lunch"
	},
	{
		id: "dinner",
		label: "Dinner"
	},
	{
		id: "daily",
		label: "Today"
	}
];
function MenuPage() {
	const { catalog } = Route$10.useLoaderData();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [diet, setDiet] = (0, import_react.useState)("veg");
	const items = (0, import_react.useMemo)(() => {
		return catalog.filter((d) => {
			if (!DAILY_BOARD_STATES.has(d.state_origin)) return false;
			if (d.is_veg !== (diet === "veg")) return false;
			if (filter === "lunch") return d.meal_slot === "lunch" || d.meal_slot === "any";
			if (filter === "dinner") return d.meal_slot === "dinner" || d.meal_slot === "any";
			if (filter === "daily") return !d.is_weekly_special;
			return true;
		});
	}, [
		catalog,
		diet,
		filter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: "Gharaunda Rasoi, Begur, Mylsandra Road"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: "Daily board"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Posted each morning from Gharaunda Rasoi, Begur, Mylsandra Road. Calories are calculated per dish — add to your bag to see the plate total."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex gap-2",
				role: "tablist",
				"aria-label": "Meal preference",
				children: ["veg", "non-veg"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					id: `diet-tab-${option}`,
					type: "button",
					role: "tab",
					"aria-selected": diet === option,
					"aria-controls": "daily-board-items",
					onClick: () => setDiet(option),
					className: cn("min-h-11 rounded-full px-5 text-sm font-medium", diet === option ? "bg-primary text-primary-fg" : "bg-fg/6 hover:bg-fg/10"),
					children: option === "veg" ? "Veg" : "Non-veg"
				}, option))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				"aria-label": "Filter daily board",
				children: FILTERS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(f.id),
					className: cn("min-h-11 rounded-full px-4 text-sm font-medium", filter === f.id ? "bg-primary text-primary-fg" : "bg-fg/6"),
					children: f.label
				}, f.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "daily-board-items",
				role: "tabpanel",
				"aria-labelledby": `diet-tab-${diet}`,
				className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DishCard, {
					item,
					onAdded: (d) => toast(`Added ${d.name}`)
				}, item.id))
			})
		]
	});
}
//#endregion
export { MenuPage as component };
