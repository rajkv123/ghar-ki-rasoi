alter table orders
  add column if not exists delivery_pincode text;
