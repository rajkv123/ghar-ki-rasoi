import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as SITE_NAME } from "./upi-B_Cos_Rj.mjs";
import { r as signIn, t as authClient } from "./client-1vAx-gM_.mjs";
import { t as GROK_PROVIDERS } from "./server-BJyxo0uW.mjs";
import { g as Button, s as Route$11, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { n as Label, t as Input } from "./label-CndIYONa.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-Bwl63oj9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { redirectTo } = Route$11.useSearch();
	const { user, isPending } = useCurrentUserState();
	const userId = user?.id;
	const [audience, setAudience] = (0, import_react.useState)("choose");
	const [mode, setMode] = (0, import_react.useState)("in");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isPending && userId) window.location.replace(redirectTo);
	}, [
		isPending,
		redirectTo,
		userId
	]);
	if (isPending || userId) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full space-y-5 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
						children: SITE_NAME
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-3xl",
						children: audience === "choose" ? "Choose your sign-in" : mode === "in" ? "Customer sign in" : "Create customer account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: audience === "choose" ? "Choose the account type you use." : "Customer accounts are for ordering meals and managing subscriptions."
					})
				] }),
				audience === "choose" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "min-h-12",
							onClick: () => setAudience("customer"),
							children: "Customer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/login",
							search: { role: "owner" },
							className: "grid min-h-12 place-items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-fg/5",
							children: "Kitchen Owner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/login",
							search: { role: "staff" },
							className: "grid min-h-12 place-items-center rounded-md border border-border px-4 text-sm font-medium hover:bg-fg/5",
							children: "Kitchen Staff"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: GROK_PROVIDERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							className: "w-full",
							onClick: () => signIn(p.providerId, { callbackURL: redirectTo }),
							children: ["Continue with ", p.label]
						}, p.providerId))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-xs uppercase tracking-[0.16em] text-subtle",
						children: "or email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-3",
						onSubmit: async (e) => {
							e.preventDefault();
							setBusy(true);
							setError(null);
							try {
								if (mode === "up") {
									const res = await authClient.signUp.email({
										email,
										password,
										name: name || email.split("@")[0],
										callbackURL: redirectTo
									});
									if (res.error) throw new Error(res.error.message);
								} else {
									const res = await authClient.signIn.email({
										email,
										password,
										rememberMe: true,
										callbackURL: redirectTo
									});
									if (res.error) throw new Error(res.error.message);
								}
								window.location.href = redirectTo;
							} catch (err) {
								setError(err instanceof Error ? err.message : "Sign-in failed");
							} finally {
								setBusy(false);
							}
						},
						children: [
							mode === "up" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "name",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									value: name,
									onChange: (e) => setName(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									autoComplete: "username",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									autoComplete: mode === "in" ? "current-password" : "new-password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									required: true,
									minLength: 8
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-primary",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								className: "w-full",
								disabled: busy,
								children: busy ? "Please wait…" : mode === "in" ? "Sign in with email" : "Create account"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm text-muted underline-offset-4 hover:underline",
						onClick: () => setMode(mode === "in" ? "up" : "in"),
						children: mode === "in" ? "Need an account? Create one" : "Have an account? Sign in"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "block text-sm text-muted underline-offset-4 hover:underline",
						onClick: () => {
							setAudience("choose");
							setError(null);
							setMode("in");
						},
						children: "Choose a different account type"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "block text-sm text-muted underline-offset-4 hover:underline",
					children: "Back to the kitchen"
				})
			]
		})
	});
}
//#endregion
export { Login as component };
