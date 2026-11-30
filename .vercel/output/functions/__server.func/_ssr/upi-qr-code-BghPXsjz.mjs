import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as UPI_APPS } from "./upi-B_Cos_Rj.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { s as QrCode } from "../_libs/lucide-react.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/upi-qr-code-BghPXsjz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = require_lib();
function UpiProviderOptions({ name, value, onChange, disabled = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: "space-y-2",
		disabled,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "mb-2 text-sm font-medium",
			children: "Choose a UPI app"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-2",
			children: UPI_APPS.map((app) => {
				const selected = value === app.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: cn("flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors", selected ? "border-primary bg-primary/8 text-fg" : "border-border bg-bg/50 text-muted hover:bg-fg/5", disabled && "cursor-not-allowed opacity-60"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name,
							value: app.id,
							checked: selected,
							onChange: () => onChange(app.id),
							className: "size-4 shrink-0 accent-primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: app.icon,
							alt: "",
							"aria-hidden": "true",
							className: "size-6 shrink-0 object-contain"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate font-medium",
							children: app.label
						})
					]
				}, app.id);
			})
		})]
	});
}
function UpiQrCode({ id, value, alt, sizeClass, visible, locked, disabled, onToggle }) {
	const [generated, setGenerated] = (0, import_react.useState)(null);
	const [generationError, setGenerationError] = (0, import_react.useState)(null);
	const source = generated?.value === value ? generated.source : null;
	const error = generationError?.value === value ? generationError.message : null;
	(0, import_react.useEffect)(() => {
		let active = true;
		setGenerationError(null);
		(0, import_lib.toDataURL)(value, {
			width: 512,
			margin: 2
		}).then((dataUrl) => {
			if (active) setGenerated({
				value,
				source: dataUrl
			});
		}).catch((err) => {
			if (active) setGenerationError({
				value,
				message: err instanceof Error ? err.message : "Could not generate the payment QR code"
			});
		});
		return () => {
			active = false;
		};
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-expanded": visible,
			"aria-controls": id,
			disabled,
			onClick: onToggle,
			className: "flex min-h-12 items-center justify-center gap-2 rounded-md bg-fg/6 px-4 text-sm font-medium hover:bg-fg/10 disabled:cursor-not-allowed disabled:opacity-60",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, {
				className: "size-5 text-primary",
				"aria-hidden": "true"
			}), locked ? "QR Code Visible" : visible ? "Hide QR Code" : "Show QR Code"]
		}), source ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			id,
			src: source,
			alt,
			className: cn("rounded-lg bg-white object-contain p-2 transition-[filter] duration-200", sizeClass, !visible && "blur-md")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id,
			className: cn("grid place-items-center rounded-lg bg-white text-sm text-muted", sizeClass),
			role: error ? "alert" : "status",
			children: error ?? "Preparing QR code…"
		})]
	});
}
//#endregion
export { UpiQrCode as n, UpiProviderOptions as t };
