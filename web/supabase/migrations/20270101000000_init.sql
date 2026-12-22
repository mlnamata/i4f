-- Invest4Future (I4F) – databázové schéma pro Supabase (Postgres 15+)
-- Web (formuláře) + minihra (třídy, výsledky, liga).
-- Zápis z webu jde jen přes Edge Function se service role klíčem:
-- na tabulkách je zapnuté RLS a anon nemá žádné politiky.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------
-- Číselníky
-- ---------------------------------------------------------------
create type public.audience as enum ('student', 'ucitel', 'partner', 'jine');
create type public.game_mode as enum ('junior', 'standard');

-- ---------------------------------------------------------------
-- Tým (admin přístup)
-- ---------------------------------------------------------------
create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

-- ---------------------------------------------------------------
-- Web: formuláře
-- ---------------------------------------------------------------
create table public.newsletter_subscribers (
  id              uuid primary key default gen_random_uuid(),
  email           text not null unique
                  check (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  audience        public.audience not null default 'jine',
  consent_text    text not null,
  confirm_token   uuid not null default gen_random_uuid(),
  confirmed_at    timestamptz,
  unsubscribed_at timestamptz,
  created_at      timestamptz not null default now()
);

create table public.workshop_requests (
  id             uuid primary key default gen_random_uuid(),
  school_name    text not null check (char_length(school_name) between 2 and 200),
  city           text not null check (char_length(city) between 2 and 100),
  contact_name   text not null check (char_length(contact_name) between 2 and 100),
  contact_email  text not null,
  grade          text not null,                  -- např. '9. ZŠ', '3. SŠ', 'VŠ'
  student_count  integer check (student_count between 1 and 200),
  module         text not null,                  -- klíč modulu z content/modules.ts
  preferred_date text,
  note           text check (char_length(note) <= 2000),
  consent_text   text not null,
  status         text not null default 'nova'
                 check (status in ('nova', 'domluvena', 'probehla', 'zrusena')),
  created_at     timestamptz not null default now()
);

create table public.partner_leads (
  id           uuid primary key default gen_random_uuid(),
  company      text not null check (char_length(company) between 2 and 200),
  contact_name text not null,
  position     text,
  email        text not null,
  phone        text,
  interest     text not null
               check (interest in ('financni', 'lidr_mentoring', 'vecne_plneni', 'media', 'jine')),
  message      text check (char_length(message) <= 3000),
  consent_text text not null,
  status       text not null default 'nova'
               check (status in ('nova', 'v_jednani', 'partner', 'odmitnuto')),
  created_at   timestamptz not null default now()
);

create table public.volunteers (
  id           uuid primary key default gen_random_uuid(),
  full_name    text not null,
  email        text not null,
  school       text,
  grade        text,
  role         text not null
               check (role in ('ambasador', 'lektor', 'dobrovolnik_summit', 'mentor')),
  motivation   text check (char_length(motivation) <= 1000),
  is_adult     boolean not null,
  consent_text text not null,
  created_at   timestamptz not null default now()
);

create table public.summit_registrations (
  id                uuid primary key default gen_random_uuid(),
  edition           text not null default '2027',
  full_name         text not null,
  email             text not null,
  school            text not null,
  grade             text not null,
  is_adult          boolean not null,
  guardian_consent  boolean not null default false,
  photo_consent     boolean not null default false,
  dietary_note      text check (char_length(dietary_note) <= 200),
  source            text check (source in ('skola', 'liga', 'challenge', 'otevrena')),
  consent_text      text not null,
  checked_in_at     timestamptz,
  created_at        timestamptz not null default now(),
  -- nezletilý účastník musí mít souhlas zákonného zástupce
  constraint minor_needs_guardian check (is_adult or guardian_consent),
  unique (edition, email)
);

create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  full_name  text not null,
  email      text not null,
  topic      text not null
             check (topic in ('skoly', 'partneri', 'media', 'hra', 'jine')),
  message    text not null check (char_length(message) <= 5000),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------
-- Minihra: třídy, výsledky, liga
-- ---------------------------------------------------------------
create table public.classes (
  id              uuid primary key default gen_random_uuid(),
  code            text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  school_name     text not null,
  grade           text,
  teacher_user_id uuid references auth.users (id) on delete set null,
  created_at      timestamptz not null default now()
);

create table public.game_results (
  id             uuid primary key default gen_random_uuid(),
  class_id       uuid references public.classes (id) on delete set null,
  nickname       text check (char_length(nickname) between 2 and 20),
  mode           public.game_mode not null,
  score          integer not null check (score between 0 and 100),
  net_worth      integer,                       -- Kč na konci hry
  reserve_months numeric(4, 1),                 -- rezerva v měsících výdajů
  debt           integer not null default 0,    -- Kč dluhu na konci hry
  happiness      integer check (happiness between 0 and 100),
  decisions      jsonb not null,                -- rozhodnutí po kolech, dají se znovu přehrát
  mistakes       jsonb not null default '[]',   -- volby, které hráče stály peníze: [{event, choice}]
  seed           bigint not null,
  device_hash    text,                          -- otisk náhodného čísla zařízení, jen u her za třídu
  counts_for_league boolean not null default false,
  game_version   text not null,
  created_at     timestamptz not null default now(),
  -- stejnou hru nejde za třídu poslat dvakrát
  unique (class_id, seed, mode)
);

create index game_results_class_created_idx on public.game_results (class_id, created_at);

create index game_results_device_idx on public.game_results (device_hash, created_at)
  where device_hash is not null;

-- ---------------------------------------------------------------
-- Omezení počtu požadavků (otisk IP adresy, maže se do dne)
-- ---------------------------------------------------------------
create table public.rate_limits (
  key        text not null,
  created_at timestamptz not null default now()
);

create index rate_limits_key_idx on public.rate_limits (key, created_at);

-- ---------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------
alter table public.admins                 enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.workshop_requests      enable row level security;
alter table public.partner_leads          enable row level security;
alter table public.volunteers             enable row level security;
alter table public.summit_registrations   enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.classes                enable row level security;
alter table public.game_results           enable row level security;
alter table public.rate_limits            enable row level security;

-- Tým čte a upravuje formuláře
create policy admin_all_newsletter on public.newsletter_subscribers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all_workshops on public.workshop_requests
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all_partners on public.partner_leads
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all_volunteers on public.volunteers
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all_summit on public.summit_registrations
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_all_contact on public.contact_messages
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admin_read_admins on public.admins
  for select to authenticated using (public.is_admin());

-- Učitel vidí jen své třídy. Zakládá je přes create_class a výsledky čte přes class_overview,
-- takže se k přezdívkám ani k jednotlivým hrám nedostane.
create policy teacher_select_classes on public.classes
  for select to authenticated using (teacher_user_id = (select auth.uid()) or public.is_admin());
create policy admin_read_results on public.game_results
  for select to authenticated using (public.is_admin());
-- Výsledky her zapisuje jen Edge Function (service role) po validaci.

-- ---------------------------------------------------------------
-- Funkce pro hru a učitele
-- ---------------------------------------------------------------
create or replace function public.class_exists(p_code text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.classes where code = upper(trim(p_code)));
$$;

create or replace function public.create_class(p_school_name text, p_grade text)
returns text
language plpgsql
volatile
security definer
set search_path = public, extensions
as $$
declare
  -- bez znaků, které se na tabuli pletou (0/O, 1/I/L)
  alphabet constant text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  new_code text;
begin
  if auth.uid() is null then
    raise exception 'Přihlaste se.';
  end if;
  if char_length(trim(p_school_name)) not between 2 and 200
     or char_length(trim(p_grade)) not between 1 and 20 then
    raise exception 'Vyplňte školu a třídu.';
  end if;
  if (select count(*) from public.classes where teacher_user_id = auth.uid()) >= 50 then
    raise exception 'Jeden učitel může mít nejvýš 50 tříd.';
  end if;
  loop
    select string_agg(substr(alphabet, 1 + get_byte(b, i) % length(alphabet), 1), '')
      into new_code
      from (select gen_random_bytes(6) as b) r, generate_series(0, 5) as i;
    begin
      insert into public.classes (code, school_name, grade, teacher_user_id)
      values (new_code, trim(p_school_name), trim(p_grade), auth.uid());
      return new_code;
    exception when unique_violation then
      -- kód už existuje, zkusí se další
    end;
  end loop;
end;
$$;

-- Souhrn za třídu, jen pro učitele, kterému třída patří. Bez přezdívek.
create or replace function public.class_overview(p_class_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not exists (
    select 1 from public.classes
    where id = p_class_id and (teacher_user_id = auth.uid() or public.is_admin())
  ) then
    raise exception 'Třída nenalezena.';
  end if;
  return (
    select jsonb_build_object(
      'games', count(*),
      'avg_score', round(avg(score), 1),
      'bands', jsonb_build_array(
        count(*) filter (where score < 50),
        count(*) filter (where score between 50 and 69),
        count(*) filter (where score between 70 and 84),
        count(*) filter (where score >= 85)
      ),
      'mistakes', coalesce((
        select jsonb_agg(m order by m.count desc, m.event)
        from (
          select e ->> 'event' as event, e ->> 'choice' as choice, count(*) as count
          from public.game_results g, jsonb_array_elements(g.mistakes) e
          where g.class_id = p_class_id
          group by 1, 2
          order by 3 desc, 1
          limit 5
        ) m
      ), '[]'::jsonb)
    )
    from public.game_results
    where class_id = p_class_id
  );
end;
$$;

-- Vrátí true, když je požadavek v limitu, a rovnou ho započítá.
create or replace function public.allow_request(p_key text, p_max integer, p_minutes integer)
returns boolean
language plpgsql
volatile
security definer
set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_key));
  delete from public.rate_limits where created_at < now() - interval '1 day';
  if (select count(*) from public.rate_limits
      where key = p_key and created_at > now() - make_interval(mins => p_minutes)) >= p_max then
    return false;
  end if;
  insert into public.rate_limits (key) values (p_key);
  return true;
end;
$$;

revoke all on function public.class_exists(text) from public;
grant execute on function public.class_exists(text) to anon, authenticated;
revoke all on function public.create_class(text, text) from public, anon;
grant execute on function public.create_class(text, text) to authenticated;
revoke all on function public.class_overview(uuid) from public, anon;
grant execute on function public.class_overview(uuid) to authenticated;
revoke all on function public.allow_request(text, integer, integer) from public, anon, authenticated;
grant execute on function public.allow_request(text, integer, integer) to service_role;

-- ---------------------------------------------------------------
-- Veřejný žebříček ligy (jen agregace, bez přezdívek a kódů tříd)
-- ---------------------------------------------------------------
create or replace function public.league_week(
  p_week_start date default (date_trunc('week', now()))::date
)
returns table (school_name text, grade text, games bigint, avg_score numeric)
language sql
stable
security definer
set search_path = public
as $$
  select c.school_name,
         c.grade,
         count(*)               as games,
         round(avg(r.score), 1) as avg_score
  from public.game_results r
  join public.classes c on c.id = r.class_id
  where r.counts_for_league
    and r.created_at >= p_week_start
    and r.created_at <  p_week_start + 7
  group by c.id, c.school_name, c.grade
  having count(*) >= 10           -- do žebříčku jen třídy s aspoň 10 hrami
  order by avg_score desc, games desc
  limit 50;
$$;

revoke all on function public.league_week(date) from public;
grant execute on function public.league_week(date) to anon, authenticated;

-- ---------------------------------------------------------------
-- Mazání po uplynutí lhůty (spouštět týdně přes pg_cron)
-- ---------------------------------------------------------------
create or replace function public.purge_expired_data()
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.newsletter_subscribers
    where confirmed_at is null and created_at < now() - interval '30 days';
  delete from public.workshop_requests  where created_at < now() - interval '2 years';
  delete from public.partner_leads      where created_at < now() - interval '3 years';
  delete from public.contact_messages   where created_at < now() - interval '1 year';
  delete from public.game_results       where created_at < now() - interval '2 years';
  delete from public.rate_limits        where created_at < now() - interval '1 day';
  -- summit_registrations a volunteers mazat ručně po vyhodnocení ročníku (viz specifikace)
$$;

revoke all on function public.purge_expired_data() from public, anon, authenticated;

-- Po zapnutí rozšíření pg_cron:
-- select cron.schedule('i4f-limity', '30 3 * * *', $$delete from public.rate_limits where created_at < now() - interval '1 day';$$);
-- select cron.schedule('i4f-purge', '0 3 * * 1', $$select public.purge_expired_data();$$);
