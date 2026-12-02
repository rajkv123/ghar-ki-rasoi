create table if not exists order_reviews (
  id serial primary key,
  order_id integer not null unique references orders (id) on delete cascade,
  user_id text not null,
  comment text not null check (char_length(btrim(comment)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists order_reviews_user_id_idx on order_reviews (user_id);
