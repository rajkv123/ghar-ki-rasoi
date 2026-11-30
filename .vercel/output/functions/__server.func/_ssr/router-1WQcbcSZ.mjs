import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as Navigate, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, m as useRouterState, p as HeadContent, v as lazyRouteComponent, w as useRouter, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as require_jsx_runtime, n as useQuery, r as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { r as createServerFn, s as __exportAll } from "./ssr.mjs";
import { _ as todayIsoDate, g as sumMacros, i as SITE_NAME, n as SITE_EMAIL, r as SITE_LOCATION } from "./upi-B_Cos_Rj.mjs";
import { c as getCatalog, g as getWeeklyMenu, h as getPlans, l as getKitchen, s as createSsrRpc, t as cn, u as getKitchenRole } from "./utils-C_uf36nf.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { i as signOut, t as authClient } from "./client-1vAx-gM_.mjs";
import { a as hasGateSessionMarker, n as auth } from "./server-BJyxo0uW.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { a as ShoppingBag, l as Palette, n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/theme-CGCWeFDJ.js
var THEME_IDS = [
	"clay",
	"coast",
	"monsoon",
	"tandoor",
	"lotus"
];
var THEMES = [
	{
		id: "clay",
		name: "Clay Hearth",
		note: "Warm paper and terracotta"
	},
	{
		id: "coast",
		name: "Coconut Coast",
		note: "Sand and teal"
	},
	{
		id: "monsoon",
		name: "Monsoon Leaf",
		note: "Mist and forest"
	},
	{
		id: "tandoor",
		name: "Charcoal Tandoor",
		note: "Night kitchen"
	},
	{
		id: "lotus",
		name: "Lotus Paper",
		note: "Blush ink"
	}
];
var STORAGE_KEY = "trendgrove.theme";
function isThemeId(value) {
	return !!value && THEME_IDS.includes(value);
}
function readStoredTheme() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		return isThemeId(raw) ? raw : null;
	} catch {
		return null;
	}
}
function storeTheme(id) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, id);
	} catch {}
}
function applyTheme(id) {
	if (typeof document === "undefined") return;
	document.documentElement.dataset.theme = id;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/use-current-user-BYyFvsCd.js
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-1WQcbcSZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var ThemeContext = (0, import_react.createContext)({
	theme: "clay",
	setTheme: () => {}
});
function ThemeProvider({ children, initial }) {
	const [theme, setThemeState] = (0, import_react.useState)(() => isThemeId(initial) ? initial : "clay");
	(0, import_react.useEffect)(() => {
		const stored = readStoredTheme();
		if (stored) {
			setThemeState(stored);
			applyTheme(stored);
			return;
		}
		applyTheme(theme);
	}, []);
	const setTheme = (id) => {
		setThemeState(id);
		storeTheme(id);
		applyTheme(id);
	};
	const value = (0, import_react.useMemo)(() => ({
		theme,
		setTheme
	}), [theme]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value,
		children
	});
}
function useTheme() {
	return (0, import_react.useContext)(ThemeContext);
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[opacity,transform,background-color,box-shadow] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 min-h-11 px-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-fg shadow-sm hover:opacity-92",
			accent: "bg-accent text-accent-fg hover:opacity-92",
			outline: "bg-transparent text-fg shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--tg-fg)_16%,transparent)] hover:bg-surface",
			ghost: "bg-transparent text-fg hover:bg-surface",
			soft: "bg-surface text-fg shadow-[var(--tg-shadow)] hover:bg-elevated"
		},
		size: {
			default: "h-11",
			sm: "h-9 min-h-9 px-3 text-xs",
			lg: "h-12 min-h-12 px-5",
			icon: "size-11 p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		...props
	});
}
function ThemeSwitcher() {
	const { theme, setTheme } = useTheme();
	const [open, setOpen] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onClick = (e) => {
			if (!ref.current?.contains(e.target)) setOpen(false);
		};
		window.addEventListener("mousedown", onClick);
		return () => window.removeEventListener("mousedown", onClick);
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			size: "icon",
			"aria-haspopup": "listbox",
			"aria-expanded": open,
			"aria-label": "Choose theme",
			onClick: () => setOpen((v) => !v),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "size-5" })
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "listbox",
			className: "absolute right-0 z-40 mt-2 w-56 overflow-hidden rounded-lg bg-elevated p-1.5 shadow-[var(--tg-shadow)]",
			children: THEMES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "option",
				"aria-selected": theme === t.id,
				onClick: () => {
					setTheme(t.id);
					setOpen(false);
				},
				className: cn("flex w-full flex-col items-start rounded-md px-3 py-2 text-left transition-colors duration-150", theme === t.id ? "bg-primary/10 text-fg" : "hover:bg-fg/5"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium",
					children: t.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted",
					children: t.note
				})]
			}, t.id))
		})]
	});
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/** Render children only when a user is present (real session, or the disabled-auth dev user). */
function SignedIn({ children }) {
	const { user } = useCurrentUserState();
	return user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }) : null;
}
/**
* Render children only once we KNOW the visitor is signed out (`isPending` has
* cleared and there is no user). Hidden while the session is still loading.
*/
function SignedOut({ children }) {
	const { user, isPending } = useCurrentUserState();
	if (isPending || user) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var useCart = create()(persist((set, get) => ({
	lines: [],
	add: (item, qty = 1) => {
		const lines = [...get().lines];
		const idx = lines.findIndex((l) => l.item.id === item.id);
		if (idx >= 0) lines[idx] = {
			...lines[idx],
			qty: lines[idx].qty + qty
		};
		else lines.push({
			item,
			qty
		});
		set({ lines });
	},
	setQty: (id, qty) => {
		if (qty <= 0) {
			set({ lines: get().lines.filter((l) => l.item.id !== id) });
			return;
		}
		set({ lines: get().lines.map((l) => l.item.id === id ? {
			...l,
			qty
		} : l) });
	},
	remove: (id) => set({ lines: get().lines.filter((l) => l.item.id !== id) }),
	clear: () => set({ lines: [] })
}), { name: "trendgrove.cart" }));
function cartCount(lines) {
	return lines.reduce((n, l) => n + l.qty, 0);
}
function cartSubtotal(lines) {
	return lines.reduce((n, l) => n + l.item.price_paise * l.qty, 0);
}
function cartMacros(lines) {
	return sumMacros(lines.map((l) => ({
		calories: l.item.calories,
		protein_g: l.item.protein_g,
		carbs_g: l.item.carbs_g,
		fat_g: l.item.fat_g,
		qty: l.qty
	})));
}
var NAV = [
	{
		to: "/menu",
		label: "Daily board"
	},
	{
		to: "/specials",
		label: "A la carte"
	},
	{
		to: "/subscribe",
		label: "Subscribe"
	},
	{
		to: "/licence",
		label: "Licence"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const lines = useCart((s) => s.lines);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	const count = mounted ? cartCount(lines) : 0;
	const { user, isPending } = useCurrentUserState();
	const kitchenRoleQ = useQuery({
		queryKey: ["kitchen-role"],
		queryFn: () => getKitchenRole(),
		enabled: !!user
	});
	const hasKitchenAccess = Boolean(kitchenRoleQ.data?.role);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex items-center gap-2.5 text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/favicon.svg",
								alt: "",
								className: "size-10 rounded-xl shadow-sm"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg leading-none tracking-tight",
								children: SITE_NAME
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "ml-4 hidden items-center gap-1 md:flex",
							children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: item.to,
								className: cn("rounded-md px-3 py-2 text-sm transition-colors duration-150", pathname === item.to || pathname.startsWith(`${item.to}/`) ? "bg-fg/8 font-medium" : "text-muted hover:bg-fg/5 hover:text-fg"),
								children: item.label
							}, item.to)), hasKitchenAccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/kitchen",
								className: cn("rounded-md px-3 py-2 text-sm transition-colors duration-150", pathname.startsWith("/kitchen") ? "bg-fg/8 font-medium" : "text-muted hover:bg-fg/5 hover:text-fg"),
								children: "Kitchen"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSwitcher, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/cart",
									"aria-label": `Bag, ${count} items`,
									className: "relative grid size-11 place-items-center rounded-md hover:bg-fg/5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }), count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-medium tabular-nums text-primary-fg",
										children: count
									})]
								}),
								isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-24 animate-pulse rounded-full bg-fg/8" }) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden max-w-[14rem] truncate sm:block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedOut, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/login",
									search: { redirectTo: "/" },
									className: "rounded-md px-3 py-2 text-sm font-medium hover:bg-fg/5",
									children: "Sign in"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignedIn, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/account",
									className: "hidden rounded-md px-3 py-2 text-sm text-muted hover:text-fg lg:inline",
									children: "Account"
								}) })
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "no-scrollbar flex gap-1 overflow-x-auto border-t border-border px-3 py-1 md:hidden",
					children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: cn("shrink-0 rounded-full px-3 py-2 text-sm", pathname === item.to ? "bg-fg/8 font-medium" : "text-muted"),
						children: item.label
					}, item.to)), hasKitchenAccess && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/kitchen",
						className: cn("shrink-0 rounded-full px-3 py-2 text-sm", pathname.startsWith("/kitchen") ? "bg-fg/8 font-medium" : "text-muted"),
						children: "Kitchen"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-[0.16em] text-muted",
								children: "Contact Us:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl",
								children: SITE_NAME
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: ["Home kitchen · ", SITE_LOCATION]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `mailto:${SITE_EMAIL}`,
								className: "mt-1 inline-block text-sm text-muted underline-offset-4 hover:text-fg hover:underline",
								children: ["Email: ", SITE_EMAIL]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "mt-2 block text-sm font-medium underline-offset-4 hover:underline",
								children: "Contact options"
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-sm text-sm text-muted",
							children: "Food licence on display. Calories counted per plate. UPI on every order. Built to feed a thousand tables from one hearth."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/login",
							search: { role: "owner" },
							className: "text-sm text-muted underline-offset-4 hover:text-fg hover:underline",
							children: "Kitchen staff sign in"
						})
					]
				})
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var styles_default = "/assets/styles-CLC5Isca.css";
var fetchSessionUser = createServerFn({ method: "GET" }).handler(createSsrRpc("2c4985e96c199268f7f639534cb5e8e31d6b19d43286bf77416413db60ffde26"));
var Route$19 = createRootRoute({
	beforeLoad: async () => ({ sessionUser: await fetchSessionUser() }),
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: SITE_NAME },
			{
				name: "description",
				content: "Gharaunda Rasoi in Begur, Bengaluru. Daily thalis and Bihar and Uttar Pradesh a la carte specials, with calorie cards and home delivery."
			},
			{
				name: "theme-color",
				content: "#9A3B24"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Outfit:wght@400;500;600;700&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: Root
});
function Root() {
	const [queryClient] = (0, import_react.useState)(() => new QueryClient({ defaultOptions: { queries: {
		staleTime: 2e4,
		retry: 1
	} } }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		"data-theme": "clay",
		className: "antialiased",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
				client: queryClient,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ThemeProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "top-center" })] })
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$17 = () => import("./routes-JtlfL5M-.mjs");
var Route$18 = createFileRoute("/")({
	loader: async () => {
		const [kitchen, catalog, plans] = await Promise.all([
			getKitchen(),
			getCatalog(),
			getPlans()
		]);
		return {
			kitchen,
			catalog,
			plans
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./account-ChcN_W8s.mjs");
var Route$17 = createFileRoute("/account")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./cart-DcaRaeV3.mjs");
var Route$16 = createFileRoute("/cart")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./checkout-AfN42IsM.mjs");
var Route$15 = createFileRoute("/checkout")({
	loader: async () => ({ kitchen: await getKitchen() }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./contact-DGMIJ7GT.mjs");
var Route$14 = createFileRoute("/contact")({
	loader: async () => ({ kitchen: await getKitchen() }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./kitchen-BU4woER3.mjs");
var Route$13 = createFileRoute("/kitchen")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./licence-BGg2o8IZ.mjs");
var Route$12 = createFileRoute("/licence")({
	loader: async () => ({ kitchen: await getKitchen() }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./login-Bwl63oj9.mjs");
var Route$11 = createFileRoute("/login")({
	validateSearch: (search) => {
		const redirectTo = typeof search.redirectTo === "string" ? search.redirectTo : "/";
		return { redirectTo: redirectTo === "/kitchen" || /^\/orders\/\d+$/.test(redirectTo) ? redirectTo : "/" };
	},
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./menu-DcLzomCr.mjs");
var Route$10 = createFileRoute("/menu")({
	loader: async () => ({ catalog: await getCatalog() }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./orders-HL4G0Pb6.mjs");
var Route$9 = createFileRoute("/orders")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./specials-B_tar8Zn.mjs");
var Route$8 = createFileRoute("/specials")({
	loader: async () => ({ catalog: await getCatalog() }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./subscribe-BcbmxUem.mjs");
var Route$7 = createFileRoute("/subscribe")({
	loader: async () => {
		const [plans, weeklyMenu, kitchen] = await Promise.all([
			getPlans(),
			getWeeklyMenu(),
			getKitchen()
		]);
		return {
			plans,
			weeklyMenu,
			kitchen
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./admin.login-BSyZVnXN.mjs");
var Route$6 = createFileRoute("/admin/login")({
	validateSearch: (search) => ({ role: search.role === "staff" ? "staff" : "owner" }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./kitchen.index-DGHDS5dw.mjs");
var Route$5 = createFileRoute("/kitchen/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./kitchen.menu-DltU_7SI.mjs");
var Route$4 = createFileRoute("/kitchen/menu")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
todayIsoDate();
var $$splitComponentImporter$2 = () => import("./kitchen.orders-p2ZNDXaK.mjs");
var Route$3 = createFileRoute("/kitchen/orders")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./kitchen.settings-DILV-qXq.mjs");
var Route$2 = createFileRoute("/kitchen/settings")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./orders._id-CqJ2FKjL.mjs");
var Route$1 = createFileRoute("/orders/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$18.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$19
});
var AccountRoute = Route$17.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => Route$19
});
var CartRoute = Route$16.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$19
});
var CheckoutRoute = Route$15.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$19
});
var ContactRoute = Route$14.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$19
});
var KitchenRoute = Route$13.update({
	id: "/kitchen",
	path: "/kitchen",
	getParentRoute: () => Route$19
});
var LicenceRoute = Route$12.update({
	id: "/licence",
	path: "/licence",
	getParentRoute: () => Route$19
});
var LoginRoute = Route$11.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$19
});
var MenuRoute = Route$10.update({
	id: "/menu",
	path: "/menu",
	getParentRoute: () => Route$19
});
var OrdersRoute = Route$9.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => Route$19
});
var SpecialsRoute = Route$8.update({
	id: "/specials",
	path: "/specials",
	getParentRoute: () => Route$19
});
var SubscribeRoute = Route$7.update({
	id: "/subscribe",
	path: "/subscribe",
	getParentRoute: () => Route$19
});
var AdminLoginRoute = Route$6.update({
	id: "/admin/login",
	path: "/admin/login",
	getParentRoute: () => Route$19
});
var KitchenIndexRoute = Route$5.update({
	id: "/",
	path: "/",
	getParentRoute: () => KitchenRoute
});
var KitchenMenuRoute = Route$4.update({
	id: "/menu",
	path: "/menu",
	getParentRoute: () => KitchenRoute
});
var KitchenOrdersRoute = Route$3.update({
	id: "/orders",
	path: "/orders",
	getParentRoute: () => KitchenRoute
});
var KitchenSettingsRoute = Route$2.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => KitchenRoute
});
var OrdersIdRoute = Route$1.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => OrdersRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$19
});
var KitchenRouteChildren = {
	KitchenMenuRoute,
	KitchenOrdersRoute,
	KitchenSettingsRoute,
	KitchenIndexRoute
};
var KitchenRouteWithChildren = KitchenRoute._addFileChildren(KitchenRouteChildren);
var OrdersRouteChildren = { OrdersIdRoute };
var rootRouteChildren = {
	IndexRoute,
	AccountRoute,
	CartRoute,
	CheckoutRoute,
	ContactRoute,
	KitchenRoute: KitchenRouteWithChildren,
	LicenceRoute,
	LoginRoute,
	MenuRoute,
	OrdersRoute: OrdersRoute._addFileChildren(OrdersRouteChildren),
	SpecialsRoute,
	SubscribeRoute,
	AdminLoginRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$19._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { buttonVariants as _, Route$8 as a, THEMES as b, Route$12 as c, Route$18 as d, cartMacros as f, Button as g, RedirectToSignIn as h, Route$7 as i, Route$14 as l, useCart as m, Route$1 as n, Route$10 as o, cartSubtotal as p, Route$6 as r, Route$11 as s, router_exports as t, Route$15 as u, useTheme as v, isThemeId as x, useCurrentUserState as y };
