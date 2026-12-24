-- Pravidelné mazání: limity každou noc, data po lhůtě každé pondělí.
-- V Supabase je pg_cron vždy, v prázdném Postgresu na testy být nemusí.
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule('i4f-limity', '30 3 * * *',
      $q$delete from public.rate_limits where created_at < now() - interval '1 day'$q$);
    perform cron.schedule('i4f-purge', '0 3 * * 1', 'select public.purge_expired_data()');
  end if;
end $$;
