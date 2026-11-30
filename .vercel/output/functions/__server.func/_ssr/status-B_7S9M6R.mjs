//#region node_modules/.nitro/vite/services/ssr/assets/status-B_7S9M6R.js
var ORDER_STATUS_LABEL = {
	pending_payment: "Awaiting UPI",
	paid: "Paid · in kitchen",
	preparing: "Cooking",
	out_for_delivery: "On the ride",
	delivered: "Delivered",
	cancelled: "Cancelled"
};
var KITCHEN_NEXT = {
	paid: "preparing",
	preparing: "out_for_delivery",
	out_for_delivery: "delivered"
};
var KITCHEN_NEXT_LABEL = {
	paid: "Start cooking",
	preparing: "Hand to rider",
	out_for_delivery: "Mark delivered"
};
//#endregion
export { KITCHEN_NEXT_LABEL as n, ORDER_STATUS_LABEL as r, KITCHEN_NEXT as t };
