alter table order_reviews
  add column rating smallint check (rating between 1 and 5),
  add column public_consent boolean not null default false,
  add column public_approved boolean not null default false,
  add constraint order_reviews_public_approval_check
    check (not public_approved or (public_consent and rating >= 4));

create index order_reviews_public_approved_idx
  on order_reviews (created_at desc)
  where public_approved and public_consent and rating >= 4;
