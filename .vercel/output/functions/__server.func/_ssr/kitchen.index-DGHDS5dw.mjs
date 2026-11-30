import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { d as getKitchenStats, v as listKitchenOrders } from "./utils-C_uf36nf.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kitchen.index-DGHDS5dw.js
var import_jsx_runtime = require_jsx_runtime();
function KitchenHome() {
	const stats = useQuery({
		queryKey: ["kitchen-stats"],
		queryFn: () => getKitchenStats()
	});
	const orders = useQuery({
		queryKey: ["kitchen-orders"],
		queryFn: () => listKitchenOrders({ data: {} })
	});
	const s = stats.data;
	const live = (orders.data ?? []).filter((o) => [
		"paid",
		"preparing",
		"out_for_delivery"
	].includes(o.status));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						k: "Orders today",
						v: s?.ordersToday ?? "—"
					},
					{
						k: "In the kitchen",
						v: s?.pendingKitchen ?? "—"
					},
					{
						k: "Active subscribers",
						v: s?.activeSubscribers ?? "—"
					},
					{
						k: "Collected today",
						v: s ? formatInr(s.revenueTodayPaise) : "—"
					}
				].map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs uppercase tracking-[0.14em] text-muted",
						children: tile.k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl tabular-nums",
						children: tile.v
					})]
				}, tile.k))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Live menu items: ",
					s?.liveMenu ?? "—",
					". This desk is sized for 1,000–2,000 households — keep the daily board tight, ride radius honest."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Live tickets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/kitchen/orders",
					className: "text-sm underline-offset-4 hover:underline",
					children: "All orders"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-3 space-y-2",
				children: [live.slice(0, 8).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex items-center justify-between p-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"#",
						o.id,
						" · ",
						o.delivery_area,
						" · ",
						o.status.replaceAll("_", " ")
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: formatInr(o.total_paise)
					})]
				}) }, o.id)), live.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "No live tickets. The hearth is quiet."
				})]
			})] })
		]
	});
}
//#endregion
export { KitchenHome as component };
