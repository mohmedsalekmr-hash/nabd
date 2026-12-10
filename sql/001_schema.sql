create type report_status as enum ('new','in_progress','solved');

create table cities (id text primary key, name_ar text not null, name_fr text not null, name_en text not null, country text, lat float8 not null, lng float8 not null, live bool not null default false);
create table districts (name text primary key, name_ar text, name_fr text, lat float8, lng float8);
create table institutions (id uuid primary key default gen_random_uuid(), city_id text not null references cities on delete cascade,
  category text not null, name_ar text not null, name_fr text not null, name_en text not null, color text);
create unique index on institutions(city_id, category);

create table reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid default auth.uid() references auth.users on delete cascade,
  city_id text not null default 'nouakchott' references cities,
  category text not null check (category in ('water','power','flood','garbage','road','other')),
  note text check (char_length(note) <= 280),
  lat float8 not null check (lat between -90 and 90),
  lng float8 not null check (lng between -180 and 180),
  district text references districts,
  institution_id uuid references institutions on delete set null,
  photo_url text,
  status report_status not null default 'new',
  votes int not null default 1,
  created_at timestamptz not null default now(),
  acknowledged_at timestamptz,
  resolved_at timestamptz);
create index on reports(city_id); create index on reports(district); create index on reports(institution_id);
create index on reports(created_at desc); create index on reports(user_id);

create table votes (report_id uuid references reports on delete cascade, user_id uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz not null default now(), primary key (report_id, user_id));
create index on votes(user_id);
create table admins (user_id uuid primary key references auth.users on delete cascade);
create table institution_members (user_id uuid references auth.users on delete cascade, institution_id uuid references institutions on delete cascade, primary key (user_id, institution_id));
create index on institution_members(institution_id);

create function is_admin() returns bool language sql stable security definer set search_path = '' as
$$ select exists(select 1 from public.admins where user_id = (select auth.uid())) $$;
create function can_manage(iid uuid) returns bool language sql stable security definer set search_path = '' as
$$ select public.is_admin() or exists(select 1 from public.institution_members where user_id = (select auth.uid()) and institution_id = iid) $$;

-- before insert: route + sanitize
create function before_report_insert() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.city_id = 'nouakchott' then
    select d.name into new.district from public.districts d order by (d.lat-new.lat)^2 + (d.lng-new.lng)^2 limit 1;
  else new.district := null; end if;
  select i.id into new.institution_id from public.institutions i where i.city_id = new.city_id and i.category = new.category limit 1;
  if (select auth.uid()) is not null then
    new.status := 'new'; new.votes := 1; new.acknowledged_at := null; new.resolved_at := null; new.user_id := (select auth.uid());
  end if;
  return new;
end $$;
create trigger t_report_insert before insert on reports for each row execute function before_report_insert();

create function bump_votes() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.reports set votes = votes + (case when tg_op = 'INSERT' then 1 else -1 end)
  where id = coalesce(new.report_id, old.report_id);
  return null;
end $$;
create trigger t_votes after insert or delete on votes for each row execute function bump_votes();

create function set_status(rid uuid, s report_status) returns void language plpgsql security definer set search_path = '' as $$
declare iid uuid;
begin
  select institution_id into iid from public.reports where id = rid;
  if not public.can_manage(iid) then raise exception 'not allowed'; end if;
  update public.reports set status = s,
    acknowledged_at = case when s <> 'new' then coalesce(acknowledged_at, now()) else null end,
    resolved_at = case when s = 'solved' then coalesce(resolved_at, now()) else null end
  where id = rid;
end $$;

create function district_stats() returns table(district text, name_ar text, name_fr text, total int, open int, solved int, votes int)
language sql stable set search_path = '' as $$
  select d.name, d.name_ar, d.name_fr, count(r.id)::int,
    count(r.id) filter (where r.status <> 'solved')::int,
    count(r.id) filter (where r.status = 'solved')::int, coalesce(sum(r.votes),0)::int
  from public.districts d left join public.reports r on r.district = d.name
  group by 1,2,3 order by 4 desc $$;

create function institution_leaderboard(c text default 'nouakchott') returns table(id uuid, name_ar text, name_fr text, name_en text, color text, category text,
  total int, solved int, open int, avg_ack_h numeric, avg_fix_h numeric)
language sql stable set search_path = '' as $$
  select i.id, i.name_ar, i.name_fr, i.name_en, i.color, i.category, count(r.id)::int,
    count(r.resolved_at)::int, count(r.id) filter (where r.status <> 'solved')::int,
    round(avg(extract(epoch from r.acknowledged_at - r.created_at)/3600)::numeric, 1),
    round(avg(extract(epoch from r.resolved_at - r.created_at)/3600)::numeric, 1)
  from public.institutions i left join public.reports r on r.institution_id = i.id
  where i.city_id = c group by i.id
  order by avg(extract(epoch from r.acknowledged_at - r.created_at)) asc nulls last $$;

create function city_stats() returns table(id text, total int, open int) language sql stable set search_path = '' as $$
  select c.id, count(r.id)::int, count(r.id) filter (where r.status <> 'solved')::int
  from public.cities c left join public.reports r on r.city_id = c.id group by c.id $$;

-- RLS
alter table cities enable row level security; alter table districts enable row level security;
alter table institutions enable row level security; alter table reports enable row level security;
alter table votes enable row level security; alter table admins enable row level security;
alter table institution_members enable row level security;
create policy "public read" on cities for select using (true);
create policy "public read" on districts for select using (true);
create policy "public read" on institutions for select using (true);
create policy "public read" on reports for select using (true);
create policy "add own report" on reports for insert to authenticated with check (user_id = (select auth.uid()));
create policy "edit own" on reports for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "delete own or admin" on reports for delete to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "public read" on votes for select using (true);
create policy "vote once" on votes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "unvote" on votes for delete to authenticated using (user_id = (select auth.uid()));
create policy "see self" on admins for select to authenticated using (user_id = (select auth.uid()));
create policy "see own membership" on institution_members for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));

revoke update on reports from anon, authenticated;
grant update (note, photo_url) on reports to authenticated;
revoke execute on function set_status(uuid, report_status) from public, anon; grant execute on function set_status(uuid, report_status) to authenticated;

-- storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos','photos', true, 5242880, array['image/jpeg','image/png','image/webp']);
create policy "upload own photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- realtime
alter publication supabase_realtime add table reports;
