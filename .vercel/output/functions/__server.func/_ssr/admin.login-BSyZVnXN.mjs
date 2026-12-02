import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as SITE_NAME } from "./upi-B_Cos_Rj.mjs";
import { u as getKitchenRole } from "./utils-C_uf36nf.mjs";
import { t as authClient } from "./client-1vAx-gM_.mjs";
import { g as Button, r as Route$6, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-BSyZVnXN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminLogin() {
	const { role } = Route$6.useSearch();
	const { user, isPending } = useCurrentUserState();
	const userId = user?.id;
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [checkingAccess, setCheckingAccess] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isPending || !userId || false) return;
		let active = true;
		setCheckingAccess(true);
		getKitchenRole().then((kitchenAccess) => {
			if (!active) return;
			if (role === "owner" ? kitchenAccess.role === "owner" || kitchenAccess.canClaim : kitchenAccess.role === "staff") navigate({ to: "/kitchen" });
			else {
				setError(role === "owner" ? "This signed-in account is not the kitchen owner. Use the staff option or contact the owner." : "This signed-in account is not assigned kitchen staff access. Ask the kitchen owner to grant staff access.");
				setCheckingAccess(false);
			}
		}).catch((err) => {
			if (!active) return;
			setError(err instanceof Error ? err.message : "Could not verify kitchen access");
			setCheckingAccess(false);
		});
		return () => {
			active = false;
		};
	}, [
		isPending,
		navigate,
		role,
		userId
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full space-y-5 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
						children: [SITE_NAME, " · Kitchen"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-2 font-display text-3xl",
						children: [
							"Kitchen ",
							role === "owner" ? "owner" : "staff",
							" sign in"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							"Sign in with an existing ",
							role === "owner" ? "owner" : "staff",
							" account. This choice does not grant kitchen access; access is checked against your assigned role."
						]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/login",
						search: { role: "owner" },
						"aria-current": role === "owner" ? "page" : void 0,
						className: `grid min-h-11 flex-1 place-items-center rounded-md px-3 text-sm font-medium ${role === "owner" ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted"}`,
						children: "Kitchen Owner"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin/login",
						search: { role: "staff" },
						"aria-current": role === "staff" ? "page" : void 0,
						className: `grid min-h-11 flex-1 place-items-center rounded-md px-3 text-sm font-medium ${role === "staff" ? "bg-primary text-primary-fg" : "bg-fg/6 text-muted"}`,
						children: "Kitchen Staff"
					})]
				}),
				isPending || checkingAccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					role: "status",
					children: "Checking your kitchen access…"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: async (event) => {
						event.preventDefault();
						setBusy(true);
						setError(null);
						try {
							const result = await authClient.signIn.email({
								email,
								password,
								rememberMe: true,
								callbackURL: "/kitchen"
							});
							if (result.error) throw new Error(result.error.message);
							const kitchenAccess = await getKitchenRole();
							if (!(role === "owner" ? kitchenAccess.role === "owner" || kitchenAccess.canClaim : kitchenAccess.role === "staff")) throw new Error(role === "owner" ? "This account is not the kitchen owner. Use the staff option or contact the owner." : "This account is not assigned kitchen staff access. Ask the kitchen owner to grant staff access.");
							window.location.href = "/kitchen";
						} catch (err) {
							setError(err instanceof Error ? err.message : "Kitchen sign-in failed");
						} finally {
							setBusy(false);
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "kitchen-email",
								children: "Admin email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "kitchen-email",
								type: "email",
								autoComplete: "username",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								required: true
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "kitchen-password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "kitchen-password",
								type: "password",
								autoComplete: "current-password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								required: true
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-primary",
							role: "alert",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full",
							disabled: busy,
							children: busy ? "Signing in…" : "Sign in to kitchen"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					search: { redirectTo: "/" },
					className: "block text-sm underline",
					children: "Choose customer sign in"
				})
			]
		})
	});
}
//#endregion
export { AdminLogin as component };
