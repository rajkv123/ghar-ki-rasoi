alter table order_reviews
  add column public_identity_consent boolean not null default false,
  add column public_display_name text,
  add column public_location text,
  add constraint order_reviews_public_identity_check
    check (
      (
        public_identity_consent
        and public_consent
        and nullif(btrim(public_display_name), '') is not null
        and nullif(btrim(public_location), '') is not null
      )
      or (
        not public_identity_consent
        and public_display_name is null
        and public_location is null
      )
    );
