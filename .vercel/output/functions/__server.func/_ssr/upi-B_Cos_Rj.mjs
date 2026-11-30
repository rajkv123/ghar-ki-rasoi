import { n as createMiddleware } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upi-B_Cos_Rj.js
/**
* Auth middleware for server functions — the standard way to get the caller's
* verified user id. When deployed the session cookie is same-origin and rides
* along automatically. In the live preview the client also forwards the bearer
* token (partitioned cookies) via the `.client` hook below — call sites do not
* thread it themselves.
*
*   import { createServerFn } from "@tanstack/react-start";
*   import { getSql } from "@/lib/db";
*   import { authMiddleware } from "@/lib/auth/middleware";
*
*   export const listTodos = createServerFn({ method: "GET" })
*     .middleware([authMiddleware])
*     .handler(async ({ context }) => {
*       const sql = await getSql();
*       return sql`select * from todos where user_id = ${context.userId}`;
*     });
*
* Signed out with auth on (live preview included) -> throws `UnauthorizedError`
* (see `verify.server.ts`). With auth disabled (`VITE_AUTH_ENABLED=false`, the
* shipped default) it resolves the shared dev user — but throws instead when a
* `DATABASE_URL` is also set, so an app without sign-in must not use this at
* all. On the auth-on path, use it on every server function that touches
* per-user data and scope every query by `context.userId`.
*/
var authMiddleware = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-1vAx-gM_.mjs").then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { requireUserId } = await import("./verify.server-DNqPHyGW.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: await requireUserId(context.bearerToken) } });
});
var SITE_NAME = "Gharaunda Rasoi";
var SITE_LOCATION = "Begur, Bengaluru";
var SITE_EMAIL = "gharaundarasoi@gmail.com";
function formatInr(paise) {
	const rupees = paise / 100;
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: rupees % 1 === 0 ? 0 : 2
	}).format(rupees);
}
function formatKcal(kcal) {
	return `${new Intl.NumberFormat("en-IN").format(Math.round(kcal))} kcal`;
}
function formatKm(km) {
	return `${km.toFixed(km < 10 ? 1 : 0)} km`;
}
function normalizeWhatsappPhone(phone) {
	const digits = phone.replace(/\D/g, "");
	if (digits.length === 10) return `91${digits}`;
	if (digits.length >= 11 && digits.length <= 15) return digits;
	return null;
}
function orderCode(id) {
	return `TG-${String(id).padStart(5, "0")}`;
}
function todayIsoDate(now = /* @__PURE__ */ new Date()) {
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function isoFromUnknown(value) {
	if (!value) return null;
	if (value instanceof Date) return value.toISOString();
	if (typeof value === "string") return value;
	return String(value);
}
function spiceLabel(level) {
	if (level <= 1) return "Gentle";
	if (level === 2) return "Home mild";
	if (level === 3) return "Warm";
	if (level === 4) return "Andhra heat";
	return "Festival fire";
}
var DAILY_KCAL_REF = 2e3;
function sumMacros(lines) {
	return lines.reduce((acc, line) => {
		const qty = line.qty ?? 1;
		acc.calories += line.calories * qty;
		acc.protein_g += line.protein_g * qty;
		acc.carbs_g += line.carbs_g * qty;
		acc.fat_g += line.fat_g * qty;
		return acc;
	}, {
		calories: 0,
		protein_g: 0,
		carbs_g: 0,
		fat_g: 0
	});
}
function kcalShare(calories, ref = DAILY_KCAL_REF) {
	if (ref <= 0) return 0;
	return Math.min(100, Math.round(calories / ref * 100));
}
var UPI_APPS = [
	{
		id: "gpay",
		label: "Google Pay",
		scheme: "gpay://upi/pay",
		icon: "/payment-logos/googlepay.svg"
	},
	{
		id: "phonepe",
		label: "PhonePe",
		scheme: "phonepe://pay",
		icon: "/payment-logos/phonepe.svg"
	},
	{
		id: "paytm",
		label: "Paytm",
		scheme: "paytmmp://pay",
		icon: "/payment-logos/paytm.svg"
	},
	{
		id: "bhim",
		label: "BHIM",
		scheme: "bhim://pay",
		icon: "/payment-logos/bhim.svg"
	},
	{
		id: "amazonpay",
		label: "Amazon Pay",
		scheme: "amazonpay://upi/pay",
		icon: "/payment-logos/amazonpay.svg"
	},
	{
		id: "cred",
		label: "CRED",
		scheme: "credpay://upi/pay",
		icon: "/payment-logos/cred.svg"
	},
	{
		id: "whatsapp",
		label: "WhatsApp Pay",
		scheme: "whatsapp://pay",
		icon: "/payment-logos/whatsapp.svg"
	},
	{
		id: "generic",
		label: "Any UPI app",
		scheme: "upi://pay",
		icon: "/payment-logos/upi.svg"
	}
];
function upiQuery(opts) {
	const rupees = (opts.paise / 100).toFixed(2);
	return new URLSearchParams({
		pa: opts.vpa,
		pn: opts.name,
		am: rupees,
		cu: "INR",
		tn: opts.note,
		tr: opts.tr
	}).toString();
}
function upiUri(app, opts) {
	return `${app.scheme}?${upiQuery(opts)}`;
}
function genericUpiUri(opts) {
	return `upi://pay?${upiQuery(opts)}`;
}
//#endregion
export { todayIsoDate as _, UPI_APPS as a, formatKcal as c, isoFromUnknown as d, kcalShare as f, sumMacros as g, spiceLabel as h, SITE_NAME as i, formatKm as l, orderCode as m, SITE_EMAIL as n, authMiddleware as o, normalizeWhatsappPhone as p, SITE_LOCATION as r, formatInr as s, DAILY_KCAL_REF as t, genericUpiUri as u, upiUri as v };
