import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { l as formatKm, m as orderCode, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { i as haversineKm, n as deliveryFeePaise, o as rideMinutes, r as findArea, t as DELIVERY_AREAS } from "./geo-BS7g2HMv.mjs";
import { p as getMyProfile, x as placeOrder } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as buttonVariants, f as cartMacros, g as Button, h as RedirectToSignIn, m as useCart, p as cartSubtotal, u as Route$15, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { t as Skeleton } from "./skeleton-DT7rRXo0.mjs";
import { t as CalorieMeter } from "./calorie-meter-Bg1JAlGa.mjs";
import { t as UpiPay } from "./upi-pay-_kLHJfCm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-AfN42IsM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CheckoutPage() {
	const { kitchen } = Route$15.useLoaderData();
	const { user, isPending } = useCurrentUserState();
	const lines = useCart((s) => s.lines);
	const clear = useCart((s) => s.clear);
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [areaId, setAreaId] = (0, import_react.useState)(DELIVERY_AREAS[0].id);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [placedOrder, setPlacedOrder] = (0, import_react.useState)(null);
	const area = findArea(areaId) ?? DELIVERY_AREAS[0];
	(0, import_react.useEffect)(() => {
		if (!user) return;
		getMyProfile().then((p) => {
			if (!p) return;
			if (p.display_name) setName(p.display_name);
			if (p.phone) setPhone(p.phone);
			if (p.address_line) setAddress(p.address_line);
			if (p.area) {
				const match = DELIVERY_AREAS.find((a) => a.name === p.area);
				if (match) setAreaId(match.id);
			}
		}).catch(() => void 0);
	}, [user]);
	const distance = haversineKm({
		lat: kitchen.lat,
		lng: kitchen.lng
	}, {
		lat: area.lat,
		lng: area.lng
	});
	const fee = deliveryFeePaise(distance);
	const eta = kitchen.avg_prep_minutes + rideMinutes(distance);
	const macros = cartMacros(lines);
	const subtotal = cartSubtotal(lines);
	const total = subtotal + fee;
	const inRange = distance <= kitchen.delivery_radius_km + .4;
	const osm = (0, import_react.useMemo)(() => {
		const d = .025;
		return `https://www.openstreetmap.org/export/embed.html?bbox=${area.lng - d}%2C${area.lat - d}%2C${area.lng + d}%2C${area.lat + d}&layer=mapnik&marker=${area.lat}%2C${area.lng}`;
	}, [area]);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-48" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-6 h-64 w-full" })]
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	if (placedOrder) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
					children: orderCode(placedOrder.id)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-4xl",
					children: "Order placed — pay now"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Your order is awaiting UPI payment. Scan the QR below and submit the payment reference. The kitchen will start preparing it after verifying the payment."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPay, {
				order: placedOrder,
				kitchen,
				onPaid: () => {
					navigate({
						to: "/orders/$id",
						params: { id: String(placedOrder.id) }
					});
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/orders/$id",
				params: { id: String(placedOrder.id) },
				className: buttonVariants({ variant: "outline" }),
				children: "View order details"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Checkout"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "Meals leave Gharaunda Rasoi · 560068. Pin a neighbourhood we ride to."
			}),
			lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6",
				children: [
					"Nothing to check out.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/menu",
						className: "font-medium underline-offset-4 hover:underline",
						children: "Add dishes"
					}),
					"."
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-4",
				onSubmit: async (e) => {
					e.preventDefault();
					if (!inRange) return;
					setBusy(true);
					try {
						const order = await placeOrder({ data: {
							lines: lines.map((l) => ({
								menuItemId: l.item.id,
								qty: l.qty
							})),
							delivery_name: name,
							delivery_phone: phone,
							delivery_address: address,
							delivery_area: area.name,
							delivery_lat: area.lat,
							delivery_lng: area.lng,
							payment_method: "upi"
						} });
						clear();
						setPlacedOrder(order);
						toast("Order placed. Scan the QR below to pay.");
					} catch (err) {
						toast.error(err instanceof Error ? err.message : "Could not place order");
					} finally {
						setBusy(false);
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "name",
								children: "Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "name",
								value: name,
								onChange: (e) => setName(e.target.value),
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "phone",
								children: "Phone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "phone",
								value: phone,
								onChange: (e) => setPhone(e.target.value),
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "address",
							children: "House / street"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "address",
							value: address,
							onChange: (e) => setAddress(e.target.value),
							required: true
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "area",
							children: "Neighbourhood"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "area",
							value: areaId,
							onChange: (e) => setAreaId(e.target.value),
							className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
							children: DELIVERY_AREAS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: a.id,
								children: [
									a.name,
									" · ",
									a.pincode
								]
							}, a.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							title: "Delivery pin",
							src: osm,
							className: "h-56 w-full border-0"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy || !inRange,
						className: "w-full sm:w-auto",
						children: busy ? "Placing…" : "Place order & pay now"
					})
				]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "sticky top-24 space-y-4 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "Ride & calories"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalorieMeter, { macros }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Distance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: formatKm(distance)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "ETA"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "tabular-nums",
								children: [eta, " min"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Subtotal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: formatInr(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Delivery"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: fee === 0 ? "Free" : formatInr(fee)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "To pay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: formatInr(total)
							})]
						})
					]
				}),
				!inRange && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-primary",
					children: [
						"This pin is outside our ",
						kitchen.delivery_radius_km,
						" km ride from the home kitchen."
					]
				})
			]
		}) })]
	});
}
//#endregion
export { CheckoutPage as component };
