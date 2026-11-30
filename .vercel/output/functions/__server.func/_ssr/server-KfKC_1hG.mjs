import { r as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
import { _ as todayIsoDate, a as UPI_APPS, d as isoFromUnknown, g as sumMacros, o as authMiddleware, r as SITE_LOCATION } from "./upi-B_Cos_Rj.mjs";
import { i as haversineKm, n as deliveryFeePaise, o as rideMinutes } from "./geo-BS7g2HMv.mjs";
import { i as SEED_DISHES } from "./catalog-SOfiC0u6.mjs";
import { i as WEEKLY_MENU_MEALS, n as WEEKLY_MENU_CATEGORIES, r as WEEKLY_MENU_DAYS } from "./weekly-menu-CUws0fZr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/server-KfKC_1hG.js
var databaseUrl = (typeof process !== "undefined" ? process.env.DATABASE_URL : void 0)?.trim() || void 0;
/**
* Init state lives on globalThis as a promise so dev HMR reuses one pool.
* A failed init clears its slot so the next call retries.
*/
var globalRef = globalThis;
/**
* Result-type parity: Postgres sends every value as text plus a type OID — the
* JS value is the driver's parsing choice. Normalize values to keep server
* function results JSON-safe:
*   int8/bigint (incl. count(*)) -> number (past 2^53 loses precision — cast
*                                   `::text` if you ever need huge integers)
*   date                         -> 'YYYY-MM-DD' string
*   interval                     -> Postgres interval text
* numeric already comes back as a string on both (arbitrary precision).
*/
var OID_INT8 = 20;
var OID_DATE = 1082;
var OID_INTERVAL = 1186;
var identity = (v) => v;
/** Wrap a query runner in the tagged-template + `.query()` `Sql` surface. */
function toSql(run) {
	const sql = (async (strings, ...values) => {
		let text = strings[0];
		for (let i = 0; i < values.length; i += 1) text += `$${i + 1}${strings[i + 1]}`;
		return run(text, values);
	});
	sql.query = (text, params = []) => run(text, params);
	return sql;
}
function createPostgresSql() {
	globalRef.__pgSqlPromise__ ??= (async () => {
		if (!databaseUrl) throw new Error("DATABASE_URL is required. Configure the PostgreSQL connection string in the server environment.");
		const { Pool, types } = await import("../_libs/pg.mjs").then((n) => n.n);
		types.setTypeParser(OID_INT8, Number);
		types.setTypeParser(OID_DATE, identity);
		types.setTypeParser(OID_INTERVAL, identity);
		const pool = new Pool({ connectionString: databaseUrl });
		return toSql(async (text, params) => {
			return (await pool.query(text, params)).rows;
		});
	})().catch((err) => {
		globalRef.__pgSqlPromise__ = void 0;
		throw err;
	});
	return globalRef.__pgSqlPromise__;
}
var sqlPromise = null;
async function createSql() {
	if (typeof window !== "undefined") throw new Error("@/lib/db is server-only — call getSql() from a createServerFn handler or a server route loader, never from client code.");
	return createPostgresSql();
}
/**
* Get the shared, **server-only** PostgreSQL client. Memoized — safe to call per
* request. Schema is applied by `npm run db:migrate` during builds.
*/
function getSql() {
	sqlPromise ??= createSql().catch((err) => {
		sqlPromise = null;
		throw err;
	});
	return sqlPromise;
}
var STAFF_ROLES = /* @__PURE__ */ new Set(["owner", "staff"]);
var SUBSCRIPTION_STATUSES = /* @__PURE__ */ new Set([
	"pending_payment",
	"active",
	"paused",
	"expired",
	"cancelled"
]);
function asBool(value) {
	return value === true || value === "t" || value === "true" || value === 1;
}
function asNum(value, fallback = 0) {
	const n = typeof value === "number" ? value : Number(value);
	return Number.isFinite(n) ? n : fallback;
}
function isIsoDate(value) {
	if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const date = /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`);
	return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function requireIsoDate(value, label) {
	if (!isIsoDate(value)) throw new Error(`Choose a valid ${label}`);
}
function requirePositiveInteger(value, label) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) throw new Error(`Choose a valid ${label}`);
}
function subscriptionStatus(value) {
	if (typeof value !== "string" || !SUBSCRIPTION_STATUSES.has(value)) throw new Error("Subscription has an unsupported status");
	return value;
}
function mapItem(row) {
	return {
		id: asNum(row.id),
		name: String(row.name),
		description: String(row.description),
		state_origin: String(row.state_origin),
		flavor: String(row.flavor),
		category: String(row.category),
		meal_slot: String(row.meal_slot),
		price_paise: asNum(row.price_paise),
		calories: asNum(row.calories),
		protein_g: asNum(row.protein_g),
		carbs_g: asNum(row.carbs_g),
		fat_g: asNum(row.fat_g),
		is_veg: asBool(row.is_veg),
		spice_level: asNum(row.spice_level),
		image_url: String(row.image_url),
		is_available: asBool(row.is_available),
		available_date: row.available_date ? String(row.available_date).slice(0, 10) : null,
		is_weekly_special: asBool(row.is_weekly_special),
		is_alacarte: asBool(row.is_alacarte),
		sort_order: asNum(row.sort_order)
	};
}
function mapPlan(row) {
	return {
		id: asNum(row.id),
		slug: String(row.slug),
		name: String(row.name),
		description: String(row.description),
		meals_per_week: asNum(row.meals_per_week),
		price_paise: asNum(row.price_paise),
		per_meal_price_paise: asNum(row.per_meal_price_paise),
		calories_per_day: asNum(row.calories_per_day),
		serves: asNum(row.serves, 1),
		perks: String(row.perks),
		is_active: asBool(row.is_active)
	};
}
function mapKitchen(row) {
	return {
		kitchen_name: String(row.kitchen_name),
		tagline: String(row.tagline),
		address_line: String(row.address_line),
		city: String(row.city),
		pincode: String(row.pincode),
		lat: asNum(row.lat),
		lng: asNum(row.lng),
		phone: String(row.phone),
		upi_vpa: String(row.upi_vpa),
		upi_name: String(row.upi_name),
		subscription_upi_vpa: String(row.subscription_upi_vpa),
		subscription_upi_name: String(row.subscription_upi_name),
		licence_number: String(row.licence_number),
		licence_type: String(row.licence_type),
		licence_authority: String(row.licence_authority),
		licence_valid_from: String(row.licence_valid_from),
		licence_valid_until: String(row.licence_valid_until),
		licence_image_url: row.licence_image_url ? String(row.licence_image_url) : null,
		avg_prep_minutes: asNum(row.avg_prep_minutes, 35),
		delivery_radius_km: asNum(row.delivery_radius_km, 12),
		default_theme: String(row.default_theme ?? "clay"),
		about: String(row.about)
	};
}
function mapProfile(row) {
	return {
		user_id: String(row.user_id),
		display_name: row.display_name ? String(row.display_name) : null,
		phone: row.phone ? String(row.phone) : null,
		address_line: row.address_line ? String(row.address_line) : null,
		area: row.area ? String(row.area) : null,
		city: row.city ? String(row.city) : null,
		pincode: row.pincode ? String(row.pincode) : null,
		lat: row.lat == null ? null : asNum(row.lat),
		lng: row.lng == null ? null : asNum(row.lng),
		theme: row.theme ? String(row.theme) : null
	};
}
function mapOrderItem(row) {
	return {
		id: asNum(row.id),
		order_id: asNum(row.order_id),
		menu_item_id: row.menu_item_id == null ? null : asNum(row.menu_item_id),
		name: String(row.name),
		qty: asNum(row.qty),
		unit_price_paise: asNum(row.unit_price_paise),
		calories: asNum(row.calories),
		protein_g: asNum(row.protein_g),
		carbs_g: asNum(row.carbs_g),
		fat_g: asNum(row.fat_g),
		image_url: String(row.image_url),
		is_veg: asBool(row.is_veg)
	};
}
function mapOrder(row, items) {
	return {
		id: asNum(row.id),
		user_id: String(row.user_id),
		status: String(row.status),
		subtotal_paise: asNum(row.subtotal_paise),
		delivery_fee_paise: asNum(row.delivery_fee_paise),
		discount_paise: asNum(row.discount_paise),
		total_paise: asNum(row.total_paise),
		total_calories: asNum(row.total_calories),
		total_protein_g: asNum(row.total_protein_g),
		total_carbs_g: asNum(row.total_carbs_g),
		total_fat_g: asNum(row.total_fat_g),
		delivery_name: String(row.delivery_name),
		delivery_phone: String(row.delivery_phone),
		delivery_address: String(row.delivery_address),
		delivery_area: String(row.delivery_area),
		delivery_lat: asNum(row.delivery_lat),
		delivery_lng: asNum(row.delivery_lng),
		distance_km: asNum(row.distance_km),
		eta_minutes: asNum(row.eta_minutes),
		payment_method: String(row.payment_method),
		upi_provider: row.upi_provider ? String(row.upi_provider) : null,
		payment_ref: row.payment_ref ? String(row.payment_ref) : null,
		paid_at: isoFromUnknown(row.paid_at),
		preparing_at: isoFromUnknown(row.preparing_at),
		dispatched_at: isoFromUnknown(row.dispatched_at),
		delivered_at: isoFromUnknown(row.delivered_at),
		notes: row.notes ? String(row.notes) : null,
		created_at: isoFromUnknown(row.created_at) ?? (/* @__PURE__ */ new Date()).toISOString(),
		items
	};
}
var seedPromise = null;
async function ensureSeeded() {
	if (!seedPromise) seedPromise = (async () => {
		const sql = await getSql();
		if (((await sql.query("select count(*)::int as n from menu_items"))[0]?.n ?? 0) > 0) return;
		const today = todayIsoDate();
		for (const dish of SEED_DISHES) await sql.query(`insert into menu_items (
            name, description, state_origin, flavor, category, meal_slot,
            price_paise, calories, protein_g, carbs_g, fat_g, is_veg, spice_level,
            image_url, is_available, available_date, is_weekly_special, is_alacarte, sort_order
          ) values (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,true,$15,$16,$17,$18
          )`, [
			dish.name,
			dish.description,
			dish.state_origin,
			dish.flavor,
			dish.category,
			dish.meal_slot,
			dish.price_paise,
			dish.calories,
			dish.protein_g,
			dish.carbs_g,
			dish.fat_g,
			dish.is_veg,
			dish.spice_level,
			dish.image_url,
			dish.daily ? today : null,
			dish.is_weekly_special,
			dish.is_alacarte,
			dish.sort_order
		]);
	})().catch((err) => {
		seedPromise = null;
		throw err;
	});
	await seedPromise;
}
async function loadKitchen() {
	const rows = await (await getSql()).query("select * from kitchen_settings where id = 1");
	if (!rows[0]) throw new Error("Kitchen is not configured");
	return mapKitchen(rows[0]);
}
async function staffRole(userId) {
	return (await (await getSql()).query("select role from kitchen_staff where user_id = $1", [userId]))[0]?.role ?? null;
}
async function requireStaff(userId) {
	const role = await staffRole(userId);
	if (!role || !STAFF_ROLES.has(role)) throw new Error("Kitchen access only");
	return role;
}
async function ordersWithItems(orderRows) {
	if (orderRows.length === 0) return [];
	const sql = await getSql();
	const ids = orderRows.map((r) => asNum(r.id));
	const placeholders = ids.map((_, i) => `$${i + 1}`).join(",");
	const itemRows = await sql.query(`select * from order_items where order_id in (${placeholders}) order by id`, ids);
	const byOrder = /* @__PURE__ */ new Map();
	for (const row of itemRows) {
		const item = mapOrderItem(row);
		const list = byOrder.get(item.order_id) ?? [];
		list.push(item);
		byOrder.set(item.order_id, list);
	}
	return orderRows.map((row) => mapOrder(row, byOrder.get(asNum(row.id)) ?? []));
}
var getKitchen_createServerFn_handler = createServerRpc({
	id: "a17f9bbe0fab3c91f6c4465d642c55e7e3c130d3431a2b31f935e1303a0150c8",
	name: "getKitchen",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getKitchen.__executeServer(opts));
var getKitchen = createServerFn({ method: "GET" }).handler(getKitchen_createServerFn_handler, async () => {
	await ensureSeeded();
	return loadKitchen();
});
var getCatalog_createServerFn_handler = createServerRpc({
	id: "be4e7585c42ce9b21e94761e268b5b28f20644929e1cbc0630d7a728fa22f835",
	name: "getCatalog",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getCatalog.__executeServer(opts));
var getCatalog = createServerFn({ method: "GET" }).handler(getCatalog_createServerFn_handler, async () => {
	await ensureSeeded();
	const sql = await getSql();
	const today = todayIsoDate();
	return (await sql.query(`select * from menu_items
     where is_available = true
       and (available_date is null or available_date = $1 or is_weekly_special = true)
     order by sort_order, id`, [today])).map(mapItem);
});
var getPlans_createServerFn_handler = createServerRpc({
	id: "4a46501b6b983fd9aa411d6d5755d6b65d65286a16ccd7d2b6f53eea7cb74217",
	name: "getPlans",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getPlans.__executeServer(opts));
var getPlans = createServerFn({ method: "GET" }).handler(getPlans_createServerFn_handler, async () => {
	return (await (await getSql()).query("select * from subscription_plans where is_active = true order by price_paise")).map(mapPlan);
});
var getKitchenRole_createServerFn_handler = createServerRpc({
	id: "26c01c8358f60a80ec4a739a6aa1cf6a57c0f0877c9517a9935bfaf5efb04ca7",
	name: "getKitchenRole",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getKitchenRole.__executeServer(opts));
var getKitchenRole = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getKitchenRole_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	const role = await staffRole(context.userId);
	const count = await sql.query("select count(*)::int as n from kitchen_staff");
	return {
		role: role ?? null,
		canClaim: (count[0]?.n ?? 0) === 0
	};
});
var claimKitchen_createServerFn_handler = createServerRpc({
	id: "9206fe582ed2d90a260ef3da8564014b3ff68dc9a9968179d5a6441b495104bd",
	name: "claimKitchen",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => claimKitchen.__executeServer(opts));
var claimKitchen = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(claimKitchen_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	if (((await sql.query("select count(*)::int as n from kitchen_staff"))[0]?.n ?? 0) > 0) {
		const existing = await staffRole(context.userId);
		if (!existing) throw new Error("This kitchen already has an owner");
		return { role: existing };
	}
	await sql.query("insert into kitchen_staff (user_id, role) values ($1, 'owner')", [context.userId]);
	return { role: "owner" };
});
var getMyProfile_createServerFn_handler = createServerRpc({
	id: "7ae905db5186ee33b47f45131940fa91c3fabe4e85ac2e0b99599f9d50cfb4d3",
	name: "getMyProfile",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getMyProfile.__executeServer(opts));
var getMyProfile = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMyProfile_createServerFn_handler, async ({ context }) => {
	const rows = await (await getSql()).query("select * from profiles where user_id = $1", [context.userId]);
	return rows[0] ? mapProfile(rows[0]) : null;
});
var saveMyProfile_createServerFn_handler = createServerRpc({
	id: "ca25774a0280f92ac11b43f4572a81dae96e7e12a75dda7254d0e655e9a83bea",
	name: "saveMyProfile",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveMyProfile.__executeServer(opts));
var saveMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(saveMyProfile_createServerFn_handler, async ({ context, data }) => {
	await (await getSql()).query(`insert into profiles (
        user_id, display_name, phone, address_line, area, city, pincode, lat, lng, theme, updated_at
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,now())
      on conflict (user_id) do update set
        display_name = excluded.display_name,
        phone = excluded.phone,
        address_line = excluded.address_line,
        area = excluded.area,
        city = excluded.city,
        pincode = excluded.pincode,
        lat = excluded.lat,
        lng = excluded.lng,
        theme = excluded.theme,
        updated_at = now()`, [
		context.userId,
		data.display_name.trim(),
		data.phone.trim(),
		data.address_line.trim(),
		data.area.trim(),
		data.city.trim(),
		data.pincode.trim(),
		data.lat,
		data.lng,
		data.theme
	]);
	return { ok: true };
});
var getMySubscription_createServerFn_handler = createServerRpc({
	id: "35d2ad9ee34212209c8448b4972d7ec368821f737f718b04ee023e71c2911dbe",
	name: "getMySubscription",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getMySubscription.__executeServer(opts));
var getMySubscription = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMySubscription_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	await sql.query(`update subscriptions
       set end_date = end_date + greatest(
             0,
             least(current_date, pause_to) - greatest(pause_from, start_date) + 1
           ),
           renews_at = (
             end_date + greatest(
               0,
               least(current_date, pause_to) - greatest(pause_from, start_date) + 1
             )
           )::timestamptz,
           status = 'active',
           pause_from = null,
           pause_to = null
       where user_id = $1 and status in ('active', 'paused')
         and pause_from is not null and pause_to < current_date`, [context.userId]);
	await sql.query(`update subscriptions set status = 'paused'
       where user_id = $1 and status = 'active'
         and pause_from <= current_date and pause_to >= current_date`, [context.userId]);
	await sql.query(`update subscriptions set status = 'expired'
       where user_id = $1 and status = 'active' and end_date < current_date`, [context.userId]);
	const rows = await sql.query(`select s.*, p.slug as plan_slug from subscriptions s
       join subscription_plans p on p.id = s.plan_id
       where s.user_id = $1 and s.status in ('active', 'pending_payment', 'paused')
       order by case
         when s.status = 'active' then 0
         when s.status = 'pending_payment' then 1
         else 2
       end, s.id desc limit 1`, [context.userId]);
	if (!rows[0]) return null;
	const planRows = await sql.query("select * from subscription_plans where id = $1", [rows[0].plan_id]);
	return {
		id: asNum(rows[0].id),
		user_id: String(rows[0].user_id),
		plan_id: asNum(rows[0].plan_id),
		status: subscriptionStatus(rows[0].status),
		started_at: isoFromUnknown(rows[0].started_at) ?? "",
		renews_at: isoFromUnknown(rows[0].renews_at) ?? "",
		start_date: String(rows[0].start_date).slice(0, 10),
		end_date: String(rows[0].end_date).slice(0, 10),
		pause_from: rows[0].pause_from ? String(rows[0].pause_from).slice(0, 10) : null,
		pause_to: rows[0].pause_to ? String(rows[0].pause_to).slice(0, 10) : null,
		last_paid_at: isoFromUnknown(rows[0].last_paid_at),
		payment_ref: rows[0].payment_ref ? String(rows[0].payment_ref) : null,
		plan: planRows[0] ? mapPlan(planRows[0]) : null
	};
});
var createPendingSubscription_createServerFn_handler = createServerRpc({
	id: "389b5556e5e98cdc0fea94b16a287e98099824c56ce99119272e738720db7d9a",
	name: "createPendingSubscription",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => createPendingSubscription.__executeServer(opts));
var createPendingSubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((planId) => {
	requirePositiveInteger(planId, "subscription plan");
	return planId;
}).handler(createPendingSubscription_createServerFn_handler, async ({ context, data: planId }) => {
	const sql = await getSql();
	const plans = await sql.query("select * from subscription_plans where id = $1 and is_active = true", [planId]);
	if (!plans[0]) throw new Error("Plan not found");
	const slug = String(plans[0].slug);
	if (slug.startsWith("veg-") || slug.startsWith("non-veg-")) {
		const settings = await sql.query("select veg_available, non_veg_available from weekly_menu_settings where id = 1");
		if (!(slug.startsWith("veg-") ? asBool(settings[0]?.veg_available) : asBool(settings[0]?.non_veg_available))) throw new Error("This menu is currently unavailable for subscriptions");
	}
	await sql.query(`update subscriptions
       set status = 'cancelled', cancelled_at = now()
       where user_id = $1 and status = 'pending_payment'`, [context.userId]);
	const id = (await sql.query(`insert into subscriptions (user_id, plan_id, status, renews_at)
       values ($1,$2,'pending_payment',now() + interval '30 days') returning id`, [context.userId, planId]))[0]?.id;
	if (!id) throw new Error("Could not create subscription");
	return { id };
});
var submitSubscriptionPayment_createServerFn_handler = createServerRpc({
	id: "43fbe77e2312d27f98f9bd27382f763c061994b52bab441266f353fa99364101",
	name: "submitSubscriptionPayment",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => submitSubscriptionPayment.__executeServer(opts));
var submitSubscriptionPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Enter payment details");
	requirePositiveInteger(data.subscriptionId, "subscription");
	if (typeof data.payment_ref !== "string") throw new Error("Enter a valid UPI reference / UTR");
	if (data.upi_provider != null && !UPI_APPS.some((app) => app.id === data.upi_provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(submitSubscriptionPayment_createServerFn_handler, async ({ context, data }) => {
	const ref = data.payment_ref.trim();
	if (ref.length < 6 || ref.length > 100) throw new Error("Enter a valid UPI reference / UTR");
	if (!(await (await getSql()).query(`update subscriptions
       set payment_ref = $1, payment_submitted_at = now(),
           upi_provider = coalesce($2, upi_provider)
       where id = $3 and user_id = $4 and status = 'pending_payment'
       returning id`, [
		ref,
		data.upi_provider ?? null,
		data.subscriptionId,
		context.userId
	]))[0]) throw new Error("Subscription is not waiting for payment");
	return { ok: true };
});
var saveSubscriptionUpiProvider_createServerFn_handler = createServerRpc({
	id: "1955a34472561be1be08ab22b933f011477d6e7a3d7a202cddf9bffe4bc52248",
	name: "saveSubscriptionUpiProvider",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveSubscriptionUpiProvider.__executeServer(opts));
var saveSubscriptionUpiProvider = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose a UPI app");
	requirePositiveInteger(data.subscriptionId, "subscription");
	if (typeof data.provider !== "string" || !UPI_APPS.some((app) => app.id === data.provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(saveSubscriptionUpiProvider_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql()).query(`update subscriptions
       set upi_provider = $1
       where id = $2 and user_id = $3 and status = 'pending_payment'
         and payment_ref is null
       returning id`, [
		data.provider,
		data.subscriptionId,
		context.userId
	]))[0]) throw new Error("Subscription is not waiting for payment");
	return { ok: true };
});
var listPendingSubscriptionPayments_createServerFn_handler = createServerRpc({
	id: "d2a3be596b8c04959833624108b4e2c64e18d1bef772c1bd359016921f7d7220",
	name: "listPendingSubscriptionPayments",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => listPendingSubscriptionPayments.__executeServer(opts));
var listPendingSubscriptionPayments = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listPendingSubscriptionPayments_createServerFn_handler, async ({ context }) => {
	await requireStaff(context.userId);
	return (await (await getSql()).query(`select s.id, s.user_id, s.payment_ref, s.payment_submitted_at, s.upi_provider,
              p.name as plan_name, p.price_paise, pr.display_name, pr.phone
       from subscriptions s
       join subscription_plans p on p.id = s.plan_id
       left join profiles pr on pr.user_id = s.user_id
       where s.status = 'pending_payment' and s.payment_ref is not null
       order by s.payment_submitted_at desc`)).map((row) => ({
		id: asNum(row.id),
		user_id: String(row.user_id),
		display_name: row.display_name ? String(row.display_name) : null,
		phone: row.phone ? String(row.phone) : null,
		upi_provider: row.upi_provider ? String(row.upi_provider) : null,
		payment_ref: String(row.payment_ref),
		payment_submitted_at: isoFromUnknown(row.payment_submitted_at),
		plan_name: String(row.plan_name),
		price_paise: asNum(row.price_paise)
	}));
});
var confirmSubscriptionPayment_createServerFn_handler = createServerRpc({
	id: "01e68c7e57b1034eb92808f73f88523ebd28bb1b7b4346771eb8d7b25200b4ef",
	name: "confirmSubscriptionPayment",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => confirmSubscriptionPayment.__executeServer(opts));
var confirmSubscriptionPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((subscriptionId) => {
	requirePositiveInteger(subscriptionId, "subscription");
	return subscriptionId;
}).handler(confirmSubscriptionPayment_createServerFn_handler, async ({ context, data: subscriptionId }) => {
	await requireStaff(context.userId);
	if (!(await (await getSql()).query(`with target as (
         select user_id from subscriptions
         where id = $1 and status = 'pending_payment' and payment_ref is not null
       ), cancelled as (
         update subscriptions set status = 'cancelled', cancelled_at = now()
         where user_id = (select user_id from target) and status in ('active', 'paused')
       )
       update subscriptions
       set status = 'active', started_at = now(),
           renews_at = now() + interval '30 days',
           start_date = current_date, end_date = current_date + 30,
           pause_from = null, pause_to = null, last_paid_at = now()
       where id = $1 and status = 'pending_payment' and payment_ref is not null
       returning user_id`, [subscriptionId]))[0]) throw new Error("Subscription payment is no longer pending");
	return { ok: true };
});
var cancelMySubscription_createServerFn_handler = createServerRpc({
	id: "e47c2f91c21a1818e6c197845ae3ed953c918556621e2c0502736eb9cba2c9f0",
	name: "cancelMySubscription",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => cancelMySubscription.__executeServer(opts));
var cancelMySubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((subscriptionId) => {
	requirePositiveInteger(subscriptionId, "subscription");
	return subscriptionId;
}).handler(cancelMySubscription_createServerFn_handler, async ({ context, data: subscriptionId }) => {
	if (!(await (await getSql()).query(`update subscriptions
       set status = 'cancelled', cancelled_at = now()
       where id = $1 and user_id = $2
         and status in ('pending_payment', 'active', 'paused')
       returning id`, [subscriptionId, context.userId]))[0]) throw new Error("This subscription can no longer be cancelled");
	return { ok: true };
});
var saveMySubscriptionDates_createServerFn_handler = createServerRpc({
	id: "22b60f7a6642565a9af64730b2b70a8cb59313093b0256762073ea94aa5ca8f2",
	name: "saveMySubscriptionDates",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveMySubscriptionDates.__executeServer(opts));
var saveMySubscriptionDates = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose subscription dates");
	return data;
}).handler(saveMySubscriptionDates_createServerFn_handler, async ({ context, data }) => {
	requireIsoDate(data.start_date, "start date");
	requireIsoDate(data.end_date, "end date");
	if (data.start_date > data.end_date) throw new Error("The end date must be on or after the start date");
	if (!(await (await getSql()).query(`update subscriptions
       set start_date = $1::date, end_date = $2::date,
           renews_at = $2::date::timestamptz
       where user_id = $3 and status in ('active', 'paused')
         and $1::date <= current_date and $2::date >= current_date
         and (pause_from is null or pause_from >= $1::date)
         and (pause_to is null or pause_to <= $2::date)
       returning id`, [
		data.start_date,
		data.end_date,
		context.userId
	]))[0]) throw new Error("Dates must include today and keep any scheduled pause within the subscription period");
	return { ok: true };
});
var scheduleSubscriptionPause_createServerFn_handler = createServerRpc({
	id: "60dc8f463f33aac300c6313ed01328f07e60aae9665cb03ca3eb35b46731742e",
	name: "scheduleSubscriptionPause",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => scheduleSubscriptionPause.__executeServer(opts));
var scheduleSubscriptionPause = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose pause dates");
	return data;
}).handler(scheduleSubscriptionPause_createServerFn_handler, async ({ context, data }) => {
	requireIsoDate(data.pause_from, "pause start date");
	requireIsoDate(data.pause_to, "pause end date");
	if (data.pause_from > data.pause_to) throw new Error("The pause end date must be on or after the pause start date");
	if (!(await (await getSql()).query(`update subscriptions
       set pause_from = $1::date, pause_to = $2::date,
           status = case
             when $1::date <= current_date and $2::date >= current_date then 'paused'
             else 'active'
           end
       where user_id = $3 and status = 'active'
         and $1::date >= current_date
         and $1::date >= start_date and $2::date <= end_date
       returning id`, [
		data.pause_from,
		data.pause_to,
		context.userId
	]))[0]) throw new Error("Pause dates must be today or later and fall within your subscription dates");
	return { ok: true };
});
var resumeSubscription_createServerFn_handler = createServerRpc({
	id: "efb6f57efdde3e68b44f3ddec34d4746f5e8dce7aa63a7715d7fae45bb498729",
	name: "resumeSubscription",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => resumeSubscription.__executeServer(opts));
var resumeSubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(resumeSubscription_createServerFn_handler, async ({ context }) => {
	if (!(await (await getSql()).query(`update subscriptions
       set end_date = end_date + case
             when pause_from is null then 0
             else greatest(
               0,
               least(current_date, pause_to) - greatest(pause_from, start_date) + 1
             )
           end,
           renews_at = (
             end_date + case
               when pause_from is null then 0
               else greatest(
                 0,
                 least(current_date, pause_to) - greatest(pause_from, start_date) + 1
               )
             end
           )::timestamptz,
           status = 'active', pause_from = null, pause_to = null
       where user_id = $1 and status in ('active', 'paused')
         and (status = 'paused' or pause_from is not null)
       returning id`, [context.userId]))[0]) throw new Error("There is no paused or scheduled subscription to resume");
	return { ok: true };
});
var placeOrder_createServerFn_handler = createServerRpc({
	id: "0e6f1085460dbfcbede32b16c0d4b2dfbb7b110f4a9649b79a34d8788d8e6689",
	name: "placeOrder",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => placeOrder.__executeServer(opts));
var placeOrder = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(placeOrder_createServerFn_handler, async ({ context, data }) => {
	if (!data.lines.length) throw new Error("Your bag is empty");
	if (!data.delivery_name.trim() || !data.delivery_phone.trim()) throw new Error("Name and phone are required");
	const kitchen = await loadKitchen();
	const distance = haversineKm({
		lat: kitchen.lat,
		lng: kitchen.lng
	}, {
		lat: data.delivery_lat,
		lng: data.delivery_lng
	});
	if (distance > kitchen.delivery_radius_km + .4) throw new Error(`We ride ${kitchen.delivery_radius_km} km from the ${SITE_LOCATION} home kitchen. This pin is ${distance.toFixed(1)} km.`);
	const sql = await getSql();
	const ids = data.lines.map((l) => l.menuItemId);
	const placeholders = ids.map((_, i) => `$${i + 1}`).join(",");
	const menuRows = await sql.query(`select * from menu_items where id in (${placeholders})`, ids);
	const byId = new Map(menuRows.map((r) => [asNum(r.id), mapItem(r)]));
	const resolved = data.lines.map((line) => {
		const item = byId.get(line.menuItemId);
		if (!item || !item.is_available) throw new Error("A dish on your bag is no longer on the board");
		return {
			item,
			qty: Math.min(20, Math.max(1, Math.round(line.qty)))
		};
	});
	const subtotal = resolved.reduce((n, l) => n + l.item.price_paise * l.qty, 0);
	const macros = sumMacros(resolved.map((l) => ({
		calories: l.item.calories,
		protein_g: l.item.protein_g,
		carbs_g: l.item.carbs_g,
		fat_g: l.item.fat_g,
		qty: l.qty
	})));
	const discount = ((await sql.query("select count(*)::int as n from subscriptions where user_id = $1 and status = 'active'", [context.userId]))[0]?.n ?? 0) > 0 ? Math.round(subtotal * .1) : 0;
	const delivery = deliveryFeePaise(distance);
	const total = Math.max(0, subtotal + delivery - discount);
	const eta = kitchen.avg_prep_minutes + rideMinutes(distance);
	const orderRows = await sql.query(`insert into orders (
        user_id, status, subtotal_paise, delivery_fee_paise, discount_paise, total_paise,
        total_calories, total_protein_g, total_carbs_g, total_fat_g,
        delivery_name, delivery_phone, delivery_address, delivery_area,
        delivery_lat, delivery_lng, distance_km, eta_minutes, payment_method, notes
      ) values (
        $1,'pending_payment',$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19
      ) returning *`, [
		context.userId,
		subtotal,
		delivery,
		discount,
		total,
		macros.calories,
		macros.protein_g,
		macros.carbs_g,
		macros.fat_g,
		data.delivery_name.trim(),
		data.delivery_phone.trim(),
		data.delivery_address.trim(),
		data.delivery_area.trim(),
		data.delivery_lat,
		data.delivery_lng,
		Math.round(distance * 10) / 10,
		eta,
		data.payment_method,
		data.notes?.trim() || null
	]);
	const orderId = asNum(orderRows[0]?.id);
	for (const line of resolved) await sql.query(`insert into order_items (
          order_id, menu_item_id, name, qty, unit_price_paise, calories, protein_g, carbs_g, fat_g, image_url, is_veg
        ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`, [
		orderId,
		line.item.id,
		line.item.name,
		line.qty,
		line.item.price_paise,
		line.item.calories,
		line.item.protein_g,
		line.item.carbs_g,
		line.item.fat_g,
		line.item.image_url,
		line.item.is_veg
	]);
	const [order] = await ordersWithItems(orderRows);
	return order;
});
var submitUpiRef_createServerFn_handler = createServerRpc({
	id: "9f989362a0ad03bd732408592cc4a034c2acc2aad424e81c2fd61ad914351fbb",
	name: "submitUpiRef",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => submitUpiRef.__executeServer(opts));
var submitUpiRef = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Enter payment details");
	if (!Number.isSafeInteger(data.orderId) || data.orderId <= 0) throw new Error("Invalid order");
	if (typeof data.payment_ref !== "string") throw new Error("Enter a valid UPI reference / UTR");
	if (data.upi_provider != null && !UPI_APPS.some((app) => app.id === data.upi_provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(submitUpiRef_createServerFn_handler, async ({ context, data }) => {
	const ref = data.payment_ref.trim();
	if (ref.length < 6 || ref.length > 100) throw new Error("Enter a valid UPI reference / UTR");
	if (!(await (await getSql()).query(`update orders
       set payment_ref = $1, upi_provider = coalesce($2, upi_provider)
      where id = $3 and user_id = $4 and status = 'pending_payment'
       returning *`, [
		ref,
		data.upi_provider ?? null,
		data.orderId,
		context.userId
	]))[0]) throw new Error("Order is not waiting for payment");
	return { ok: true };
});
var saveOrderUpiProvider_createServerFn_handler = createServerRpc({
	id: "d2ffcb6ef465e38d4e42e72078eb242051232c26d91996d7cddecf08a548f89d",
	name: "saveOrderUpiProvider",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveOrderUpiProvider.__executeServer(opts));
var saveOrderUpiProvider = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose a UPI app");
	if (!Number.isSafeInteger(data.orderId) || data.orderId <= 0) throw new Error("Invalid order");
	if (typeof data.provider !== "string" || !UPI_APPS.some((app) => app.id === data.provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(saveOrderUpiProvider_createServerFn_handler, async ({ context, data }) => {
	if (!(await (await getSql()).query(`update orders
       set upi_provider = $1
       where id = $2 and user_id = $3 and status = 'pending_payment'
         and payment_ref is null
       returning id`, [
		data.provider,
		data.orderId,
		context.userId
	]))[0]) throw new Error("Order is not waiting for payment");
	return { ok: true };
});
var confirmOrderPayment_createServerFn_handler = createServerRpc({
	id: "1303a99bdb53dd4b16af0d4b02cfab8d1a1579f6f2488e379ea498f6229204a2",
	name: "confirmOrderPayment",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => confirmOrderPayment.__executeServer(opts));
var confirmOrderPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((orderId) => orderId).handler(confirmOrderPayment_createServerFn_handler, async ({ context, data: orderId }) => {
	await requireStaff(context.userId);
	if (!(await (await getSql()).query(`update orders
       set status = 'paid', paid_at = now()
       where id = $1 and status = 'pending_payment' and payment_ref is not null
       returning id`, [orderId]))[0]) throw new Error("Order has no payment reference awaiting verification");
	return { ok: true };
});
var listMyOrders_createServerFn_handler = createServerRpc({
	id: "efe4f43321c99a062bc2fd37affd27e8017b384990d7e98d9b54e7c3f96d8bdf",
	name: "listMyOrders",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => listMyOrders.__executeServer(opts));
var listMyOrders = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listMyOrders_createServerFn_handler, async ({ context }) => {
	return ordersWithItems(await (await getSql()).query("select * from orders where user_id = $1 order by id desc limit 50", [context.userId]));
});
var getMyOrder_createServerFn_handler = createServerRpc({
	id: "581d234b321046908421d3231875f3fb9a44ddcb78dc0976810ceef7f18dec28",
	name: "getMyOrder",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getMyOrder.__executeServer(opts));
var getMyOrder = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((orderId) => orderId).handler(getMyOrder_createServerFn_handler, async ({ context, data: orderId }) => {
	const sql = await getSql();
	const rows = await staffRole(context.userId) ? await sql.query("select * from orders where id = $1", [orderId]) : await sql.query("select * from orders where id = $1 and user_id = $2", [orderId, context.userId]);
	if (!rows[0]) throw new Error("Order not found");
	const [order] = await ordersWithItems(rows);
	return {
		order,
		kitchen: await loadKitchen()
	};
});
var getKitchenStats_createServerFn_handler = createServerRpc({
	id: "706a008836fe465bab12b9e3555a51a600419d47b750bd9d38d45f6d2049fd34",
	name: "getKitchenStats",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getKitchenStats.__executeServer(opts));
var getKitchenStats = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getKitchenStats_createServerFn_handler, async ({ context }) => {
	await requireStaff(context.userId);
	const sql = await getSql();
	const today = todayIsoDate();
	const [ordersToday] = await sql.query("select count(*)::int as n from orders where created_at::date = $1", [today]);
	const [pending] = await sql.query(`select count(*)::int as n from orders
       where status in ('paid','preparing','out_for_delivery')`);
	const [subs] = await sql.query("select count(*)::int as n from subscriptions where status = 'active'");
	const [rev] = await sql.query(`select coalesce(sum(total_paise),0)::int as n from orders
       where created_at::date = $1 and status <> 'cancelled' and status <> 'pending_payment'`, [today]);
	const [live] = await sql.query("select count(*)::int as n from menu_items where is_available = true");
	return {
		ordersToday: ordersToday?.n ?? 0,
		pendingKitchen: pending?.n ?? 0,
		activeSubscribers: subs?.n ?? 0,
		revenueTodayPaise: rev?.n ?? 0,
		liveMenu: live?.n ?? 0
	};
});
var listKitchenOrders_createServerFn_handler = createServerRpc({
	id: "442f54f1522143908a2131c5a9df5ffa9073468227cc490b27aab7a3da462a83",
	name: "listKitchenOrders",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => listKitchenOrders.__executeServer(opts));
var listKitchenOrders = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => data ?? {}).handler(listKitchenOrders_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	const sql = await getSql();
	const cursor = data.cursor ?? 2147483647;
	return ordersWithItems(await sql.query("select * from orders where id < $1 order by id desc limit 40", [cursor]));
});
var listKitchenMenu_createServerFn_handler = createServerRpc({
	id: "0a21e10655c07c262604b767c3506b981b2f61db8e09750316c877b1eb296e35",
	name: "listKitchenMenu",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => listKitchenMenu.__executeServer(opts));
var listKitchenMenu = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listKitchenMenu_createServerFn_handler, async ({ context }) => {
	await requireStaff(context.userId);
	await ensureSeeded();
	return (await (await getSql()).query("select * from menu_items order by sort_order, id desc")).map(mapItem);
});
var getWeeklyMenu_createServerFn_handler = createServerRpc({
	id: "eb570a45f10ad894adb0cd0172eca65a4dee5368f03cf8b95f1da1ba677847f4",
	name: "getWeeklyMenu",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => getWeeklyMenu.__executeServer(opts));
var getWeeklyMenu = createServerFn({ method: "GET" }).handler(getWeeklyMenu_createServerFn_handler, async () => {
	const sql = await getSql();
	const [rows, settings] = await Promise.all([sql.query(`select day_of_week, meal_slot, category, is_veg, dish_name
     from weekly_menu
     order by is_veg desc, day_of_week, case meal_slot when 'lunch' then 0 else 1 end,
       case category
         when 'bread' then 0
         when 'rice' then 1
         when 'curry' then 2
         when 'dal' then 3
         else 4
       end`), sql.query("select veg_available, non_veg_available from weekly_menu_settings where id = 1")]);
	return {
		entries: rows.map((row) => ({
			day_of_week: asNum(row.day_of_week),
			meal_slot: String(row.meal_slot),
			category: String(row.category),
			is_veg: asBool(row.is_veg),
			dish_name: String(row.dish_name)
		})),
		availability: {
			veg: asBool(settings[0]?.veg_available),
			nonVeg: asBool(settings[0]?.non_veg_available)
		}
	};
});
var saveWeeklyMenu_createServerFn_handler = createServerRpc({
	id: "4357e97f64659dd4d49ff79815ef5736d8a88ab8f7fd60d09654ed195bad8cf2",
	name: "saveWeeklyMenu",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveWeeklyMenu.__executeServer(opts));
var saveWeeklyMenu = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (typeof input !== "object" || input === null || !("entries" in input) || !Array.isArray(input.entries) || !("availability" in input) || typeof input.availability !== "object" || input.availability === null || !("veg" in input.availability) || typeof input.availability.veg !== "boolean" || !("nonVeg" in input.availability) || typeof input.availability.nonVeg !== "boolean") throw new Error("The weekly menu is incomplete. Reload it and try again.");
	return {
		entries: input.entries,
		availability: {
			veg: input.availability.veg,
			nonVeg: input.availability.nonVeg
		}
	};
}).handler(saveWeeklyMenu_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	const expectedCount = 2 * WEEKLY_MENU_DAYS.length * WEEKLY_MENU_MEALS.length * WEEKLY_MENU_CATEGORIES.length;
	const entries = data.entries;
	if (entries.length !== expectedCount) throw new Error("The weekly menu is incomplete. Reload it and try again.");
	const seen = /* @__PURE__ */ new Set();
	const normalizedEntries = [];
	for (const entry of entries) {
		if (typeof entry !== "object" || entry === null || Array.isArray(entry) || !("day_of_week" in entry) || !("meal_slot" in entry) || !("category" in entry) || !("is_veg" in entry) || !("dish_name" in entry)) throw new Error("The weekly menu contains an invalid entry.");
		const day = entry.day_of_week;
		const meal = WEEKLY_MENU_MEALS.find((value) => value === entry.meal_slot);
		const category = WEEKLY_MENU_CATEGORIES.find(({ key }) => key === entry.category)?.key;
		if (typeof day !== "number" || !Number.isInteger(day) || day < 0 || day >= WEEKLY_MENU_DAYS.length || !meal || !category || typeof entry.is_veg !== "boolean" || typeof entry.dish_name !== "string" || entry.dish_name.trim().length > 100) throw new Error("The weekly menu contains an invalid entry.");
		const key = `${entry.is_veg}:${day}:${meal}:${category}`;
		if (seen.has(key)) throw new Error("The weekly menu contains duplicate entries.");
		seen.add(key);
		normalizedEntries.push({
			day_of_week: day,
			meal_slot: meal,
			category,
			is_veg: entry.is_veg,
			dish_name: entry.dish_name.trim()
		});
	}
	const sql = await getSql();
	const availability = data.availability;
	return {
		entries: (await sql.query(`with saved_settings as (
         insert into weekly_menu_settings (id, veg_available, non_veg_available)
         values (1, $1, $2)
         on conflict (id) do update
         set veg_available = excluded.veg_available,
             non_veg_available = excluded.non_veg_available,
             updated_at = now()
         returning id
       )
       insert into weekly_menu (day_of_week, meal_slot, category, is_veg, dish_name)
       select day_of_week, meal_slot, category, is_veg, dish_name
       from unnest($3::smallint[], $4::text[], $5::text[], $6::boolean[], $7::text[])
         as input(day_of_week, meal_slot, category, is_veg, dish_name)
       cross join saved_settings
       on conflict (day_of_week, meal_slot, category, is_veg)
       do update set dish_name = excluded.dish_name, updated_at = now()
       returning day_of_week, meal_slot, category, is_veg, dish_name`, [
			availability.veg,
			availability.nonVeg,
			normalizedEntries.map(({ day_of_week }) => day_of_week),
			normalizedEntries.map(({ meal_slot }) => meal_slot),
			normalizedEntries.map(({ category }) => category),
			normalizedEntries.map(({ is_veg }) => is_veg),
			normalizedEntries.map(({ dish_name }) => dish_name)
		])).map((row) => ({
			day_of_week: asNum(row.day_of_week),
			meal_slot: String(row.meal_slot),
			category: String(row.category),
			is_veg: asBool(row.is_veg),
			dish_name: String(row.dish_name)
		})),
		availability
	};
});
var saveMenuItem_createServerFn_handler = createServerRpc({
	id: "9c114ae495ac31c5e6f6cb85d6b973d52c9fde495381d2ebdf477f371777c232",
	name: "saveMenuItem",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveMenuItem.__executeServer(opts));
var saveMenuItem = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(saveMenuItem_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	if (!data.name.trim()) throw new Error("Name is required");
	if (data.image_url.length > 45e4) throw new Error("Image is too large — try a smaller photo");
	const price = Math.round(data.price_rupees * 100);
	const sql = await getSql();
	if (data.id) return mapItem((await sql.query(`update menu_items set
          name=$1, description=$2, state_origin=$3, flavor=$4, category=$5, meal_slot=$6,
          price_paise=$7, calories=$8, protein_g=$9, carbs_g=$10, fat_g=$11, is_veg=$12,
          spice_level=$13, image_url=$14, is_available=$15, available_date=$16,
          is_weekly_special=$17, is_alacarte=$18
         where id=$19 returning *`, [
		data.name.trim(),
		data.description.trim(),
		data.state_origin,
		data.flavor.trim(),
		data.category,
		data.meal_slot,
		price,
		Math.round(data.calories),
		Math.round(data.protein_g),
		Math.round(data.carbs_g),
		Math.round(data.fat_g),
		data.is_veg,
		data.spice_level,
		data.image_url,
		data.is_available,
		data.available_date,
		data.is_weekly_special,
		data.is_alacarte,
		data.id
	]))[0]);
	return mapItem((await sql.query(`insert into menu_items (
        name, description, state_origin, flavor, category, meal_slot,
        price_paise, calories, protein_g, carbs_g, fat_g, is_veg, spice_level,
        image_url, is_available, available_date, is_weekly_special, is_alacarte, sort_order
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,50
      ) returning *`, [
		data.name.trim(),
		data.description.trim(),
		data.state_origin,
		data.flavor.trim(),
		data.category,
		data.meal_slot,
		price,
		Math.round(data.calories),
		Math.round(data.protein_g),
		Math.round(data.carbs_g),
		Math.round(data.fat_g),
		data.is_veg,
		data.spice_level,
		data.image_url,
		data.is_available,
		data.available_date,
		data.is_weekly_special,
		data.is_alacarte
	]))[0]);
});
var setMenuAvailability_createServerFn_handler = createServerRpc({
	id: "390bdd2965e2601cbf5b20f84dc49f3e4f323e346f55921d6fd7972e9fb5944e",
	name: "setMenuAvailability",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => setMenuAvailability.__executeServer(opts));
var setMenuAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(setMenuAvailability_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	await (await getSql()).query("update menu_items set is_available = $1 where id = $2", [data.is_available, data.id]);
	return { ok: true };
});
var updateOrderStatus_createServerFn_handler = createServerRpc({
	id: "0e572edbfb7dcbfa05e56f5df4c7f76f8b980d1f3a9d483a5fbd0cfa39a07cdd",
	name: "updateOrderStatus",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => updateOrderStatus.__executeServer(opts));
var updateOrderStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(updateOrderStatus_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	const sql = await getSql();
	const extra = data.status === "preparing" ? ", preparing_at = coalesce(preparing_at, now())" : data.status === "out_for_delivery" ? ", dispatched_at = coalesce(dispatched_at, now()), preparing_at = coalesce(preparing_at, now())" : data.status === "delivered" ? ", delivered_at = coalesce(delivered_at, now()), dispatched_at = coalesce(dispatched_at, now())" : "";
	const rows = await sql.query(`update orders set status = $1 ${extra} where id = $2 returning *`, [data.status, data.id]);
	if (!rows[0]) throw new Error("Order not found");
	const [order] = await ordersWithItems(rows);
	return order;
});
var saveKitchenSettings_createServerFn_handler = createServerRpc({
	id: "c90acdaa7be07b0a9cd1b50c98b273daabbe9f6d55f8d4cd832726906f70b42c",
	name: "saveKitchenSettings",
	filename: "src/lib/kitchen/server.ts"
}, (opts) => saveKitchenSettings.__executeServer(opts));
var saveKitchenSettings = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(saveKitchenSettings_createServerFn_handler, async ({ context, data }) => {
	await requireStaff(context.userId);
	await (await getSql()).query(`update kitchen_settings set
        tagline=$1, address_line=$2, city=$3, pincode=$4, lat=$5, lng=$6, phone=$7,
        upi_vpa=$8, upi_name=$9, subscription_upi_vpa=$10, subscription_upi_name=$11,
        licence_number=$12, licence_type=$13, licence_authority=$14,
        licence_valid_from=$15, licence_valid_until=$16, licence_image_url=$17,
        avg_prep_minutes=$18, delivery_radius_km=$19, default_theme=$20, about=$21
       where id = 1`, [
		data.tagline.trim(),
		data.address_line.trim(),
		data.city.trim(),
		data.pincode.trim(),
		data.lat,
		data.lng,
		data.phone.trim(),
		data.upi_vpa.trim(),
		data.upi_name.trim(),
		data.subscription_upi_vpa.trim(),
		data.subscription_upi_name.trim(),
		data.licence_number.trim(),
		data.licence_type.trim(),
		data.licence_authority.trim(),
		data.licence_valid_from,
		data.licence_valid_until,
		data.licence_image_url,
		data.avg_prep_minutes,
		data.delivery_radius_km,
		data.default_theme,
		data.about.trim()
	]);
	return loadKitchen();
});
//#endregion
export { cancelMySubscription_createServerFn_handler, claimKitchen_createServerFn_handler, confirmOrderPayment_createServerFn_handler, confirmSubscriptionPayment_createServerFn_handler, createPendingSubscription_createServerFn_handler, getCatalog_createServerFn_handler, getKitchenRole_createServerFn_handler, getKitchenStats_createServerFn_handler, getKitchen_createServerFn_handler, getMyOrder_createServerFn_handler, getMyProfile_createServerFn_handler, getMySubscription_createServerFn_handler, getPlans_createServerFn_handler, getWeeklyMenu_createServerFn_handler, listKitchenMenu_createServerFn_handler, listKitchenOrders_createServerFn_handler, listMyOrders_createServerFn_handler, listPendingSubscriptionPayments_createServerFn_handler, placeOrder_createServerFn_handler, resumeSubscription_createServerFn_handler, saveKitchenSettings_createServerFn_handler, saveMenuItem_createServerFn_handler, saveMyProfile_createServerFn_handler, saveMySubscriptionDates_createServerFn_handler, saveOrderUpiProvider_createServerFn_handler, saveSubscriptionUpiProvider_createServerFn_handler, saveWeeklyMenu_createServerFn_handler, scheduleSubscriptionPause_createServerFn_handler, setMenuAvailability_createServerFn_handler, submitSubscriptionPayment_createServerFn_handler, submitUpiRef_createServerFn_handler, updateOrderStatus_createServerFn_handler };
