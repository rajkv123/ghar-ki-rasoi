import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/badge-BXlGDwhF.js
var import_jsx_runtime = require_jsx_runtime();
function Badge({ className, tone = "muted", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide", tone === "muted" && "bg-fg/8 text-muted", tone === "primary" && "bg-primary text-primary-fg", tone === "accent" && "bg-accent text-accent-fg", tone === "veg" && "bg-veg/12 text-veg", tone === "hot" && "bg-primary/12 text-primary", className),
		...props
	});
}
//#endregion
export { Badge as t };
