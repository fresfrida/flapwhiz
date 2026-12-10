-- PlayWhiz: table privileges for the Data API. Additive only; RLS policies from sql-01 still decide which rows.
grant select on public.scores to anon, authenticated;
grant insert on public.scores to authenticated;
grant select on public.profiles to authenticated;

-- Check (should list 4 rows):
select grantee, table_name, privilege_type from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('scores','profiles') and grantee in ('anon','authenticated');
