import { S as Navigate, _ as Outlet, m as useRouterState, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery, t as useMutation } from "../_libs/react+tanstack__react-query.mjs";
import { r as claimKitchen, t as cn, u as getKitchenRole } from "./utils-C_uf36nf.mjs";
import { g as Button, y as useCurrentUserState } from "./router-1WQcbcSZ.mjs";
import { t as Card } from "./card-VBOxXNeX.mjs";
import { t as Skeleton } from "./skeleton-DT7rRXo0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kitchen-BU4woER3.js
var import_jsx_runtime = require_jsx_runtime();
var LINKS = [
	{
		to: "/kitchen",
		label: "Today",
		exact: true
	},
	{
		to: "/kitchen/menu",
		label: "Menu",
		exact: false
	},
	{
		to: "/kitchen/orders",
		label: "Orders",
		exact: false
	},
	{
		to: "/kitchen/settings",
		label: "Kitchen",
		exact: false
	}
];
function KitchenLayout() {
	const { user, isPending } = useCurrentUserState();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const roleQ = useQuery({
		queryKey: ["kitchen-role"],
		queryFn: () => getKitchenRole(),
		enabled: !!user
	});
	const claim = useMutation({
		mutationFn: () => claimKitchen(),
		onSuccess: () => roleQ.refetch()
	});
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-5xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-10 w-48" })
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/login",
		search: { redirectTo: "/kitchen" }
	});
	const role = roleQ.data;
	if (roleQ.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-5xl px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40 w-full" })
	});
	if (role && !role.role && role.canClaim) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg px-4 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "space-y-4 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl",
					children: "Claim this kitchen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "The first signed-in cook becomes the Gharaunda Rasoi owner — daily menus, licence, UPI and orders live here."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => claim.mutate(),
					disabled: claim.isPending,
					children: claim.isPending ? "Claiming…" : "I cook here"
				})
			]
		})
	});
	if (!role?.role) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg px-4 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl",
					children: "Kitchen staff only"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "This hearth already has an owner. Order from the daily board instead."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/menu",
						children: "Daily board"
					})
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
				children: role.role === "owner" ? "Owner desk" : "Kitchen desk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 font-display text-3xl",
				children: "Gharaunda Rasoi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mt-5 flex flex-wrap gap-2",
				children: LINKS.map((l) => {
					const active = l.exact ? pathname === l.to : pathname.startsWith(l.to);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: cn("min-h-11 rounded-full px-4 py-2 text-sm font-medium", active ? "bg-primary text-primary-fg" : "bg-fg/6"),
						children: l.label
					}, l.to);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			})
		]
	});
}
//#endregion
export { KitchenLayout as component };
