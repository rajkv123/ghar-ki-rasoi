create table if not exists weekly_menu (
  day_of_week smallint not null check (day_of_week between 0 and 6),
  meal_slot text not null check (meal_slot in ('lunch', 'dinner')),
  category text not null check (category in ('bread', 'rice', 'curry', 'dal', 'salad_pickle')),
  dish_name text not null default '',
  updated_at timestamptz not null default now(),
  primary key (day_of_week, meal_slot, category)
);

insert into weekly_menu (day_of_week, meal_slot, category, dish_name)
select day_number, meal_slot, category, ''
from generate_series(0, 6) as days(day_number)
cross join unnest(array['lunch', 'dinner']::text[]) as meals(meal_slot)
cross join unnest(array['bread', 'rice', 'curry', 'dal', 'salad_pickle']::text[]) as categories(category)
on conflict (day_of_week, meal_slot, category) do nothing;
