insert into cities values
 ('nouakchott','نواكشوط','Nouakchott','Nouakchott','MR',18.0858,-15.9785,true),
 ('dakar','داكار','Dakar','Dakar','SN',14.7167,-17.4677,false),
 ('casablanca','الدار البيضاء','Casablanca','Casablanca','MA',33.5731,-7.5898,false),
 ('cairo','القاهرة','Le Caire','Cairo','EG',30.0444,31.2357,false),
 ('lagos','لاغوس','Lagos','Lagos','NG',6.5244,3.3792,false),
 ('paris','باريس','Paris','Paris','FR',48.8566,2.3522,false);
insert into districts values
 ('tevragh_zeina','تفرغ زينة','Tevragh Zeina',18.1050,-15.9900),('ksar','لكصر','Ksar',18.1000,-15.9550),
 ('teyarett','تيارت','Teyarett',18.1350,-15.9500),('dar_naim','دار النعيم','Dar Naïm',18.1150,-15.9150),
 ('toujounine','توجنين','Toujounine',18.0750,-15.8900),('sebkha','السبخة','Sebkha',18.0700,-15.9850),
 ('el_mina','الميناء','El Mina',18.0450,-15.9900),('arafat','عرفات','Arafat',18.0500,-15.9450),
 ('riyadh','الرياض','Riyadh',18.0100,-15.9500);
insert into institutions (city_id, category, name_ar, name_fr, name_en, color)
select c.id, t.cat, t.ar, t.fr, t.en, t.color from cities c cross join (values
 ('water','مصلحة المياه','Service des eaux','Water utility','#38bdf8'),
 ('power','شركة الكهرباء','Société d''électricité','Electricity utility','#facc15'),
 ('flood','الحماية المدنية','Protection civile','Civil protection','#818cf8'),
 ('garbage','البلدية – النظافة','Mairie – Propreté','City council – Sanitation','#34d399'),
 ('road','البلدية – الطرق','Mairie – Voirie','City council – Roads','#fb923c'),
 ('other','البلدية – خدمات عامة','Mairie – Services','City council – Services','#e879f9')) t(cat, ar, fr, en, color);

-- Nouakchott: weighted per district
with w(d, n, cats) as (values
 ('arafat',12,array['flood','water','water','garbage','power','road']),
 ('riyadh',10,array['flood','water','garbage','road','power']),
 ('el_mina',10,array['flood','flood','water','garbage','road']),
 ('sebkha',8,array['flood','garbage','water','power']),
 ('teyarett',7,array['water','power','road','garbage']),
 ('dar_naim',8,array['water','road','garbage','power']),
 ('toujounine',7,array['water','road','garbage','other']),
 ('ksar',6,array['power','garbage','road','water']),
 ('tevragh_zeina',6,array['power','road','water','other'])),
pts as (
 select d.lat + (random()-0.5)*0.028 lat, d.lng + (random()-0.5)*0.028 lng, w.cats[1+floor(random()*array_length(w.cats,1))::int] cat
 from w join districts d on d.name = w.d cross join lateral generate_series(1, w.n))
insert into reports (city_id, category, lat, lng, votes, created_at, note)
select 'nouakchott', cat, lat, lng, 1+floor(random()*random()*60)::int, now() - random()*interval '46 hours',
 case cat when 'water' then (array['الماء مقطوع منذ يومين','Pas d''eau depuis hier','ضعف شديد في ضغط الماء'])[1+floor(random()*3)::int]
  when 'power' then (array['انقطاع الكهرباء في الحي','Coupure de courant chaque soir','عمود كهرباء مائل وخطير'])[1+floor(random()*3)::int]
  when 'flood' then (array['مياه راكدة تغلق الشارع','Rue inondée après la pluie','تسرب مياه الصرف'])[1+floor(random()*3)::int]
  when 'garbage' then (array['تراكم النفايات قرب السوق','Ordures non ramassées','نفايات قرب المدرسة'])[1+floor(random()*3)::int]
  when 'road' then (array['حفرة كبيرة في الطريق','Nid-de-poule dangereux','الطريق غير معبد ومليء بالرمل'])[1+floor(random()*3)::int]
  else 'إنارة الشارع معطلة' end
from pts;

-- other cities
insert into reports (city_id, category, lat, lng, votes, created_at)
select c.id, (array['water','power','flood','garbage','road'])[1+floor(random()*5)::int],
 c.lat + (random()-0.5)*0.08, c.lng + (random()-0.5)*0.08, 1+floor(random()*25)::int, now() - random()*interval '46 hours'
from cities c cross join generate_series(1, 9) where c.id <> 'nouakchott';

-- statuses with institution speed differences
with sp(cat, h) as (values ('power',1.5),('flood',3),('water',6),('garbage',10),('road',20),('other',8))
update reports r set
 acknowledged_at = case when x < 0.55 then least(r.created_at + make_interval(secs => sp.h*3600*(0.3+random())), now() - interval '5 minutes') end,
 status = case when x < 0.22 then 'solved'::report_status when x < 0.55 then 'in_progress'::report_status else 'new'::report_status end
from sp, (select id, random() x from reports) rx
where sp.cat = r.category and rx.id = r.id;
update reports set resolved_at = least(acknowledged_at + (acknowledged_at - created_at) * (1 + random()*2), now() - interval '1 minute')
where status = 'solved';
