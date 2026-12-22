-- Ověří práva a funkce databáze. Spouští: npm run test:db -w web
\set ON_ERROR_STOP on
insert into auth.users values
  ('00000000-0000-0000-0000-000000000001'),
  ('00000000-0000-0000-0000-000000000002'),
  ('00000000-0000-0000-0000-000000000009');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-000000000009');

create function pg_temp.fails(p_sql text) returns boolean language plpgsql as $$
begin
  execute p_sql;
  return false;
exception when others then
  return true;
end $$;
grant execute on function pg_temp.fails(text) to anon, authenticated;

-- Učitel si založí třídu
set role authenticated;
set request.uid = '00000000-0000-0000-0000-000000000001';
select public.create_class(' Gymnázium Test ', '3. B') as code \gset
select id as class_id from public.classes \gset
do $$ begin
  assert (select code ~ '^[A-HJKMNP-Z2-9]{6}$' and school_name = 'Gymnázium Test' from public.classes), 'kód třídy';
  assert pg_temp.fails($q$select public.create_class('', '1')$q$), 'prázdná škola neprojde';
  assert pg_temp.fails($q$insert into public.classes (code, school_name) values ('AAAAAA', 'x')$q$), 'třída jen přes funkci';
end $$;
reset role;

-- Dvanáct her za třídu, z toho dvě se do ligy nepočítají
insert into public.game_results
  (class_id, nickname, mode, score, decisions, mistakes, seed, counts_for_league, game_version)
select :'class_id', 'hráč ' || i, 'standard', 40 + i * 5, '{}',
       case when i <= 4 then '[{"event":"krypto","choice":"poslat"}]'::jsonb else '[]' end,
       i, i <= 10, '1.0.0'
from generate_series(1, 12) i;
select set_config('test.class', :'class_id', false), set_config('test.code', :'code', false) \gset

do $$ begin
  assert pg_temp.fails(format(
    $q$insert into public.game_results (class_id, mode, score, decisions, seed, game_version)
       values (%L, 'standard', 1, '{}', 1, '1')$q$, current_setting('test.class'))), 'stejná hra dvakrát';
  assert pg_temp.fails(
    $q$insert into public.contact_messages (full_name, email, topic, message) values ('A', 'a@b.cz', 'spam', 'x')$q$),
    'neznámé téma';
end $$;

-- Učitel vidí souhrn, přezdívky ne
set role authenticated;
do $$
declare o jsonb := public.class_overview(current_setting('test.class')::uuid);
begin
  assert (o ->> 'games')::int = 12, 'počet her';
  assert o -> 'bands' = '[1, 4, 3, 4]'::jsonb, 'pásma ' || (o -> 'bands');
  assert (o -> 'mistakes' -> 0 ->> 'count')::int = 4, 'chyby';
  assert (select count(*) from public.game_results) = 0, 'učitel nevidí jednotlivé hry';
end $$;

-- Cizí učitel nevidí nic
set request.uid = '00000000-0000-0000-0000-000000000002';
do $$ begin
  assert (select count(*) from public.classes) = 0, 'cizí třídy';
  assert pg_temp.fails(format('select public.class_overview(%L)', current_setting('test.class'))), 'cizí souhrn';
end $$;

-- Admin ano
set request.uid = '00000000-0000-0000-0000-000000000009';
do $$ begin
  assert (select count(*) from public.game_results) = 12, 'admin vidí hry';
end $$;

-- Nepřihlášený návštěvník
set role anon;
set request.uid = '';
do $$ begin
  assert public.class_exists(lower(current_setting('test.code'))), 'kód třídy existuje';
  assert not public.class_exists('ZZZZZZ'), 'neznámý kód';
  assert (select games from public.league_week()) = 10, 'liga počítá jen uznané hry';
  assert (select count(*) from public.classes) = 0, 'anon nevidí třídy';
  assert pg_temp.fails($q$insert into public.partner_leads (company, contact_name, email, interest, consent_text)
    values ('Banka', 'Jan', 'a@b.cz', 'jine', 'x')$q$), 'anon nezapisuje formuláře';
  assert pg_temp.fails($q$select public.create_class('Škola', '1. A')$q$), 'anon nezakládá třídy';
  assert pg_temp.fails($q$select public.allow_request('x', 1, 1)$q$), 'anon nevolá limity';
  assert pg_temp.fails($q$select public.purge_expired_data()$q$), 'anon nemaže data';
end $$;

-- Limity volá jen server
set role service_role;
do $$ begin
  assert public.allow_request('ip', 2, 10) and public.allow_request('ip', 2, 10), 'v limitu';
  assert not public.allow_request('ip', 2, 10), 'nad limitem';
  assert public.allow_request('jina', 2, 10), 'jiný klíč';
end $$;
reset role;

select public.purge_expired_data();
do $$ begin
  assert (select count(*) from public.game_results) = 12, 'čerstvá data zůstávají';
end $$;
\echo Databáze v pořádku.
