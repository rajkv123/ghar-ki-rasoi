import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { a as UPI_APPS, o as authMiddleware } from "./upi-B6XDm2Ej.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/server-CsZbrnYC.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function requirePositiveInteger(value, label) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) throw new Error(`Choose a valid ${label}`);
}
var getKitchen = createServerFn({ method: "GET" }).handler(createSsrRpc("a17f9bbe0fab3c91f6c4465d642c55e7e3c130d3431a2b31f935e1303a0150c8"));
var getCatalog = createServerFn({ method: "GET" }).handler(createSsrRpc("be4e7585c42ce9b21e94761e268b5b28f20644929e1cbc0630d7a728fa22f835"));
var getPlans = createServerFn({ method: "GET" }).handler(createSsrRpc("4a46501b6b983fd9aa411d6d5755d6b65d65286a16ccd7d2b6f53eea7cb74217"));
var getKitchenRole = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("26c01c8358f60a80ec4a739a6aa1cf6a57c0f0877c9517a9935bfaf5efb04ca7"));
var claimKitchen = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("9206fe582ed2d90a260ef3da8564014b3ff68dc9a9968179d5a6441b495104bd"));
var getMyProfile = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("7ae905db5186ee33b47f45131940fa91c3fabe4e85ac2e0b99599f9d50cfb4d3"));
var saveMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("ca25774a0280f92ac11b43f4572a81dae96e7e12a75dda7254d0e655e9a83bea"));
var getMySubscription = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("35d2ad9ee34212209c8448b4972d7ec368821f737f718b04ee023e71c2911dbe"));
var createPendingSubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((planId) => {
	requirePositiveInteger(planId, "subscription plan");
	return planId;
}).handler(createSsrRpc("389b5556e5e98cdc0fea94b16a287e98099824c56ce99119272e738720db7d9a"));
var submitSubscriptionPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Enter payment details");
	requirePositiveInteger(data.subscriptionId, "subscription");
	if (typeof data.payment_ref !== "string") throw new Error("Enter a valid UPI reference / UTR");
	if (data.upi_provider != null && !UPI_APPS.some((app) => app.id === data.upi_provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(createSsrRpc("43fbe77e2312d27f98f9bd27382f763c061994b52bab441266f353fa99364101"));
var saveSubscriptionUpiProvider = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose a UPI app");
	requirePositiveInteger(data.subscriptionId, "subscription");
	if (typeof data.provider !== "string" || !UPI_APPS.some((app) => app.id === data.provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(createSsrRpc("1955a34472561be1be08ab22b933f011477d6e7a3d7a202cddf9bffe4bc52248"));
var listPendingSubscriptionPayments = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d2a3be596b8c04959833624108b4e2c64e18d1bef772c1bd359016921f7d7220"));
var confirmSubscriptionPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((subscriptionId) => {
	requirePositiveInteger(subscriptionId, "subscription");
	return subscriptionId;
}).handler(createSsrRpc("01e68c7e57b1034eb92808f73f88523ebd28bb1b7b4346771eb8d7b25200b4ef"));
var cancelMySubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((subscriptionId) => {
	requirePositiveInteger(subscriptionId, "subscription");
	return subscriptionId;
}).handler(createSsrRpc("e47c2f91c21a1818e6c197845ae3ed953c918556621e2c0502736eb9cba2c9f0"));
var saveMySubscriptionDates = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose subscription dates");
	return data;
}).handler(createSsrRpc("22b60f7a6642565a9af64730b2b70a8cb59313093b0256762073ea94aa5ca8f2"));
var scheduleSubscriptionPause = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose pause dates");
	return data;
}).handler(createSsrRpc("60dc8f463f33aac300c6313ed01328f07e60aae9665cb03ca3eb35b46731742e"));
var resumeSubscription = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("efb6f57efdde3e68b44f3ddec34d4746f5e8dce7aa63a7715d7fae45bb498729"));
var placeOrder = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("0e6f1085460dbfcbede32b16c0d4b2dfbb7b110f4a9649b79a34d8788d8e6689"));
var submitUpiRef = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Enter payment details");
	if (!Number.isSafeInteger(data.orderId) || data.orderId <= 0) throw new Error("Invalid order");
	if (typeof data.payment_ref !== "string") throw new Error("Enter a valid UPI reference / UTR");
	if (data.upi_provider != null && !UPI_APPS.some((app) => app.id === data.upi_provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(createSsrRpc("9f989362a0ad03bd732408592cc4a034c2acc2aad424e81c2fd61ad914351fbb"));
var saveOrderUpiProvider = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => {
	if (!data || typeof data !== "object") throw new Error("Choose a UPI app");
	if (!Number.isSafeInteger(data.orderId) || data.orderId <= 0) throw new Error("Invalid order");
	if (typeof data.provider !== "string" || !UPI_APPS.some((app) => app.id === data.provider)) throw new Error("Choose a valid UPI app");
	return data;
}).handler(createSsrRpc("d2ffcb6ef465e38d4e42e72078eb242051232c26d91996d7cddecf08a548f89d"));
var confirmOrderPayment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((orderId) => orderId).handler(createSsrRpc("1303a99bdb53dd4b16af0d4b02cfab8d1a1579f6f2488e379ea498f6229204a2"));
var listMyOrders = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("efe4f43321c99a062bc2fd37affd27e8017b384990d7e98d9b54e7c3f96d8bdf"));
var submitOrderReview = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (typeof input !== "object" || input === null || Array.isArray(input)) throw new Error("Enter a review comment");
	const data = input;
	const orderId = data.orderId;
	const comment = data.comment;
	const rating = data.rating;
	const publicConsent = data.publicConsent;
	const publicIdentityConsent = data.publicIdentityConsent;
	requirePositiveInteger(orderId, "order");
	if (typeof comment !== "string") throw new Error("Enter a review comment");
	const trimmedComment = comment.trim();
	if (!trimmedComment) throw new Error("Enter a review comment");
	if (trimmedComment.length > 1e3) throw new Error("Review comments must be 1,000 characters or fewer");
	if (typeof rating !== "number" || !Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error("Choose a rating from 1 to 5 stars");
	if (typeof publicConsent !== "boolean") throw new Error("Choose whether you agree to share your review publicly");
	if (typeof publicIdentityConsent !== "boolean") throw new Error("Choose whether you agree to share your name and location");
	if (publicIdentityConsent && (!publicConsent || rating < 4)) throw new Error("Name and location sharing requires public consent and a 4- or 5-star rating");
	return {
		orderId,
		comment: trimmedComment,
		rating,
		publicConsent,
		publicIdentityConsent
	};
}).handler(createSsrRpc("62b6ef37b0d87bbb13569a8b1bd99faa84d3a39bb8d57278f1cb32c445b07ee1"));
var getPublicOrderReviewFeed = createServerFn({ method: "GET" }).handler(createSsrRpc("08a5628a2d4a7e1d3808a857f6bd59f50b1716fb1e92ddcfdbe3033ad80385fc"));
var setOrderReviewPublication = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (typeof input !== "object" || input === null || Array.isArray(input)) throw new Error("Invalid review publication update");
	const data = input;
	requirePositiveInteger(data.orderId, "order");
	if (typeof data.approved !== "boolean") throw new Error("Choose whether to publish the review");
	return {
		orderId: data.orderId,
		approved: data.approved
	};
}).handler(createSsrRpc("687816488577c3af9b447e66425c1308be649a4cf6038e03be6c698433544ab6"));
var getMyOrder = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((orderId) => orderId).handler(createSsrRpc("581d234b321046908421d3231875f3fb9a44ddcb78dc0976810ceef7f18dec28"));
var getKitchenStats = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("706a008836fe465bab12b9e3555a51a600419d47b750bd9d38d45f6d2049fd34"));
var listKitchenOrders = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => data ?? {}).handler(createSsrRpc("442f54f1522143908a2131c5a9df5ffa9073468227cc490b27aab7a3da462a83"));
var listKitchenMenu = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("0a21e10655c07c262604b767c3506b981b2f61db8e09750316c877b1eb296e35"));
var getWeeklyMenu = createServerFn({ method: "GET" }).handler(createSsrRpc("eb570a45f10ad894adb0cd0172eca65a4dee5368f03cf8b95f1da1ba677847f4"));
var saveWeeklyMenu = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (typeof input !== "object" || input === null || !("entries" in input) || !Array.isArray(input.entries) || !("availability" in input) || typeof input.availability !== "object" || input.availability === null || !("veg" in input.availability) || typeof input.availability.veg !== "boolean" || !("nonVeg" in input.availability) || typeof input.availability.nonVeg !== "boolean") throw new Error("The weekly menu is incomplete. Reload it and try again.");
	return {
		entries: input.entries,
		availability: {
			veg: input.availability.veg,
			nonVeg: input.availability.nonVeg
		}
	};
}).handler(createSsrRpc("4357e97f64659dd4d49ff79815ef5736d8a88ab8f7fd60d09654ed195bad8cf2"));
var saveMenuItem = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("9c114ae495ac31c5e6f6cb85d6b973d52c9fde495381d2ebdf477f371777c232"));
var setMenuAvailability = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("390bdd2965e2601cbf5b20f84dc49f3e4f323e346f55921d6fd7972e9fb5944e"));
var updateOrderStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("0e572edbfb7dcbfa05e56f5df4c7f76f8b980d1f3a9d483a5fbd0cfa39a07cdd"));
var saveKitchenSettings = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(createSsrRpc("c90acdaa7be07b0a9cd1b50c98b273daabbe9f6d55f8d4cd832726906f70b42c"));
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/utils-C_uf36nf.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
export { scheduleSubscriptionPause as A, saveKitchenSettings as C, saveOrderUpiProvider as D, saveMySubscriptionDates as E, submitUpiRef as F, updateOrderStatus as I, setOrderReviewPublication as M, submitOrderReview as N, saveSubscriptionUpiProvider as O, submitSubscriptionPayment as P, resumeSubscription as S, saveMyProfile as T, listKitchenMenu as _, confirmSubscriptionPayment as a, listPendingSubscriptionPayments as b, getKitchen as c, getMyOrder as d, getMyProfile as f, getWeeklyMenu as g, getPublicOrderReviewFeed as h, confirmOrderPayment as i, setMenuAvailability as j, saveWeeklyMenu as k, getKitchenRole as l, getPlans as m, cancelMySubscription as n, createPendingSubscription as o, getMySubscription as p, claimKitchen as r, getCatalog as s, cn as t, getKitchenStats as u, listKitchenOrders as v, saveMenuItem as w, placeOrder as x, listMyOrders as y };
