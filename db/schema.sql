-- Guide sign-up (docs/lead-magnet.md). Safe to run again.
create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'unsubscribed')),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  -- Consent to occasional emails, set only once the address is confirmed. Null = guide only.
  consent_text text,
  consent_at timestamptz
);

-- One row per form submission: the consent evidence and the three events
-- (created_at = signup_submitted, confirmed_at = signup_confirmed, downloaded_at = guide_downloaded).
create table if not exists signups (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references contacts (id) on delete cascade,
  created_at timestamptz not null default now(),
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  consent_text text, -- null when the box was not ticked
  sent_at timestamptz,
  confirmed_at timestamptz,
  downloaded_at timestamptz
);
create index if not exists signups_contact on signups (contact_id, created_at);

-- Short-lived counters. IP addresses appear only as a keyed hash that changes every day.
create table if not exists rate_limits (
  key text primary key,
  hits int not null,
  expires_at timestamptz not null
);

create table if not exists files (
  name text primary key,
  data bytea not null
);
