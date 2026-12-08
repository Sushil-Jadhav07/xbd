-- Website forms and REWIRE X studio pages.
-- Every table is written only by the `save` Edge Function (service role).
-- RLS is on with no policies, so the public anon/authenticated keys can neither read nor write.

-- ---------- Forms ----------

create table public.newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,            -- e.g. newsletter-footer
  module text,
  detail text,
  page_url text,
  user_agent text,
  created_at timestamptz not null default now()
);

-- Email-only captures other than the footer newsletter: home page closing form,
-- X-Framework glossary form, and the "email me this" forms on REWIRE module pages.
create table public.email_captures (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,            -- e.g. home-closing, glossary, or a module diagnostic
  module text,
  detail text,
  page_url text,
  user_agent text,
  created_at timestamptz not null default now()
);

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null,
  organisation text,
  role text,
  company_size text,
  topic text,
  message text,
  consent boolean not null default false,
  marketing_opt_in boolean not null default false,
  page_url text,
  user_agent text,
  created_at timestamptz not null default now()
);

create table public.organisation_enquiries (like public.contact_enquiries including all);

-- ---------- Studio pages (one table per instrument) ----------
-- One row per learner per instrument, holding the latest saved state as JSON.
-- learner_id is an anonymous id generated in the learner's browser.

do $$
declare t text;
begin
  foreach t in array array[
    'studio_linearity_audit',
    'studio_xlab_1', 'studio_xlab_2', 'studio_xlab_3', 'studio_xlab_4',
    'studio_xlab_5', 'studio_xlab_6', 'studio_xlab_7',
    'studio_dilemma_1', 'studio_dilemma_1b', 'studio_dilemma_2', 'studio_dilemma_3',
    'studio_dilemma_4', 'studio_dilemma_5',
    'studio_memo', 'studio_judgement_checks'
  ] loop
    execute format($f$
      create table public.%1$I (
        id uuid primary key default gen_random_uuid(),
        learner_id text not null unique,
        data jsonb not null,
        page_url text,
        user_agent text,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      )$f$, t);
  end loop;
end $$;

-- ---------- Lock everything down ----------

do $$
declare t text;
begin
  for t in
    select tablename from pg_tables
    where schemaname = 'public'
      and (tablename like 'studio\_%' or tablename in
        ('newsletter_signups', 'email_captures', 'contact_enquiries', 'organisation_enquiries'))
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;
