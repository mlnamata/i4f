-- Nálezy ze Supabase Advisors: is_admin nepřihlášení nepotřebují, třídy se hledají podle učitele.
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;
create index classes_teacher_idx on public.classes (teacher_user_id);
