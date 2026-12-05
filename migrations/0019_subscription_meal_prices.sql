update subscription_plans
set
  per_meal_price_paise = case
    when slug like '%-mini' then 9500
    else 16000
  end,
  price_paise = round(
    (
      case
        when slug like '%-mini' then 9500
        else 16000
      end
    ) * meals_per_week * 52.0 / 12
  )::integer
where slug in (
  'veg-solo-lunch-mini',
  'veg-solo-lunch-full',
  'veg-solo-dinner-mini',
  'veg-solo-dinner-full',
  'veg-lunch-dinner-mini',
  'veg-lunch-dinner-full',
  'non-veg-solo-lunch-mini',
  'non-veg-solo-lunch-full',
  'non-veg-solo-dinner-mini',
  'non-veg-solo-dinner-full',
  'non-veg-lunch-dinner-mini',
  'non-veg-lunch-dinner-full'
);
