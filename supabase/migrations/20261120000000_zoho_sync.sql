-- Zoho sync tracking for the form tables.
-- Every submission is saved here first; the `save` Edge Function then forwards it to Zoho
-- (CRM Leads for enquiries, Campaigns lists for email sign-ups) and records the outcome:
--   zoho_status: pending | synced | failed | skipped (Zoho keys not configured)
--   zoho_ref:    the Zoho record id (CRM) or list key (Campaigns)
--   zoho_error:  short error text when it failed

do $$
declare t text;
begin
  foreach t in array array['newsletter_signups', 'email_captures', 'contact_enquiries', 'organisation_enquiries'] loop
    execute format('alter table public.%I
      add column if not exists zoho_status text not null default ''pending'',
      add column if not exists zoho_ref text,
      add column if not exists zoho_error text,
      add column if not exists zoho_synced_at timestamptz', t);
  end loop;
end $$;

-- The community pre-register form also asks for a phone number.
alter table public.email_captures add column if not exists phone text;
