import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as UPI_APPS, i as SITE_NAME, s as formatInr, u as genericUpiUri, v as upiUri } from "./upi-B_Cos_Rj.mjs";
import { M as submitSubscriptionPayment, O as saveSubscriptionUpiProvider, o as createPendingSubscription } from "./utils-C_uf36nf.mjs";
import { i as Smartphone } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { g as Button, h as RedirectToSignIn, i as Route$7, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { n as UpiQrCode, t as UpiProviderOptions } from "./upi-qr-code-BghPXsjz.mjs";
import { a as availableWeeklyMenuDiets, i as WEEKLY_MENU_MEALS, n as WEEKLY_MENU_CATEGORIES, o as defaultWeeklyMenuDiet, r as WEEKLY_MENU_DAYS } from "./weekly-menu-CUws0fZr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/subscribe-BcbmxUem.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WeeklyMenuPreview({ entries, availability }) {
	const [period, setPeriod] = (0, import_react.useState)("weekly");
	const availableDiets = availableWeeklyMenuDiets(availability);
	const [diet, setDiet] = (0, import_react.useState)(() => defaultWeeklyMenuDiet(availability));
	const activeDiet = availableDiets.includes(diet) ? diet : defaultWeeklyMenuDiet(availability);
	const menu = new Map(entries.map((entry) => [`${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`, entry.dish_name]));
	const hasDishes = entries.some((entry) => entry.is_veg === (activeDiet === "veg") && entry.dish_name.trim());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		"aria-labelledby": "weekly-menu-heading",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
					children: "Before you subscribe"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "weekly-menu-heading",
					className: "mt-1 font-display text-3xl",
					children: "What’s cooking this week"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2 sm:justify-items-end",
					children: [availableDiets.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2",
						role: "tablist",
						"aria-label": "Menu type",
						children: availableDiets.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": activeDiet === option,
							onClick: () => setDiet(option),
							className: `min-h-10 rounded-full px-4 text-sm font-medium ${activeDiet === option ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted hover:bg-fg/10"}`,
							children: option === "veg" ? "Veg menu" : "Non-veg menu"
						}, option))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex rounded-full bg-fg/6 p-1",
						role: "group",
						"aria-label": "Menu period",
						children: ["weekly", "monthly"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": period === option,
							onClick: () => setPeriod(option),
							className: `min-h-10 rounded-full px-4 text-sm font-medium capitalize ${period === option ? "bg-surface text-fg shadow-card" : "text-muted"}`,
							children: option
						}, option))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-3xl text-sm text-muted",
				children: period === "weekly" ? `See the full ${activeDiet === "veg" ? "vegetarian" : "non-vegetarian"} lunch and dinner rotation for every day.` : `Your kitchen’s ${activeDiet === "veg" ? "vegetarian" : "non-vegetarian"} weekly menu repeats through the month, so you can preview the meals in your monthly plan.`
			}),
			!hasDishes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "mt-4 p-5 text-sm text-muted",
				children: availableDiets.length === 0 ? "Weekly subscriptions are currently unavailable. Please check back soon." : `The kitchen is preparing its ${diet === "veg" ? "vegetarian" : "non-vegetarian"} menu. Check back soon to see this week’s dishes.`
			}),
			availableDiets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: WEEKLY_MENU_DAYS.map((day, dayIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl",
						children: day
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1",
						children: WEEKLY_MENU_MEALS.map((meal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": `${day} ${meal}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-semibold uppercase tracking-[0.12em] text-primary",
								children: meal
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-2 space-y-1.5",
								children: WEEKLY_MENU_CATEGORIES.map(({ key, label }) => {
									const dish = menu.get(`${activeDiet === "veg"}:${dayIndex}:${meal}:${key}`)?.trim();
									if (!dish && !hasDishes) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[7rem_1fr] gap-2 text-sm leading-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-muted",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: dish ? "font-medium" : "text-muted",
											children: dish || "To be announced"
										})]
									}, key);
								})
							})]
						}, meal))
					})]
				}, day))
			})
		]
	});
}
var MEAL_OPTIONS = [
	{
		slug: "solo-lunch",
		label: "Solo Lunch Grove"
	},
	{
		slug: "solo-dinner",
		label: "Solo Dinner Grove"
	},
	{
		slug: "lunch-dinner",
		label: "Lunch & Dinner"
	}
];
function SubscribePage() {
	const { plans, weeklyMenu, kitchen } = Route$7.useLoaderData();
	const { user } = useCurrentUserState();
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [needAuth, setNeedAuth] = (0, import_react.useState)(false);
	const availableDiets = availableWeeklyMenuDiets(weeklyMenu.availability);
	const [diet, setDiet] = (0, import_react.useState)(() => defaultWeeklyMenuDiet(weeklyMenu.availability));
	const activeDiet = availableDiets.includes(diet) ? diet : defaultWeeklyMenuDiet(weeklyMenu.availability);
	const [payment, setPayment] = (0, import_react.useState)(null);
	const [paymentRef, setPaymentRef] = (0, import_react.useState)("");
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [submittingRef, setSubmittingRef] = (0, import_react.useState)(false);
	const [showQr, setShowQr] = (0, import_react.useState)(false);
	const [qrLocked, setQrLocked] = (0, import_react.useState)(false);
	const [appId, setAppId] = (0, import_react.useState)(null);
	const [launchingAppId, setLaunchingAppId] = (0, import_react.useState)(null);
	const [paymentError, setPaymentError] = (0, import_react.useState)(null);
	const selectedApp = UPI_APPS.find((app) => app.id === appId);
	const qrUri = (0, import_react.useMemo)(() => payment ? genericUpiUri({
		vpa: kitchen.subscription_upi_vpa,
		name: kitchen.subscription_upi_name,
		paise: payment.plan.price_paise,
		note: `${SITE_NAME} ${payment.plan.name}`,
		tr: `GR-SUB-${payment.subscriptionId}`
	}) : "", [kitchen, payment]);
	(0, import_react.useEffect)(() => {
		if (!payment) return;
		document.getElementById("subscription-payment")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, [payment]);
	if (needAuth) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	const plansBySlug = new Map(plans.map((plan) => [plan.slug, plan]));
	async function subscribe(plan) {
		if (!user) {
			setNeedAuth(true);
			return;
		}
		setBusy(plan.id);
		try {
			const result = await createPendingSubscription({ data: plan.id });
			setPayment({
				plan,
				subscriptionId: result.id
			});
			setPaymentRef("");
			setSubmitted(false);
			setShowQr(false);
			setQrLocked(false);
			setAppId(null);
			setPaymentError(null);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not start subscription");
		} finally {
			setBusy(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: "Meal subscriptions"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: "Choose your weekly meals"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-muted",
				children: "Choose vegetarian or non-vegetarian meals, then select your meal time and portion. Every plan includes 5 meals per week."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeeklyMenuPreview, {
				entries: weeklyMenu.entries,
				availability: weeklyMenu.availability
			}),
			availableDiets.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex gap-2",
					role: "tablist",
					"aria-label": "Meal preference",
					children: availableDiets.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						id: `diet-tab-${option}`,
						type: "button",
						role: "tab",
						"aria-selected": activeDiet === option,
						"aria-controls": "subscription-options",
						onClick: () => setDiet(option),
						className: `min-h-11 rounded-full px-5 text-sm font-medium ${activeDiet === option ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted hover:bg-fg/10"}`,
						children: option === "veg" ? "Veg" : "Non-veg"
					}, option))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "subscription-options",
					role: "tabpanel",
					"aria-labelledby": `diet-tab-${activeDiet}`,
					className: "mt-5 grid gap-5 md:grid-cols-3",
					children: MEAL_OPTIONS.map((option) => {
						const mini = plansBySlug.get(`${activeDiet}-${option.slug}-mini`);
						const full = plansBySlug.get(`${activeDiet}-${option.slug}-full`);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "flex flex-col p-5 sm:p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl",
									children: option.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-sm text-muted",
									children: [option.slug === "lunch-dinner" ? "5 lunches + 5 dinners per week" : "5 meals per week", " · average monthly pricing"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 grid gap-3",
									children: [{
										plan: mini,
										size: "Mini Meal"
									}, {
										plan: full,
										size: "Full Meal"
									}].map(({ plan, size }) => plan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-border bg-bg/50 p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: size
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-sm text-muted",
												children: [formatInr(plan.per_meal_price_paise), " per meal"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2 font-display text-2xl tabular-nums",
												children: [formatInr(plan.price_paise), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-sans text-muted",
													children: " / month"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												className: "mt-3 w-full",
												disabled: busy === plan.id,
												onClick: () => void subscribe(plan),
												children: busy === plan.id ? "Starting…" : `Choose ${size.toLowerCase()}`
											})
										]
									}, plan.id) : null)
								})
							]
						}, option.slug);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm text-muted",
					children: "Monthly price is calculated as 5 meals × 52 weeks ÷ 12 months, rounded to the nearest paise."
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "mt-8 p-5 text-muted",
				children: "The kitchen is not accepting meal subscriptions right now. Please check back soon."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5 p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "Delivery, billed separately"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Delivery is charged at actual cost (₹30–₹70), depending on distance and peak-hour surcharges. Delivered by third-party couriers such as Porter, Dunzo, or Swiggy Genie."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 text-sm text-muted",
				children: [
					"Manage your plan from",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/account",
						className: "underline-offset-4 hover:underline",
						children: "your account"
					}),
					"."
				]
			}),
			payment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				id: "subscription-payment",
				className: "mt-8 scroll-mt-24 max-w-xl space-y-4 p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
						children: "Subscription payment"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl",
						children: payment.plan.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-lg font-medium tabular-nums",
						children: [formatInr(payment.plan.price_paise), " for one month"]
					})
				] }), submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					role: "status",
					children: "UPI reference submitted. Your plan will activate after the kitchen verifies the payment."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"Scan the QR using any UPI app, or select an app to pay",
							" ",
							formatInr(payment.plan.price_paise),
							". If the amount isn’t filled in, enter it before paying."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 sm:grid-cols-[256px_1fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiQrCode, {
							id: "subscription-payment-qr",
							value: qrUri,
							alt: `UPI payment QR code for ${formatInr(payment.plan.price_paise)}`,
							sizeClass: "size-64",
							visible: showQr,
							locked: qrLocked,
							disabled: qrLocked || launchingAppId !== null,
							onToggle: () => setShowQr((visible) => !visible)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-sm font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
										className: "size-5 text-primary",
										"aria-hidden": "true"
									}), "Select how you want to pay"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiProviderOptions, {
									name: "subscription-upi-provider",
									value: appId,
									onChange: setAppId,
									disabled: launchingAppId !== null
								}),
								appId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-fg",
									role: "status",
									children: "Scan the QR code and Pay, enter the UPI Transaction Number for Kitchen Owner Verification."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									className: "w-full",
									disabled: !selectedApp || launchingAppId !== null,
									onClick: async () => {
										if (!selectedApp) return;
										setLaunchingAppId(selectedApp.id);
										setPaymentError(null);
										try {
											await saveSubscriptionUpiProvider({ data: {
												subscriptionId: payment.subscriptionId,
												provider: selectedApp.id
											} });
											setShowQr(true);
											setQrLocked(true);
											await new Promise((resolve) => {
												window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()));
											});
											window.location.href = upiUri(selectedApp, {
												vpa: kitchen.subscription_upi_vpa,
												name: kitchen.subscription_upi_name,
												paise: payment.plan.price_paise,
												note: `Gharaunda Rasoi ${payment.plan.name}`,
												tr: `GR-SUB-${payment.subscriptionId}`
											});
										} catch (err) {
											setPaymentError(err instanceof Error ? err.message : "Could not save your UPI app selection");
										} finally {
											setLaunchingAppId(null);
										}
									},
									children: launchingAppId ? "Opening payment app…" : selectedApp ? `Continue with ${selectedApp.label}` : "Choose a UPI app"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-subtle",
									children: "BHIM and CRED app icon artwork by Arcticons Team, licensed under CC BY-SA 4.0 (github.com/Arcticons-Team/Arcticons)."
								})
							]
						})]
					}),
					paymentError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-primary",
						role: "alert",
						children: paymentError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-3",
						onSubmit: async (event) => {
							event.preventDefault();
							setSubmittingRef(true);
							try {
								await submitSubscriptionPayment({ data: {
									subscriptionId: payment.subscriptionId,
									payment_ref: paymentRef,
									upi_provider: appId
								} });
								setSubmitted(true);
								toast("Payment reference sent for verification");
							} catch (err) {
								toast.error(err instanceof Error ? err.message : "Could not submit payment reference");
							} finally {
								setSubmittingRef(false);
							}
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "subscription-utr",
								children: "UPI reference / UTR"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "subscription-utr",
								autoFocus: true,
								value: paymentRef,
								onChange: (event) => setPaymentRef(event.target.value),
								placeholder: "Enter the payment reference",
								minLength: 6,
								maxLength: 100,
								required: true
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: submittingRef,
							children: submittingRef ? "Submitting…" : "Submit for payment verification"
						})]
					})
				] })]
			})
		]
	});
}
//#endregion
export { SubscribePage as component };
