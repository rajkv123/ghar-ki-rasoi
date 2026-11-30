import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as Label } from "./label-CndIYONa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/textarea-nKnA5Qfo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
async function compressImage(file) {
	const bitmap = await createImageBitmap(file);
	const canvas = document.createElement("canvas");
	const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
	canvas.width = Math.round(bitmap.width * scale);
	canvas.height = Math.round(bitmap.height * scale);
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Could not read this image");
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	let quality = .82;
	let url = canvas.toDataURL("image/jpeg", quality);
	while (url.length > 38e4 && quality > .5) {
		quality -= .08;
		url = canvas.toDataURL("image/jpeg", quality);
	}
	return url;
}
function ImageUpload({ label, value, onChange }) {
	const inputRef = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: value,
						alt: "",
						className: "size-16 rounded-md object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-16 place-items-center rounded-md bg-fg/8 text-xs text-muted",
						children: "Photo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm font-medium underline-offset-4 hover:underline",
						onClick: () => inputRef.current?.click(),
						disabled: busy,
						children: busy ? "Compressing…" : value ? "Replace photo" : "Upload photo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: inputRef,
						type: "file",
						accept: "image/*",
						className: "hidden",
						onChange: async (e) => {
							const file = e.target.files?.[0];
							e.target.value = "";
							if (!file) return;
							setBusy(true);
							setError(null);
							try {
								onChange(await compressImage(file));
							} catch {
								setError("Could not read that photo");
							} finally {
								setBusy(false);
							}
						}
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-primary",
				children: error
			})
		]
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-28 w-full rounded-lg bg-elevated px-3 py-2 text-sm text-fg shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_14%,transparent)] placeholder:text-subtle outline-none transition-[box-shadow] duration-150 focus-visible:shadow-[inset_0_0_0_2px_var(--tg-primary)]", className),
		...props
	});
}
//#endregion
export { Textarea as n, ImageUpload as t };
