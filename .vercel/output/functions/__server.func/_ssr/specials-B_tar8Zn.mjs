import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Route$8 } from "./router-1WQcbcSZ.mjs";
import { t as A_LA_CARTE_STATES } from "./catalog-SOfiC0u6.mjs";
import { t as DishCard } from "./dish-card-CSzUQNZh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specials-B_tar8Zn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SpecialsPage() {
	const { catalog } = Route$8.useLoaderData();
	const [state, setState] = (0, import_react.useState)("all");
	const specials = catalog.filter((d) => (d.is_weekly_special || d.is_alacarte) && A_LA_CARTE_STATES.has(d.state_origin));
	const states = (0, import_react.useMemo)(() => {
		const present = new Set(specials.map((d) => d.state_origin));
		return [...A_LA_CARTE_STATES].filter((s) => present.has(s));
	}, [specials]);
	const items = specials.filter((d) => state === "all" || d.state_origin === state);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: "Bihar & Uttar Pradesh"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: "Flavours by state"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Explore our Bihar and Uttar Pradesh favourites, highlighted as weekly specials and available a la carte while they last."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setState("all"),
					className: cn("min-h-11 shrink-0 rounded-full px-4 text-sm font-medium", state === "all" ? "bg-primary text-primary-fg" : "bg-fg/6"),
					children: "All"
				}), states.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setState(s),
					className: cn("min-h-11 shrink-0 rounded-full px-4 text-sm font-medium", state === s ? "bg-primary text-primary-fg" : "bg-fg/6"),
					children: s
				}, s))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
export { SpecialsPage as component };
