-- ProfityX v2 — migration 0002 : capture de contacts depuis la landing page.
--
-- Principes :
--  * Aucune lecture ni écriture directe sur landing_leads pour anon / authenticated.
--  * L'insertion passe uniquement par public.submit_landing_lead (SECURITY DEFINER),
--    qui valide l'e-mail et la langue côté base.
--  * La réponse de la fonction ne révèle pas si l'adresse existait déjà
--    (pas d'énumération d'e-mails).

-- ---------------------------------------------------------------------------
-- Table
-- ---------------------------------------------------------------------------

create table public.landing_leads (
  id          bigint generated always as identity primary key,
  email       text not null
                check (length(email) between 5 and 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  locale      text not null default 'fr' check (locale in ('fr', 'en')),
  source      text not null default 'landing' check (length(source) between 1 and 60),
  created_at  timestamptz not null default now()
);

-- Unicité insensible à la casse : Jean@x.com et jean@x.com sont la même adresse.
create unique index landing_leads_email_lower_idx on public.landing_leads (lower(email));

alter table public.landing_leads enable row level security;
-- Aucune politique : la table n'est accessible qu'au propriétaire et au service_role.

-- ---------------------------------------------------------------------------
-- Fonction d'inscription (seul point d'entrée public)
-- ---------------------------------------------------------------------------

create or replace function public.submit_landing_lead(
  p_email  text,
  p_locale text default 'fr',
  p_source text default 'landing'
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email  text := lower(btrim(coalesce(p_email, '')));
  v_locale text := case when p_locale in ('fr', 'en') then p_locale else 'fr' end;
  v_source text := left(btrim(coalesce(p_source, '')), 60);
begin
  if v_source = '' then
    v_source := 'landing';
  end if;

  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid_email';
  end if;

  -- Doublon : silencieux, même réponse que pour une nouvelle adresse.
  insert into public.landing_leads (email, locale, source)
  values (v_email, v_locale, v_source)
  on conflict do nothing;
end;
$$;

-- ---------------------------------------------------------------------------
-- Droits
-- ---------------------------------------------------------------------------

revoke all on public.landing_leads from anon, authenticated;
revoke all on function public.submit_landing_lead(text, text, text) from public;
grant execute on function public.submit_landing_lead(text, text, text) to anon, authenticated;
