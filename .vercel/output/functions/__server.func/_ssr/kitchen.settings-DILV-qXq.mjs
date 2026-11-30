import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime, n as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { C as saveKitchenSettings, l as getKitchen } from "./utils-C_uf36nf.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as THEMES, g as Button } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { n as Textarea, t as ImageUpload } from "./textarea-nKnA5Qfo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kitchen.settings-DILV-qXq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function KitchenSettingsPage() {
	const q = useQuery({
		queryKey: ["kitchen"],
		queryFn: () => getKitchen()
	});
	const k = q.data;
	const [form, setForm] = (0, import_react.useState)({
		tagline: "",
		address_line: "",
		city: "",
		pincode: "",
		lat: 12.9293,
		lng: 77.5838,
		phone: "",
		upi_vpa: "",
		upi_name: "",
		subscription_upi_vpa: "",
		subscription_upi_name: "",
		licence_number: "",
		licence_type: "",
		licence_authority: "",
		licence_valid_from: "",
		licence_valid_until: "",
		licence_image_url: null,
		avg_prep_minutes: 35,
		delivery_radius_km: 12,
		default_theme: "clay",
		about: ""
	});
	(0, import_react.useEffect)(() => {
		if (!k) return;
		setForm({
			tagline: k.tagline,
			address_line: k.address_line,
			city: k.city,
			pincode: k.pincode,
			lat: k.lat,
			lng: k.lng,
			phone: k.phone,
			upi_vpa: k.upi_vpa,
			upi_name: k.upi_name,
			subscription_upi_vpa: k.subscription_upi_vpa,
			subscription_upi_name: k.subscription_upi_name,
			licence_number: k.licence_number,
			licence_type: k.licence_type,
			licence_authority: k.licence_authority,
			licence_valid_from: k.licence_valid_from,
			licence_valid_until: k.licence_valid_until,
			licence_image_url: k.licence_image_url,
			avg_prep_minutes: k.avg_prep_minutes,
			delivery_radius_km: k.delivery_radius_km,
			default_theme: k.default_theme,
			about: k.about
		});
	}, [k]);
	if (!k) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "max-w-xl space-y-4",
		onSubmit: async (e) => {
			e.preventDefault();
			try {
				await saveKitchenSettings({ data: form });
				toast("Kitchen saved");
				q.refetch();
			} catch (err) {
				toast.error(err instanceof Error ? err.message : "Could not save");
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Hearth"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tagline",
						value: form.tagline,
						onChange: (v) => setForm({
							...form,
							tagline: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Address",
						value: form.address_line,
						onChange: (v) => setForm({
							...form,
							address_line: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "City",
							value: form.city,
							onChange: (v) => setForm({
								...form,
								city: v
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Pincode",
							value: form.pincode,
							onChange: (v) => setForm({
								...form,
								pincode: v
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Latitude",
							value: String(form.lat),
							onChange: (v) => setForm({
								...form,
								lat: Number(v)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Longitude",
							value: String(form.lng),
							onChange: (v) => setForm({
								...form,
								lng: Number(v)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Phone",
						value: form.phone,
						onChange: (v) => setForm({
							...form,
							phone: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "About" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: form.about,
							onChange: (e) => setForm({
								...form,
								about: e.target.value
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "UPI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "UPI VPA",
						value: form.upi_vpa,
						onChange: (v) => setForm({
							...form,
							upi_vpa: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Payee name",
						value: form.upi_name,
						onChange: (v) => setForm({
							...form,
							upi_name: v
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Subscription UPI"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Subscription QR codes use this recipient and include the selected plan amount."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Subscription UPI VPA",
						value: form.subscription_upi_vpa,
						onChange: (v) => setForm({
							...form,
							subscription_upi_vpa: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Subscription payee name",
						value: form.subscription_upi_name,
						onChange: (v) => setForm({
							...form,
							subscription_upi_name: v
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Food licence"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Licence number",
						value: form.licence_number,
						onChange: (v) => setForm({
							...form,
							licence_number: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Type",
						value: form.licence_type,
						onChange: (v) => setForm({
							...form,
							licence_type: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Authority",
						value: form.licence_authority,
						onChange: (v) => setForm({
							...form,
							licence_authority: v
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Valid from" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.licence_valid_from,
								onChange: (e) => setForm({
									...form,
									licence_valid_from: e.target.value
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Valid until" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								value: form.licence_valid_until,
								onChange: (e) => setForm({
									...form,
									licence_valid_until: e.target.value
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
						label: "Licence scan (optional)",
						value: form.licence_image_url ?? "",
						onChange: (url) => setForm({
							...form,
							licence_image_url: url
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "space-y-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl",
						children: "Ride"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Prep minutes",
						value: String(form.avg_prep_minutes),
						onChange: (v) => setForm({
							...form,
							avg_prep_minutes: Number(v)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Delivery radius km",
						value: String(form.delivery_radius_km),
						onChange: (v) => setForm({
							...form,
							delivery_radius_km: Number(v)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Default theme" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: form.default_theme,
							onChange: (e) => setForm({
								...form,
								default_theme: e.target.value
							}),
							className: "flex h-11 w-full rounded-md bg-elevated px-3 text-sm shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)]",
							children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: t.id,
								children: t.name
							}, t.id))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				children: "Save kitchen"
			})
		]
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			value,
			onChange: (e) => onChange(e.target.value)
		})]
	});
}
//#endregion
export { KitchenSettingsPage as component };
