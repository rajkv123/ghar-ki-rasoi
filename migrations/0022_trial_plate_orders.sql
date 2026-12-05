alter table orders
  add column if not exists is_trial_order boolean not null default false;

create unique index if not exists orders_trial_contact_address_once_idx
  on orders (
    right(regexp_replace(delivery_phone, '[^0-9]', '', 'g'), 10),
    lower(regexp_replace(trim(delivery_address), '[[:space:]]+', ' ', 'g')),
    lower(regexp_replace(trim(delivery_area), '[[:space:]]+', ' ', 'g')),
    delivery_pincode
  )
  where is_trial_order;
