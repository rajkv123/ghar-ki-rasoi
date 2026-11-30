import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { _ as todayIsoDate, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { r as findArea, t as DELIVERY_AREAS } from "./geo-BS7g2HMv.mjs";
import { A as scheduleSubscriptionPause, E as saveMySubscriptionDates, S as resumeSubscription, T as saveMyProfile, m as getMySubscription, n as cancelMySubscription, p as getMyProfile, y as listMyOrders } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as buttonVariants, b as THEMES, g as Button, h as RedirectToSignIn, v as useTheme, x as isThemeId, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { t as Skeleton } from "./skeleton-DT7rRXo0.mjs";
import { r as ORDER_STATUS_LABEL } from "./status-B_7S9M6R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-ChcN_W8s.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	const { user, isPending } = useCurrentUserState();
	const { theme, setTheme } = useTheme();
	const profileQ = useQuery({
		queryKey: ["profile"],
		queryFn: () => getMyProfile(),
		enabled: !!user
	});
	const subQ = useQuery({
		queryKey: ["mysub"],
		queryFn: () => getMySubscription(),
		enabled: !!user
	});
	const ordersQ = useQuery({
		queryKey: ["my-orders"],
		queryFn: () => listMyOrders(),
		enabled: !!user,
		refetchInterval: 1e4
	});
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [address, setAddress] = (0, import_react.useState)("");
	const [areaId, setAreaId] = (0, import_react.useState)(DELIVERY_AREAS[0].id);
	const [startDate, setStartDate] = (0, import_react.useState)("");
	const [endDate, setEndDate] = (0, import_react.useState)("");
	const [pauseFrom, setPauseFrom] = (0, import_react.useState)("");
	const [pauseTo, setPauseTo] = (0, import_react.useState)("");
	const [subscriptionAction, setSubscriptionAction] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const p = profileQ.data;
		if (!p) return;
		setName(p.display_name ?? "");
		setPhone(p.phone ?? "");
		setAddress(p.address_line ?? "");
		const match = DELIVERY_AREAS.find((a) => a.name === p.area);
		if (match) setAreaId(match.id);
		if (isThemeId(p.theme)) setTheme(p.theme);
	}, [profileQ.data]);
	(0, import_react.useEffect)(() => {
		const subscription = subQ.data;
		if (!subscription) return;
		setStartDate(subscription.start_date);
		setEndDate(subscription.end_date);
		setPauseFrom(subscription.pause_from ?? "");
		setPauseTo(subscription.pause_to ?? "");
	}, [subQ.data]);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-40" })
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	const area = findArea(areaId) ?? DELIVERY_AREAS[0];
	const sub = subQ.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl",
				children: "Your table"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: user.primaryEmail ?? user.displayName
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "Manage your subscription"
				}), sub?.plan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: sub.plan.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-fg/6 px-3 py-1 text-xs font-medium capitalize",
								children: sub.status.replaceAll("_", " ")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								formatInr(sub.plan.price_paise),
								" · ",
								sub.plan.calories_per_day,
								" kcal / day"
							]
						}),
						sub.status === "pending_payment" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								role: "status",
								children: [sub.payment_ref ? "Payment reference submitted; your plan will activate after the kitchen verifies the payment." : "Payment has not been submitted. Pause and date management will be available after payment is verified. Return to the ", !sub.payment_ref && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/subscribe",
										className: "underline-offset-4 hover:underline",
										children: "subscription page"
									}),
									" ",
									"to choose a plan and continue."
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								disabled: subscriptionAction !== null,
								onClick: () => void cancelSubscription(sub.id),
								children: subscriptionAction === "cancel" ? "Cancelling…" : "Cancel subscription"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "space-y-3",
								onSubmit: async (event) => {
									event.preventDefault();
									setSubscriptionAction("dates");
									try {
										await saveMySubscriptionDates({ data: {
											start_date: startDate,
											end_date: endDate
										} });
										toast("Subscription dates saved");
										await subQ.refetch();
									} catch (err) {
										toast.error(err instanceof Error ? err.message : "Could not update subscription dates");
									} finally {
										setSubscriptionAction(null);
									}
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-semibold",
										children: "Subscription dates"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "subscription-start",
												children: "Start date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "subscription-start",
												type: "date",
												max: todayIsoDate(),
												value: startDate,
												onChange: (event) => setStartDate(event.target.value),
												required: true
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "subscription-end",
												children: "End date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "subscription-end",
												type: "date",
												min: todayIsoDate(),
												value: endDate,
												onChange: (event) => setEndDate(event.target.value),
												required: true
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										variant: "outline",
										disabled: subscriptionAction !== null,
										children: subscriptionAction === "dates" ? "Saving dates…" : "Save dates"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-border pt-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-semibold",
										children: "Pause subscription"
									}),
									sub.pause_from && sub.pause_to ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-muted",
										role: "status",
										children: [
											sub.status === "paused" ? "Your subscription is paused" : "Pause scheduled",
											" ",
											"· ",
											formatSubscriptionDate(sub.pause_from),
											" –",
											" ",
											formatSubscriptionDate(sub.pause_to)
										]
									}) : sub.status === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										role: "status",
										children: "Your subscription is paused."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: "Choose the dates to pause deliveries. Starting today pauses the plan immediately; your end date extends by the paused days."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "mt-3 space-y-3",
										onSubmit: async (event) => {
											event.preventDefault();
											setSubscriptionAction("pause");
											try {
												await scheduleSubscriptionPause({ data: {
													pause_from: pauseFrom,
													pause_to: pauseTo
												} });
												toast("Pause dates saved");
												await subQ.refetch();
											} catch (err) {
												toast.error(err instanceof Error ? err.message : "Could not schedule subscription pause");
											} finally {
												setSubscriptionAction(null);
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "pause-from",
													children: "Pause from"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "pause-from",
													type: "date",
													min: todayIsoDate(),
													max: endDate,
													value: pauseFrom,
													onChange: (event) => setPauseFrom(event.target.value),
													disabled: subscriptionAction !== null || sub.status === "paused",
													required: true
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
													htmlFor: "pause-to",
													children: "Pause through"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "pause-to",
													type: "date",
													min: pauseFrom || todayIsoDate(),
													max: endDate,
													value: pauseTo,
													onChange: (event) => setPauseTo(event.target.value),
													disabled: subscriptionAction !== null || sub.status === "paused",
													required: true
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												disabled: subscriptionAction !== null || sub.status === "paused",
												children: subscriptionAction === "pause" ? "Saving pause…" : pauseFrom === todayIsoDate() ? "Pause subscription" : "Schedule subscription pause"
											}), (sub.status === "paused" || sub.pause_from) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												disabled: subscriptionAction !== null,
												onClick: async () => {
													setSubscriptionAction("resume");
													try {
														await resumeSubscription();
														toast("Subscription resumed");
														setPauseFrom("");
														setPauseTo("");
														await subQ.refetch();
													} catch (err) {
														toast.error(err instanceof Error ? err.message : "Could not resume subscription");
													} finally {
														setSubscriptionAction(null);
													}
												},
												children: subscriptionAction === "resume" ? "Resuming…" : "Resume subscription"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										className: "mt-4",
										disabled: subscriptionAction !== null,
										onClick: () => void cancelSubscription(sub.id),
										children: subscriptionAction === "cancel" ? "Cancelling…" : "Cancel subscription"
									})
								]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [
						"No active plan.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/subscribe",
							className: "font-medium underline-offset-4 hover:underline",
							children: "Browse Grove memberships"
						}),
						"."
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "Theme"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3",
					children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTheme(t.id),
						className: `rounded-md px-3 py-3 text-left text-sm ${theme === t.id ? "bg-primary text-primary-fg" : "bg-fg/6"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: t.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs opacity-80",
							children: t.note
						})]
					}, t.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
				className: "space-y-4",
				onSubmit: async (e) => {
					e.preventDefault();
					try {
						await saveMyProfile({ data: {
							display_name: name,
							phone,
							address_line: address,
							area: area.name,
							city: area.city,
							pincode: area.pincode,
							lat: area.lat,
							lng: area.lng,
							theme
						} });
						toast("Address saved");
					} catch (err) {
						toast.error(err instanceof Error ? err.message : "Could not save");
					}
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "space-y-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl",
							children: "Delivery details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "an",
								children: "Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "an",
								value: name,
								onChange: (e) => setName(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ap",
								children: "Phone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "ap",
								value: phone,
								onChange: (e) => setPhone(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "aa",
								children: "House / street"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "aa",
								value: address,
								onChange: (e) => setAddress(e.target.value)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "ar",
								children: "Neighbourhood"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "ar",
								value: areaId,
								onChange: (e) => setAreaId(e.target.value),
								className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
								children: DELIVERY_AREAS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: a.id,
									children: a.name
								}, a.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: "Save"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "Recent orders"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/orders",
					className: "text-sm underline-offset-4 hover:underline",
					children: "All"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2 text-sm",
				children: (ordersQ.data ?? []).slice(0, 5).map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Order ",
						o.id,
						" · ",
						formatInr(o.total_paise),
						" · ",
						ORDER_STATUS_LABEL[o.status]
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `/orders/${o.id}`,
						className: buttonVariants({ size: "sm" }),
						children: "View order"
					})]
				}, o.id))
			})] })
		]
	});
	async function cancelSubscription(subscriptionId) {
		if (!window.confirm("Cancel this subscription? This will stop future deliveries.")) return;
		setSubscriptionAction("cancel");
		try {
			await cancelMySubscription({ data: subscriptionId });
			toast("Subscription cancelled");
			await subQ.refetch();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not cancel subscription");
		} finally {
			setSubscriptionAction(null);
		}
	}
}
function formatSubscriptionDate(value) {
	return new Intl.DateTimeFormat("en-IN", {
		dateStyle: "medium",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(`${value.slice(0, 10)}T00:00:00.000Z`));
}
//#endregion
export { AccountPage as component };
