import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as UPI_APPS, m as orderCode, s as formatInr, u as genericUpiUri, v as upiUri } from "./upi-B_Cos_Rj.mjs";
import { D as saveOrderUpiProvider, N as submitUpiRef } from "./utils-C_uf36nf.mjs";
import { i as Smartphone, s as QrCode } from "../_libs/lucide-react.mjs";
import { g as Button } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
import { n as UpiQrCode, t as UpiProviderOptions } from "./upi-qr-code-BghPXsjz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upi-pay-_kLHJfCm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function UpiPay({ order, kitchen, onPaid }) {
	const [appId, setAppId] = (0, import_react.useState)(order.upi_provider);
	const [showQr, setShowQr] = (0, import_react.useState)(false);
	const [qrLocked, setQrLocked] = (0, import_react.useState)(false);
	const [ref, setRef] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [launchingAppId, setLaunchingAppId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const pay = (0, import_react.useMemo)(() => ({
		vpa: kitchen.upi_vpa,
		name: kitchen.upi_name,
		paise: order.total_paise,
		note: `Gharaunda Rasoi ${orderCode(order.id)}`,
		tr: orderCode(order.id)
	}), [kitchen, order]);
	const app = UPI_APPS.find((a) => a.id === appId);
	const qrUri = (0, import_react.useMemo)(() => genericUpiUri(pay), [pay]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: "Pay with any UPI"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-2xl",
				children: formatInr(order.total_paise)
			}),
			order.payment_ref ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				role: "status",
				children: "UPI reference submitted. Your order will move to the kitchen after we verify the payment."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-6 md:grid-cols-[288px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiQrCode, {
					id: "upi-payment-qr",
					value: qrUri,
					alt: `UPI payment QR code for ${formatInr(order.total_paise)}`,
					sizeClass: "size-72",
					visible: showQr,
					locked: qrLocked,
					disabled: qrLocked || launchingAppId !== null,
					onToggle: () => setShowQr((visible) => !visible)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-start gap-2 text-sm text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
								className: "mt-0.5 size-5 shrink-0 text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Show the QR to pay ",
								formatInr(order.total_paise),
								". If your app doesn’t fill in the amount, enter it before paying."
							] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-3 flex items-center gap-2 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
									className: "size-5 text-primary",
									"aria-hidden": "true"
								}), "Select how you want to pay"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpiProviderOptions, {
								name: "order-upi-provider",
								value: appId,
								onChange: setAppId,
								disabled: launchingAppId !== null
							}),
							appId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm font-bold text-fg",
								role: "status",
								children: "Scan the QR code and Pay, enter the UPI Transaction Number for Kitchen Owner Verification."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								className: "mt-3 w-full",
								disabled: !app || launchingAppId !== null,
								onClick: async () => {
									if (!app) return;
									setLaunchingAppId(app.id);
									setError(null);
									try {
										await saveOrderUpiProvider({ data: {
											orderId: order.id,
											provider: app.id
										} });
										setShowQr(true);
										setQrLocked(true);
										await new Promise((resolve) => {
											window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()));
										});
										window.location.href = upiUri(app, pay);
									} catch (err) {
										setError(err instanceof Error ? err.message : "Could not save your UPI app selection");
									} finally {
										setLaunchingAppId(null);
									}
								},
								children: launchingAppId ? "Opening payment app…" : app ? `Continue with ${app.label}` : "Choose a UPI app"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-subtle",
						children: "BHIM and CRED app icon artwork by Arcticons Team, licensed under CC BY-SA 4.0 (github.com/Arcticons-Team/Arcticons)."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "After the payment succeeds, paste the UTR / UPI reference below. Your order remains awaiting verification until the kitchen confirms the payment."
					})
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-3",
				onSubmit: async (e) => {
					e.preventDefault();
					setBusy(true);
					setError(null);
					try {
						await submitUpiRef({ data: {
							orderId: order.id,
							payment_ref: ref,
							upi_provider: appId
						} });
						onPaid();
					} catch (err) {
						setError(err instanceof Error ? err.message : "Could not record payment");
					} finally {
						setBusy(false);
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "utr",
							children: "UPI reference / UTR"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "utr",
							autoFocus: true,
							value: ref,
							onChange: (e) => setRef(e.target.value),
							placeholder: "e.g. 3241XXXXXX",
							required: true,
							minLength: 6,
							maxLength: 100
						})]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-primary",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						children: busy ? "Submitting…" : "Submit payment reference"
					})
				]
			})] })
		]
	});
}
//#endregion
export { UpiPay as t };
