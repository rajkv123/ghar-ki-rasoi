import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { a as UPI_APPS, i as SITE_NAME, m as orderCode, p as normalizeWhatsappPhone, s as formatInr, v as upiUri } from "./upi-B_Cos_Rj.mjs";
import { P as updateOrderStatus, a as confirmSubscriptionPayment, b as listPendingSubscriptionPayments, i as confirmOrderPayment, l as getKitchen, u as getKitchenRole, v as listKitchenOrders } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { g as Button } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { n as KITCHEN_NEXT_LABEL, r as ORDER_STATUS_LABEL, t as KITCHEN_NEXT } from "./status-B_7S9M6R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kitchen.orders-p2ZNDXaK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function KitchenOrdersPage() {
	const [confirmingSubscription, setConfirmingSubscription] = (0, import_react.useState)(null);
	const [confirmingOrder, setConfirmingOrder] = (0, import_react.useState)(null);
	const [deliveryDetails, setDeliveryDetails] = (0, import_react.useState)({});
	const [whatsappNotice, setWhatsappNotice] = (0, import_react.useState)(null);
	const q = useQuery({
		queryKey: ["kitchen-orders"],
		queryFn: () => listKitchenOrders({ data: {} }),
		refetchInterval: 12e3
	});
	const subscriptionPayments = useQuery({
		queryKey: ["pending-subscription-payments"],
		queryFn: () => listPendingSubscriptionPayments(),
		refetchInterval: 12e3
	});
	const kitchen = useQuery({
		queryKey: ["kitchen"],
		queryFn: () => getKitchen()
	});
	const kitchenRole = useQuery({
		queryKey: ["kitchen-role"],
		queryFn: () => getKitchenRole()
	});
	const isKitchenOwner = kitchenRole.data?.role === "owner";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		kitchenRole.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-4 text-sm text-primary",
			role: "alert",
			children: "Could not verify kitchen role. WhatsApp messaging remains unavailable until your role is confirmed."
		}),
		isKitchenOwner && whatsappNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-5 space-y-3 p-4",
			role: "status",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Payment verified for ",
					whatsappNotice.customer,
					". Send the confirmation from your WhatsApp account."
				]
			}), whatsappNotice.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: whatsappNotice.url,
					target: "_blank",
					rel: "noreferrer",
					children: whatsappNotice.action
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No valid customer phone number is saved. Ask them to add one in their account."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Subscription payments to verify"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Confirm only after checking that the UPI payment reached your account."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-3 space-y-3",
					children: [(subscriptionPayments.data ?? []).map((payment) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "space-y-3 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap justify-between gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										payment.display_name || "Subscriber",
										" · ",
										payment.plan_name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: [
										formatInr(payment.price_paise),
										" · UPI ref ",
										payment.payment_ref
									]
								}),
								payment.upi_provider && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-subtle",
									children: [
										"UPI app:",
										" ",
										UPI_APPS.find((app) => app.id === payment.upi_provider)?.label ?? payment.upi_provider
									]
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							disabled: confirmingSubscription === payment.id,
							onClick: async () => {
								setConfirmingSubscription(payment.id);
								try {
									await confirmSubscriptionPayment({ data: payment.id });
									const digits = (payment.phone ?? "").replace(/\D/g, "");
									const phone = digits.length === 10 ? `91${digits}` : digits.length >= 11 && digits.length <= 15 ? digits : null;
									const customer = payment.display_name || "subscriber";
									const message = `Thanks for subscribing to Gharaunda Rasoi's ${payment.plan_name}! We have received and verified your payment of ${formatInr(payment.price_paise)}. Your subscription is active. We look forward to serving you!`;
									if (isKitchenOwner) setWhatsappNotice({
										customer,
										url: phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : null,
										action: "Send “Thanks for subscribing” on WhatsApp"
									});
									toast("Subscription payment verified");
									subscriptionPayments.refetch();
								} catch (err) {
									toast.error(err instanceof Error ? err.message : "Could not confirm subscription payment");
								} finally {
									setConfirmingSubscription(null);
								}
							},
							children: confirmingSubscription === payment.id ? "Verifying…" : "Confirm payment received"
						})]
					}) }, payment.id)), subscriptionPayments.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No subscription payments awaiting verification."
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl",
			children: "Orders"
		}),
		kitchenRole.data?.role === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "WhatsApp Business messaging is available to the kitchen owner only."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 space-y-3",
			children: (q.data ?? []).map((order) => {
				const next = KITCHEN_NEXT[order.status];
				const delivery = deliveryDetails[order.id] ?? {
					name: "",
					phone: "",
					arrival: ""
				};
				const orderConfirmationUrl = whatsappUrl(order.delivery_phone, `Hi ${order.delivery_name},\n\nYour order #${orderCode(order.id)} has been received.\n\nAmount: ${formatInr(order.total_paise)}\n\nThank you for ordering from ${SITE_NAME}.`);
				const paymentLink = kitchen.data ? upiUri(UPI_APPS.find((app) => app.id === "generic") ?? UPI_APPS[0], {
					vpa: kitchen.data.upi_vpa,
					name: kitchen.data.upi_name,
					paise: order.total_paise,
					note: `${SITE_NAME} ${orderCode(order.id)}`,
					tr: orderCode(order.id)
				}) : null;
				const paymentUrl = paymentLink ? whatsappUrl(order.delivery_phone, `Hi ${order.delivery_name},\n\nPlease complete payment for Order #${orderCode(order.id)}.\n\nPay Here:\n${paymentLink}`) : null;
				const arrivalDate = delivery.arrival ? new Date(delivery.arrival) : null;
				const arrivalLabel = arrivalDate && !Number.isNaN(arrivalDate.getTime()) ? new Intl.DateTimeFormat("en-IN", {
					dateStyle: "medium",
					timeStyle: "short"
				}).format(arrivalDate) : "";
				const outForDeliveryUrl = delivery.name.trim() && normalizeWhatsappPhone(delivery.phone) && arrivalLabel ? whatsappUrl(order.delivery_phone, `Hi ${order.delivery_name},\n\nYour order #${orderCode(order.id)} is out for delivery.\n\nDelivery Executive: ${delivery.name.trim()}\nPhone: ${delivery.phone.trim()}\n\nExpected Arrival: ${arrivalLabel}`) : null;
				const deliveredUrl = whatsappUrl(order.delivery_phone, `Your order #${orderCode(order.id)} has been delivered.\n\nEnjoy your meal!`);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "space-y-3 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										orderCode(order.id),
										" · ",
										ORDER_STATUS_LABEL[order.status]
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: [
										order.delivery_name,
										" · ",
										order.delivery_phone
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: [
										order.delivery_address,
										", ",
										order.delivery_area
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "tabular-nums",
								children: formatInr(order.total_paise)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "text-sm text-muted",
							children: order.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								i.qty,
								" × ",
								i.name
							] }, i.id))
						}),
						order.payment_ref && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs tabular-nums text-subtle",
							children: ["UPI ref ", order.payment_ref]
						}),
						order.upi_provider && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-subtle",
							children: ["UPI app: ", UPI_APPS.find((app) => app.id === order.upi_provider)?.label ?? order.upi_provider]
						}),
						isKitchenOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 border-t border-border pt-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: "WhatsApp Business messages"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [orderConfirmationUrl && order.status !== "cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "outline",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: orderConfirmationUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "Send order confirmation"
										})
									}), order.status === "pending_payment" && (paymentUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "sm",
										variant: "outline",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: paymentUrl,
											target: "_blank",
											rel: "noreferrer",
											children: "Send payment link"
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "self-center text-xs text-muted",
										children: kitchen.isLoading ? "Loading payment details…" : "Add a valid customer phone number to send the payment link."
									}))]
								}),
								order.status === "out_for_delivery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 rounded-md bg-fg/4 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: "Add the delivery executive and arrival details for the customer message."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-3 sm:grid-cols-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `driver-name-${order.id}`,
														children: "Delivery executive"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `driver-name-${order.id}`,
														value: delivery.name,
														onChange: (event) => setDeliveryDetails((current) => ({
															...current,
															[order.id]: {
																...delivery,
																name: event.target.value
															}
														}))
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `driver-phone-${order.id}`,
														children: "Executive phone"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `driver-phone-${order.id}`,
														type: "tel",
														value: delivery.phone,
														onChange: (event) => setDeliveryDetails((current) => ({
															...current,
															[order.id]: {
																...delivery,
																phone: event.target.value
															}
														}))
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `arrival-${order.id}`,
														children: "Expected arrival"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `arrival-${order.id}`,
														type: "datetime-local",
														value: delivery.arrival,
														onChange: (event) => setDeliveryDetails((current) => ({
															...current,
															[order.id]: {
																...delivery,
																arrival: event.target.value
															}
														}))
													})]
												})
											]
										}),
										outForDeliveryUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											size: "sm",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: outForDeliveryUrl,
												target: "_blank",
												rel: "noreferrer",
												children: "Send out-for-delivery update"
											})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted",
											children: "Enter a valid executive name, phone, and arrival time to prepare the message."
										})
									]
								}),
								order.status === "delivered" && deliveredUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: deliveredUrl,
										target: "_blank",
										rel: "noreferrer",
										children: "Send delivered message"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted",
									children: "WhatsApp opens a prefilled message; review and tap Send in the Business app."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								order.status === "pending_payment" && order.payment_ref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									disabled: confirmingOrder === order.id,
									onClick: async () => {
										setConfirmingOrder(order.id);
										try {
											await confirmOrderPayment({ data: order.id });
											const digits = order.delivery_phone.replace(/\D/g, "");
											const phone = digits.length === 10 ? `91${digits}` : digits.length >= 11 && digits.length <= 15 ? digits : null;
											const message = `Thanks for your order with Gharaunda Rasoi! We have received and verified your payment of ${formatInr(order.total_paise)} for ${orderCode(order.id)}. We are preparing your meal.`;
											if (isKitchenOwner) setWhatsappNotice({
												customer: order.delivery_name,
												url: phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : null,
												action: "Send order confirmation on WhatsApp"
											});
											toast("Order payment verified");
											q.refetch();
										} catch (err) {
											toast.error(err instanceof Error ? err.message : "Could not verify order payment");
										} finally {
											setConfirmingOrder(null);
										}
									},
									children: confirmingOrder === order.id ? "Verifying…" : "Confirm payment received"
								}),
								next && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									onClick: async () => {
										await updateOrderStatus({ data: {
											id: order.id,
											status: next
										} });
										toast(KITCHEN_NEXT_LABEL[order.status] ?? "Updated");
										q.refetch();
									},
									children: KITCHEN_NEXT_LABEL[order.status]
								}),
								order.status !== "cancelled" && order.status !== "delivered" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: async () => {
										await updateOrderStatus({ data: {
											id: order.id,
											status: "cancelled"
										} });
										q.refetch();
									},
									children: "Cancel"
								})
							]
						})
					]
				}) }, order.id);
			})
		})
	] });
}
function whatsappUrl(phone, message) {
	const normalizedPhone = normalizeWhatsappPhone(phone);
	return normalizedPhone ? `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}` : null;
}
//#endregion
export { KitchenOrdersPage as component };
