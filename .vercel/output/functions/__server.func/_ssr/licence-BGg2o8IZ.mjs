import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { o as ShieldCheck } from "../_libs/lucide-react.mjs";
import { c as Route$12 } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/licence-BGg2o8IZ.js
var import_jsx_runtime = require_jsx_runtime();
function LicenceBoard({ kitchen, framed }) {
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative overflow-hidden rounded-lg bg-elevated px-6 py-8 text-center shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_12%,transparent)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-3 rounded-md shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-primary)_28%,transparent)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] font-medium uppercase tracking-[0.22em] text-muted",
				children: "Display of food licence"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto mt-4 grid size-12 place-items-center rounded-full bg-primary/10 text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-2xl",
				children: kitchen.kitchen_name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: kitchen.licence_type
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 font-display text-3xl tabular-nums tracking-[0.12em] text-primary",
				children: kitchen.licence_number
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mx-auto mt-6 grid max-w-md gap-3 text-left text-sm sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs uppercase tracking-[0.14em] text-subtle",
						children: "Authority"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-fg",
						children: kitchen.licence_authority
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs uppercase tracking-[0.14em] text-subtle",
						children: "Valid"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "mt-1 tabular-nums text-fg",
						children: [
							kitchen.licence_valid_from,
							" — ",
							kitchen.licence_valid_until
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs uppercase tracking-[0.14em] text-subtle",
							children: "Premises"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "mt-1 text-fg",
							children: [
								kitchen.address_line,
								", ",
								kitchen.city,
								" ",
								kitchen.pincode
							]
						})]
					})
				]
			}),
			kitchen.licence_image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: kitchen.licence_image_url,
				alt: "Uploaded food licence",
				className: "mx-auto mt-6 max-h-64 rounded-md object-contain"
			})
		]
	});
	if (!framed) return inner;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "p-3",
		children: inner
	});
}
function LicencePage() {
	const { kitchen } = Route$12.useLoaderData();
	const licenceKitchen = {
		...kitchen,
		kitchen_name: "Garaunda Rasoi",
		address_line: "Eternity Ecstasy, Flat No -225, Mylsandra Road, Begur Post",
		city: "Bangalore, Karnataka",
		pincode: "560068"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: "Mandatory display"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl",
				children: "Food licence"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: "Garaunda Rasoi is a registered petty food business operating from a residential kitchen. The licence is displayed here and on the premises."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LicenceBoard, {
					kitchen: licenceKitchen,
					framed: true
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-sm text-muted",
				children: [
					"Authority: ",
					kitchen.licence_authority,
					". Questions: ",
					kitchen.phone,
					"."
				]
			})
		]
	});
}
//#endregion
export { LicencePage as component };
