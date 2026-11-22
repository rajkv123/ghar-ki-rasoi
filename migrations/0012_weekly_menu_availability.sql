create table if not exists weekly_menu_settings (
  id smallint primary key check (id = 1),
  veg_available boolean not null default true,
  non_veg_available boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into weekly_menu_settings (id, veg_available, non_veg_available)
values (1, true, true)
on conflict (id) do nothing;
