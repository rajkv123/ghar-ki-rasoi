alter table weekly_menu
  add column if not exists is_veg boolean not null default true;

alter table weekly_menu
  drop constraint if exists weekly_menu_pkey;

alter table weekly_menu
  add constraint weekly_menu_pkey primary key (day_of_week, meal_slot, category, is_veg);

insert into weekly_menu (day_of_week, meal_slot, category, is_veg, dish_name)
select day_number, meal_slot, category, false, ''
from generate_series(0, 6) as days(day_number)
cross join unnest(array['lunch', 'dinner']::text[]) as meals(meal_slot)
cross join unnest(array['bread', 'rice', 'curry', 'dal', 'salad_pickle']::text[]) as categories(category)
on conflict (day_of_week, meal_slot, category, is_veg) do nothing;
