import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { m as orderCode, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { l as getKitchen, y as listMyOrders } from "./utils-C_uf36nf.mjs";
import { h as RedirectToSignIn, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { t as Skeleton } from "./skeleton-DT7rRXo0.mjs";
import { r as ORDER_STATUS_LABEL } from "./status-B_7S9M6R.mjs";
import { t as UpiPay } from "./upi-pay-_kLHJfCm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-HL4G0Pb6.js
var import_jsx_runtime = require_jsx_runtime();
function OrdersPage() {
	const { user, isPending } = useCurrentUserState();
	const q = useQuery({
		queryKey: ["my-orders"],
		queryFn: () => listMyOrders(),
		enabled: !!user,
		refetchInterval: 1e4
	});
	const pendingOrders = (q.data ?? []).some((order) => order.status === "pending_payment");
	const kitchenQ = useQuery({
		queryKey: ["kitchen"],
		queryFn: () => getKitchen(),
		enabled: !!user && pendingOrders
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-40" })
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Your orders"
			}),
			q.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-primary",
				role: "alert",
				children: "Could not load your orders. Please refresh the page to try again."
			}),
			kitchenQ.isError && pendingOrders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-primary",
				role: "alert",
				children: "Could not load UPI payment details. Please refresh the page to try again."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-3",
				children: (q.data ?? []).map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "space-y-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-xl",
								children: ["Order ", orderCode(order.id)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 inline-flex rounded-full bg-fg/6 px-2.5 py-1 text-xs font-medium",
								children: ORDER_STATUS_LABEL[order.status]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-semibold tabular-nums",
								children: formatInr(order.total_paise)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid gap-3 border-t border-border pt-4 text-sm sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Order date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-0.5 font-medium",
									children: new Intl.DateTimeFormat("en-IN", {
										dateStyle: "medium",
										timeStyle: "short"
									}).format(new Date(order.created_at))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Customer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-0.5 font-medium",
									children: order.delivery_name
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Customer mobile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-0.5 font-medium",
									children: order.delivery_phone
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Customer address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "mt-0.5 font-medium",
										children: [
											order.delivery_address,
											", ",
											order.delivery_area
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-medium",
								children: "Items"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2 text-sm",
								children: order.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										item.qty,
										" × ",
										item.name
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums",
										children: formatInr(item.unit_price_paise * item.qty)
									})]
								}, item.id))
							})]
						}),
						order.payment_ref && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "border-t border-border pt-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: "UPI ref "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium tabular-nums",
								children: order.payment_ref
							})]
						}),
						order.status === "pending_payment" && kitchenQ.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPay, {
							order,
							kitchen: kitchenQ.data,
							onPaid: () => {
								q.refetch();
							}
						})
					]
				}) }, order.id))
			}),
			q.data?.length === 0 && !q.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-muted",
				children: [
					"No orders yet.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/menu",
						className: "font-medium underline-offset-4 hover:underline",
						children: "Start from the board"
					}),
					"."
				]
			})
		]
	});
}
//#endregion
export { OrdersPage as component };
