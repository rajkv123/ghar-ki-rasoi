import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as SITE_NAME, n as SITE_EMAIL, p as normalizeWhatsappPhone, r as SITE_LOCATION } from "./upi-B_Cos_Rj.mjs";
import { d as MessageCircle, p as Mail } from "../_libs/lucide-react.mjs";
import { g as Button, l as Route$14 } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DGMIJ7GT.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const { kitchen } = Route$14.useLoaderData();
	const phone = normalizeWhatsappPhone(kitchen.phone);
	const whatsappUrl = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(`Hi ${SITE_NAME}, I have a question about your meals.`)}` : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "max-w-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
					children: "Get in touch"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl",
					children: "Contact Us"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "Questions about the menu, an order, or a meal subscription? We’d be happy to help."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-4 p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: SITE_NAME
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: ["Home kitchen · ", SITE_LOCATION]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [whatsappUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsappUrl,
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Message us on WhatsApp"]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						role: "status",
						children: "WhatsApp contact is unavailable right now. Please email us instead."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${SITE_EMAIL}?subject=${encodeURIComponent("Hello Gharaunda Rasoi")}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "size-4",
									"aria-hidden": "true"
								}),
								"Email ",
								SITE_EMAIL
							]
						})
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-2 p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl",
					children: "How to reach us"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Send a WhatsApp message or email, and include your order number if your question is about an existing order."
				})]
			})]
		})]
	});
}
//#endregion
export { ContactPage as component };
