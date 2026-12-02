import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { c as formatKcal, h as spiceLabel, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { c as Plus } from "../_libs/lucide-react.mjs";
import { g as Button, m as useCart } from "./router-1WQcbcSZ.mjs";
import { t as Badge } from "./badge-BXlGDwhF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dish-card-CSzUQNZh.js
var import_jsx_runtime = require_jsx_runtime();
function DishCard({ item, onAdded }) {
	const add = useCart((s) => s.add);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-[var(--tg-shadow)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[4/3] overflow-hidden bg-elevated",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: item.image_url,
				alt: item.name,
				className: "size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute left-3 top-3 flex flex-wrap gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: item.is_veg ? "veg" : "hot",
					children: item.is_veg ? "Veg" : "Non-veg"
				}), item.is_weekly_special && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: "primary",
					children: "Weekly special"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-[0.14em] text-muted",
							children: item.state_origin
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-medium",
							children: item.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "line-clamp-2 text-sm text-muted",
							children: item.description
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-subtle",
					children: [
						item.flavor,
						" · ",
						spiceLabel(item.spice_level),
						" · ",
						formatKcal(item.calories)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex items-center justify-between gap-3 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base font-medium tabular-nums",
						children: formatInr(item.price_paise)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => {
							add(item, 1);
							onAdded?.(item);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add"]
					})]
				})
			]
		})]
	});
}
function SpecialStrip({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:-mx-0 md:px-0",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/specials",
			className: "w-[78vw] shrink-0 overflow-hidden rounded-xl bg-surface shadow-[var(--tg-shadow)] sm:w-80",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[4/3]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: item.image_url,
					alt: "",
					className: "size-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,color-mix(in_oklab,var(--tg-fg)_72%,transparent))] p-4 text-primary-fg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-[0.16em] opacity-80",
						children: item.state_origin
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: item.name
					})]
				})]
			})
		}, item.id))
	});
}
//#endregion
export { SpecialStrip as n, DishCard as t };
