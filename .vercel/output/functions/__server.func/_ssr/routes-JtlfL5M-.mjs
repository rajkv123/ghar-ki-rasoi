import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as SITE_NAME, n as SITE_EMAIL, r as SITE_LOCATION, s as formatInr } from "./upi-B_Cos_Rj.mjs";
import { _ as ArrowRight, g as Bike, m as Leaf, o as ShieldCheck, t as UtensilsCrossed } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { d as Route$18, g as Button } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as DAILY_BOARD_STATES, t as A_LA_CARTE_STATES } from "./catalog-SOfiC0u6.mjs";
import { t as Badge } from "./badge-BXlGDwhF.mjs";
import { n as SpecialStrip, t as DishCard } from "./dish-card-CSzUQNZh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-JtlfL5M-.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const { kitchen, catalog, plans } = Route$18.useLoaderData();
	const specials = catalog.filter((d) => d.is_weekly_special && A_LA_CARTE_STATES.has(d.state_origin));
	const daily = catalog.filter((d) => !d.is_weekly_special && DAILY_BOARD_STATES.has(d.state_origin)).slice(0, 4);
	const starter = plans[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/dishes/hero-kitchen.jpg",
					alt: "",
					className: "size-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--tg-bg)_88%,transparent)_0%,color-mix(in_oklab,var(--tg-bg)_55%,transparent)_55%,color-mix(in_oklab,var(--tg-bg)_28%,transparent)_100%)]" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stagger-in max-w-xl space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tracking-wide",
							children: SITE_NAME
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							tone: "accent",
							children: ["Home kitchen · ", SITE_LOCATION]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl font-medium sm:text-6xl",
							children: "State feasts, cooked at home, delivered warm."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-base text-muted sm:text-lg",
							children: [kitchen.tagline, " Daily boards from Gharaunda Rasoi, Begur. Weekly a la carte from Bihar and Uttar Pradesh."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/menu",
									children: ["Today's board", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/subscribe",
									children: "Subscribe"
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted",
								children: "Email: "
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${SITE_EMAIL}`,
								className: "underline-offset-4 hover:underline",
								children: SITE_EMAIL
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3 pt-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-3 py-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 text-primary" }),
									"Licence ",
									kitchen.licence_number
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-3 py-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bike, { className: "size-4" }),
									kitchen.avg_prep_minutes,
									" min prep · ",
									kitchen.delivery_radius_km,
									" km ride"
								]
							})]
						})
					]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl space-y-4 px-4 py-12 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
					children: "This week"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl",
					children: "Bihar & Uttar Pradesh specials"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/specials",
					className: "text-sm font-medium underline-offset-4 hover:underline",
					children: "All specials"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialStrip, { items: specials })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
					children: "Daily board"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-3xl",
					children: "Cooked today in our home"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/menu",
					className: "text-sm font-medium underline-offset-4 hover:underline",
					children: "Full menu"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: daily.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DishCard, {
					item,
					onAdded: (d) => toast(`Added ${d.name}`)
				}, item.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-4 px-4 py-14 sm:grid-cols-3 sm:px-6",
			children: [
				{
					icon: UtensilsCrossed,
					title: "Daily menu",
					body: "The owner posts today's thali and sides each morning, with a photo and a calorie card."
				},
				{
					icon: Leaf,
					title: "Honest calories",
					body: "Every plate sums protein, carbs and fat. Your bag shows the share of a 2,000 kcal day."
				},
				{
					icon: Bike,
					title: "Home to door",
					body: "ETA from our Begur kitchen, then a live trail as the rider leaves the hearth."
				}
			].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "size-5 text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-3 font-display text-xl",
						children: f.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: f.body
					})
				]
			}, f.title))
		}),
		starter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-4 pb-16 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
						children: "Subscription"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 font-display text-3xl",
						children: starter.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-lg text-sm text-muted",
						children: starter.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm tabular-nums text-muted",
						children: [
							formatInr(starter.price_paise),
							" / month · ",
							starter.calories_per_day,
							" kcal / day"
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/subscribe",
						children: "See all plans"
					})
				})]
			})
		})
	] });
}
//#endregion
export { Home as component };
