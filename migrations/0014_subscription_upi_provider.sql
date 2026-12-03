alter table subscriptions
  add column if not exists upi_provider text
  check (upi_provider is null or upi_provider in (
    'gpay',
    'phonepe',
    'paytm',
    'bhim',
    'amazonpay',
    'cred',
    'whatsapp',
    'generic'
  ));
