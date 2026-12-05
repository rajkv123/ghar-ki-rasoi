alter table weekly_menu_settings
  add column if not exists saturday_available boolean not null default true,
  add column if not exists sunday_available boolean not null default true;
