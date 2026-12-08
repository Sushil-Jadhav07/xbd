-- Campaign attribution on website forms: the first and the most recent utm_* tags the
-- visitor arrived with, as a query string (e.g. "utm_source=linkedin&utm_medium=social").
alter table public.newsletter_signups      add column if not exists utm_first text, add column if not exists utm_last text;
alter table public.email_captures          add column if not exists utm_first text, add column if not exists utm_last text;
alter table public.contact_enquiries       add column if not exists utm_first text, add column if not exists utm_last text;
alter table public.organisation_enquiries  add column if not exists utm_first text, add column if not exists utm_last text;
