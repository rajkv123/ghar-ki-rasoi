//#region node_modules/.nitro/vite/services/ssr/assets/weekly-menu-CUws0fZr.js
var WEEKLY_MENU_DAYS = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday"
];
var WEEKLY_MENU_MEALS = ["lunch", "dinner"];
var WEEKLY_MENU_CATEGORIES = [
	{
		key: "bread",
		label: "Bread"
	},
	{
		key: "rice",
		label: "Rice"
	},
	{
		key: "curry",
		label: "Curry"
	},
	{
		key: "dal",
		label: "Dal"
	},
	{
		key: "salad_pickle",
		label: "Salad & pickle"
	}
];
var WEEKLY_MENU_DISH_OPTIONS = {
	veg: {
		bread: ["Roti", "Paratha"],
		rice: [
			"Plain Rice",
			"Jeera Rice",
			"Lemon Rice"
		],
		curry: [
			"Aloo Gobi",
			"Palak Paneer",
			"Lauki Chana Dal",
			"Aloo Dum",
			"Matar Paneer Gravy",
			"Chole Masala",
			"Bhendi Curry",
			"Paneer Malai Kofta",
			"Mix Vegetable Sabji",
			"Rajma Masala"
		],
		dal: [
			"Chana Dal",
			"Arhar Dal",
			"Plain Dal",
			"Masoor Dal",
			"Dal Fry"
		],
		salad_pickle: [
			"Salad & Pickle",
			"Salad",
			"Beetroot Raita",
			"Brinjal Fry",
			"Cucumber Raita",
			"Dhaniya Chutney",
			"Tomato Sweet Chutney"
		]
	},
	"non-veg": {
		bread: ["Roti", "Paratha"],
		rice: [
			"Plain Rice",
			"Jeera Rice",
			"Lemon Rice"
		],
		curry: [
			"Butter Chicken",
			"Chicken Curry",
			"Egg Curry",
			"Chicken Korma",
			"Chicken Keema",
			"Fish Curry",
			"Pepper Chicken Curry",
			"Mutton Curry"
		],
		dal: [
			"Chana Dal",
			"Arhar Dal",
			"Plain Dal",
			"Masoor Dal",
			"Dal Fry"
		],
		salad_pickle: [
			"Salad & Pickle",
			"Salad",
			"Beetroot Raita",
			"Brinjal Fry",
			"Cucumber Raita",
			"Dhaniya Chutney",
			"Tomato Sweet Chutney"
		]
	}
};
var DEFAULT_WEEKLY_MENU_AVAILABILITY = {
	veg: true,
	nonVeg: true
};
function availableWeeklyMenuDiets(availability) {
	return [...availability.veg ? ["veg"] : [], ...availability.nonVeg ? ["non-veg"] : []];
}
function defaultWeeklyMenuDiet(availability) {
	return availability.veg ? "veg" : "non-veg";
}
function weeklyMenuDishOptions(category, dishes, diet, selectedDish = "") {
	const isVeg = diet === "veg";
	const catalogDishes = dishes.filter((dish) => dish.is_veg === isVeg && (dish.category === category || category === "curry" && dish.category === "special")).map((dish) => dish.name);
	return [.../* @__PURE__ */ new Set([
		...WEEKLY_MENU_DISH_OPTIONS[diet][category],
		...catalogDishes,
		...selectedDish ? [selectedDish] : []
	])];
}
function createEmptyWeeklyMenu() {
	return [true, false].flatMap((is_veg) => WEEKLY_MENU_DAYS.flatMap((_, day_of_week) => WEEKLY_MENU_MEALS.flatMap((meal_slot) => WEEKLY_MENU_CATEGORIES.map(({ key: category }) => ({
		day_of_week,
		meal_slot,
		category,
		is_veg,
		dish_name: ""
	})))));
}
function normalizeWeeklyMenu(entries) {
	const entriesByKey = new Map(entries.map((entry) => [`${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`, entry.dish_name]));
	return createEmptyWeeklyMenu().map((entry) => ({
		...entry,
		dish_name: entriesByKey.get(`${entry.is_veg}:${entry.day_of_week}:${entry.meal_slot}:${entry.category}`) ?? ""
	}));
}
//#endregion
export { availableWeeklyMenuDiets as a, weeklyMenuDishOptions as c, WEEKLY_MENU_MEALS as i, WEEKLY_MENU_CATEGORIES as n, defaultWeeklyMenuDiet as o, WEEKLY_MENU_DAYS as r, normalizeWeeklyMenu as s, DEFAULT_WEEKLY_MENU_AVAILABILITY as t };
