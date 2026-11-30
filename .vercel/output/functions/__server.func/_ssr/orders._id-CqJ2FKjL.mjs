import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { l as formatKm, m as orderCode, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { a as interpolate, o as rideMinutes } from "./geo-BS7g2HMv.mjs";
import { f as getMyOrder } from "./utils-C_uf36nf.mjs";
import { f as MapPin, g as Bike, h as House } from "../_libs/lucide-react.mjs";
import { n as Route$1, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { t as Skeleton } from "./skeleton-DT7rRXo0.mjs";
import { r as ORDER_STATUS_LABEL } from "./status-B_7S9M6R.mjs";
import { t as CalorieMeter } from "./calorie-meter-Bg1JAlGa.mjs";
import { t as UpiPay } from "./upi-pay-_kLHJfCm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders._id-CqJ2FKjL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function progressOf(order) {
	if (order.status === "delivered") return 1;
	if (order.status === "cancelled") return 0;
	if (order.status !== "out_for_delivery" || !order.dispatched_at) {
		if (order.status === "preparing") return .08;
		if (order.status === "paid") return .04;
		return 0;
	}
	const start = new Date(order.dispatched_at).getTime();
	const rideMs = Math.max(8, rideMinutes(order.distance_km)) * 60 * 1e3;
	return Math.min(.96, Math.max(.12, (Date.now() - start) / rideMs));
}
var STEPS = [
	"paid",
	"preparing",
	"out_for_delivery",
	"delivered"
];
function DeliveryTrack({ order, kitchen }) {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (order.status !== "out_for_delivery") return;
		const t = window.setInterval(() => setNow(Date.now()), 4e3);
		return () => window.clearInterval(t);
	}, [order.status]);
	const progress = (0, import_react.useMemo)(() => {
		return progressOf(order);
	}, [order, now]);
	const rider = interpolate({
		lat: kitchen.lat,
		lng: kitchen.lng
	}, {
		lat: order.delivery_lat,
		lng: order.delivery_lng
	}, progress);
	const remaining = order.status === "delivered" ? 0 : order.status === "out_for_delivery" ? Math.max(1, Math.round((1 - progress) * rideMinutes(order.distance_km))) : order.eta_minutes;
	const pathRef = (0, import_react.useRef)(null);
	const [dot, setDot] = (0, import_react.useState)({
		x: 48,
		y: 210
	});
	(0, import_react.useEffect)(() => {
		const path = pathRef.current;
		if (!path) return;
		const len = path.getTotalLength();
		const p = path.getPointAtLength(len * progress);
		setDot({
			x: p.x,
			y: p.y
		});
	}, [progress]);
	const d = .03;
	const minLat = Math.min(kitchen.lat, order.delivery_lat) - d;
	const maxLat = Math.max(kitchen.lat, order.delivery_lat) + d;
	const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${Math.min(kitchen.lng, order.delivery_lng) - d}%2C${minLat}%2C${Math.max(kitchen.lng, order.delivery_lng) + d}%2C${maxLat}&layer=mapnik&marker=${rider.lat}%2C${rider.lng}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "overflow-hidden p-4 sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
						children: "Delivery trail"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: ORDER_STATUS_LABEL[order.status]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm tabular-nums text-muted",
						children: order.status === "delivered" ? "At your door" : `About ${remaining} min · ${formatKm(order.distance_km)}`
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-5 grid grid-cols-4 gap-2",
					children: STEPS.map((step, i) => {
						const on = STEPS.indexOf(order.status === "pending_payment" ? "paid" : order.status) >= i;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: on ? "mx-auto h-1 rounded-full bg-primary" : "mx-auto h-1 rounded-full bg-fg/10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[11px] text-muted",
								children: step === "paid" ? "Paid" : step === "preparing" ? "Kitchen" : step === "out_for_delivery" ? "Riding" : "Door"
							})]
						}, step);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mt-5 overflow-hidden rounded-lg bg-elevated",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 400 240",
						className: "block w-full",
						"aria-hidden": true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								width: "400",
								height: "240",
								fill: "var(--tg-elevated)"
							}),
							[
								40,
								80,
								120,
								160,
								200
							].map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: "0",
								y1: y,
								x2: "400",
								y2: y,
								stroke: "var(--tg-border)",
								strokeWidth: "1"
							}, y)),
							[
								50,
								100,
								150,
								200,
								250,
								300,
								350
							].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: x,
								y1: "0",
								x2: x,
								y2: "240",
								stroke: "var(--tg-border)",
								strokeWidth: "1"
							}, x)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								ref: pathRef,
								d: "M48 188 C 110 60, 250 40, 352 72",
								fill: "none",
								stroke: "var(--tg-primary)",
								strokeWidth: "3",
								strokeDasharray: "6 7",
								strokeLinecap: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "48",
								cy: "188",
								r: "8",
								fill: "var(--tg-accent)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "352",
								cy: "72",
								r: "8",
								fill: "var(--tg-primary)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: dot.x,
								cy: dot.y,
								r: "10",
								fill: "var(--tg-fg)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: dot.x,
								cy: dot.y,
								r: "4",
								fill: "var(--tg-bg)"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-x-0 bottom-0 flex justify-between p-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-bg/90 px-2 py-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "size-3.5" }), "Kitchen"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-bg/90 px-2 py-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "size-3.5" }), "Rider"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-bg/90 px-2 py-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }), order.delivery_area]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						"From ",
						kitchen.address_line,
						", ",
						kitchen.city,
						" to ",
						order.delivery_address,
						"."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Live map from kitchen to your pin",
				src: osm,
				className: "h-64 w-full border-0"
			})
		})]
	});
}
function OrderDetailPage() {
	const { id } = Route$1.useParams();
	const orderId = Number(id);
	const { user, isPending } = useCurrentUserState();
	const q = useQuery({
		queryKey: ["order", orderId],
		queryFn: () => getMyOrder({ data: orderId }),
		enabled: !!user && Number.isFinite(orderId),
		refetchInterval: (query) => {
			const { status, payment_ref } = query.state.data?.order ?? {};
			if (status === "pending_payment" && payment_ref) return 8e3;
			return status === "paid" || status === "preparing" || status === "out_for_delivery" ? 8e3 : false;
		}
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" })
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/login",
		search: { redirectTo: `/orders/${id}` }
	});
	if (q.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That order is not on your table." })
	});
	if (!q.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 w-full" })
	});
	const { order, kitchen } = q.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6",
		children: [order.status === "pending_payment" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiPay, {
			order,
			kitchen,
			onPaid: () => {
				q.refetch();
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-2xl",
						children: ["Order ", orderCode(order.id)]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "Order status"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-fg/6 px-3 py-1.5 text-sm font-medium",
						children: ORDER_STATUS_LABEL[order.status]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-5 space-y-3 border-t border-border pt-4 text-sm",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted",
							children: "Customer address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mt-0.5 font-medium",
							children: [
								order.delivery_address,
								", ",
								order.delivery_area
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between gap-3 border-t border-border pt-3 font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Order amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "tabular-nums",
								children: formatInr(order.total_paise)
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 border-t border-border pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg",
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
					className: "mt-4 border-t border-border pt-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: "UPI ref "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium tabular-nums",
						children: order.payment_ref
					})]
				}),
				order.status !== "pending_payment" && order.status !== "cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 border-t border-border pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeliveryTrack, {
						order,
						kitchen
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-5 border-t border-border pt-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer font-medium",
						children: "Amount breakdown"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Subtotal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tabular-nums",
									children: formatInr(order.subtotal_paise)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Delivery"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "tabular-nums",
									children: formatInr(order.delivery_fee_paise)
								})]
							}),
							order.discount_paise > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: "Discount"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
									className: "tabular-nums",
									children: ["−", formatInr(order.discount_paise)]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 border-t border-border pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalorieMeter, { macros: {
						calories: order.total_calories,
						protein_g: order.total_protein_g,
						carbs_g: order.total_carbs_g,
						fat_g: order.total_fat_g
					} })
				})
			]
		})]
	});
}
//#endregion
export { OrderDetailPage as component };
