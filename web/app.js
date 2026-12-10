import { sb } from '/config.js';
import { CATS, T, t, lang, setLang, nm, ago, esc } from '/i18n.js';
import { ic } from '/icons.js';
const $ = s => document.querySelector(s);
const NKC = [-15.9785, 18.0858];
const LIGHT = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 2) || localStorage.getItem('light') === '1';
let catFilter = null, orbiting = false;
let user = null, reports = new Map(), cities = [], myVotes = new Set(), pickMode = false, pickAt = null, chosenCat = 'water', photoFile = null, mapReady = false;

/* ---------- i18n ---------- */
function applyLang() {
  setLang(lang);
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  $('#ttl').textContent = t('title'); $('#tag').textContent = t('tag'); $('#onlineL').textContent = t('online');
  $('#adminLink').textContent = t('admin');
  $('#aName').placeholder = t('name'); $('#aEmail').placeholder = t('email'); $('#aPass').placeholder = t('password'); $('#rNote').placeholder = t('note');
  $('#catPick').innerHTML = Object.entries(CATS).map(([k, c]) => `<button class="cat ${k === chosenCat ? 'on' : ''}" data-c="${k}" style="--c:${c.color}"><span>${c.icon.replace('width="16" height="16"','width="22" height="22"')}</span>${t(k)}</button>`).join('');
  renderAuth(); renderAll(); renderCities();
}
document.querySelectorAll('.langs button').forEach(b => b.onclick = () => { setLang(b.dataset.l); applyLang(); });
$('#catPick').onclick = e => { const b = e.target.closest('.cat'); if (!b) return; chosenCat = b.dataset.c; document.querySelectorAll('.cat').forEach(x => x.classList.toggle('on', x === b)); };

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => el.style.display = 'none', 2600); }
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('on'));

/* ---------- map ---------- */
const STYLES = ['https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json', 'https://tiles.openfreemap.org/styles/positron'];
const SAT = { version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: { sat: { type: 'raster', tileSize: 256, maxzoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'] },
    lbl: { type: 'raster', tileSize: 256, maxzoom: 18, tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'] } },
  layers: [{ id: 'bg', type: 'background', paint: { 'background-color': 'rgba(0,0,0,0)' } }, { id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-saturation': -0.05, 'raster-contrast': 0.05 } }, { id: 'lbl', type: 'raster', source: 'lbl', paint: { 'raster-opacity': 0.9 } }] };
const map = new maplibregl.Map({ container: 'map', style: SAT, center: LIGHT ? NKC : [-10, 22], zoom: LIGHT ? 12.3 : 1.7,
  pitch: LIGHT ? 0 : 0, attributionControl: { compact: true }, maxPitch: 75 });
let styleFailed = false;
map.on('error', e => { if (!mapReady && !styleFailed && String(e?.error?.message || '').match(/style|fetch|Failed/i)) { styleFailed = true; map.setStyle(STYLES[1]); } });

function square(lng, lat, m) { const dLat = m / 111320, dLng = m / (111320 * Math.cos(lat * Math.PI / 180));
  return [[[lng - dLng, lat - dLat], [lng + dLng, lat - dLat], [lng + dLng, lat + dLat], [lng - dLng, lat + dLat], [lng - dLng, lat - dLat]]]; }
const grow = new Map(); // id -> start time for rising animation
function fc() {
  const pts = [], cols = [];
  const halo = [];
  for (const r of reports.values()) {
    if (catFilter && r.category !== catFilter) continue;
    const c = CATS[r.category] || CATS.other, solved = r.status === 'solved';
    const p = { id: r.id, color: solved ? '#2fbf71' : c.color, votes: r.votes, status: r.status, icon: c.icon };
    pts.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [r.lng, r.lat] }, properties: p });
    let k = 1; const g = grow.get(r.id); if (g) { k = Math.min(1, (performance.now() - g) / 1500); if (k >= 1) grow.delete(r.id); }
    const h = (solved ? 40 : 120 + Math.min(r.votes, 80) * 28) * (1 - Math.pow(1 - k, 3));
    cols.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: square(r.lng, r.lat, 26 + Math.min(r.votes, 60) * 0.6) }, properties: { ...p, h } });
    halo.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: square(r.lng, r.lat, 70 + Math.min(r.votes, 60) * 1.4) }, properties: { ...p, h: h * 0.55 } });
  }
  return { pts: { type: 'FeatureCollection', features: pts }, cols: { type: 'FeatureCollection', features: cols }, halo: { type: 'FeatureCollection', features: halo } };
}
function cityFC() { return { type: 'FeatureCollection', features: cities.map(c => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [c.lng, c.lat] }, properties: { id: c.id, open: c.open || 0, name: nm(c) } })) }; }
function pushMap() {
  if (!mapReady) return; const d = fc();
  map.getSource('pts')?.setData(d.pts); map.getSource('cols')?.setData(d.cols); map.getSource('halo')?.setData(d.halo); map.getSource('cities')?.setData(cityFC());
}
let pulses = []; // {lng,lat,t,color}
function pulseFC(now) { return { type: 'FeatureCollection', features: pulses.map(p => { const k = ((now - p.t) % 1600) / 1600;
  return { type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { r: 6 + k * 46, o: 0.9 * (1 - k), color: p.color } }; }) }; }
function cityPulseFC(now) { const k = (now % 2000) / 2000; return { type: 'FeatureCollection', features: cities.map(c => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [c.lng, c.lat] }, properties: { r: 6 + k * 30 + Math.min(c.open || 0, 60) / 4, o: 0.8 * (1 - k), live: c.live ? 1 : 0 } })) }; }
function loop(now) {
  pulses = pulses.filter(p => now - p.t < 9000);
  if (mapReady) {
    map.getSource('pulse')?.setData(pulseFC(now));
    if (map.getZoom() < 8) map.getSource('cpulse')?.setData(cityPulseFC(now));
    if (map.getLayer('ring')) { const k = (now % 2200) / 2200, z = map.getZoom(), b = z < 11 ? 5 : z < 14 ? 9 : 14;
      map.setPaintProperty('ring', 'circle-radius', ['+', b + k * 22, ['*', z < 12 ? 0.1 : 0.25, ['get', 'votes']]]); map.setPaintProperty('ring', 'circle-stroke-opacity', 0.75 * (1 - k)); }
    if (grow.size) { const d = fc(); map.getSource('cols')?.setData(d.cols); map.getSource('halo')?.setData(d.halo); }
  }
  requestAnimationFrame(loop);
}

map.on('load', () => {
  try { if (!LIGHT) map.setProjection({ type: 'globe' }); } catch (e) {}
  const empty = { type: 'FeatureCollection', features: [] };
  ['pts', 'cols', 'halo', 'pulse', 'cities', 'cpulse'].forEach(s => map.addSource(s, { type: 'geojson', data: empty }));
  map.addLayer({ id: 'cpulse', type: 'circle', source: 'cpulse', maxzoom: 9, paint: { 'circle-radius': ['get', 'r'], 'circle-color': ['case', ['==', ['get', 'live'], 1], '#c8372d', '#c9a24a'], 'circle-opacity': ['get', 'o'], 'circle-blur': 0.4 } });
  map.addLayer({ id: 'cities', type: 'circle', source: 'cities', maxzoom: 9, paint: { 'circle-radius': 5, 'circle-color': '#fff', 'circle-stroke-color': '#c9a24a', 'circle-stroke-width': 2 } });
  if (0) map.addLayer({ id: 'cityname', type: 'symbol', source: 'cities', maxzoom: 9, layout: { 'text-field': ['get', 'name'], 'text-size': 13, 'text-offset': [0, 1.3], 'text-font': ['Open Sans Bold', 'Noto Sans Bold'] }, paint: { 'text-color': '#f3ead7', 'text-halo-color': '#000', 'text-halo-width': 1.5 } });
  try { map.setSky({ 'sky-color': '#0d0c09', 'horizon-color': '#4a3a1f', 'fog-color': '#05070d', 'sky-horizon-blend': 0.7, 'horizon-fog-blend': 0.6, 'fog-ground-blend': 0.35, 'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 9, 1, 12, 0] }); } catch (e) {}
  try { map.setLight({ anchor: 'map', color: '#f3e3c0', intensity: 0.4, position: [1.5, 200, 40] }); } catch (e) {}
  try { const vs = Object.entries(map.getStyle().sources).find(([k, v]) => v.type === 'vector');
    if (vs && !LIGHT) map.addLayer({ id: 'bld', type: 'fill-extrusion', source: vs[0], 'source-layer': 'building', minzoom: 12.5,
      paint: { 'fill-extrusion-color': '#2a2519', 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], ['get', 'height'], 7], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': ['interpolate', ['linear'], ['zoom'], 12.5, 0, 14, 0.85] } }); } catch (e) {}
  map.addLayer({ id: 'heat', type: 'heatmap', source: 'pts', minzoom: 8, maxzoom: 16, paint: { 'heatmap-weight': ['interpolate', ['linear'], ['get', 'votes'], 0, 0.2, 60, 1], 'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 9, 0.6, 15, 1.6],
    'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 9, 18, 15, 60], 'heatmap-opacity': 0.3,
    'heatmap-color': ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(0,0,0,0)', 0.2, 'rgba(120,90,40,.3)', 0.45, 'rgba(201,162,74,.5)', 0.7, 'rgba(217,123,63,.7)', 1, 'rgba(200,55,45,.85)'] } });
  map.addLayer({ id: 'glow', type: 'circle', source: 'pts', minzoom: 8, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, ['+', 6, ['*', 0.3, ['get', 'votes']]], 15, ['+', 22, ['*', 0.9, ['get', 'votes']]]], 'circle-color': ['get', 'color'], 'circle-opacity': 0.45, 'circle-blur': 1 } });
  map.addLayer({ id: 'ring', type: 'circle', source: 'pts', minzoom: 8, paint: { 'circle-radius': 10, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 2, 'circle-stroke-opacity': 0.6 } });
  map.addLayer({ id: 'pulse', type: 'circle', source: 'pulse', paint: { 'circle-radius': ['get', 'r'], 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 3, 'circle-stroke-opacity': ['get', 'o'] } });
  if (0) map.addLayer({ id: 'halo', type: 'fill-extrusion', source: 'halo', minzoom: 9, paint: { 'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': 0.18 } });
  if (0) map.addLayer({ id: 'cols', type: 'fill-extrusion', source: 'cols', minzoom: 9, paint: { 'fill-extrusion-color': ['get', 'color'], 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': 0.88, 'fill-extrusion-vertical-gradient': true } });
  map.addLayer({ id: 'dots', type: 'circle', source: 'pts', minzoom: 8, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, ['+', 3, ['*', 0.08, ['get', 'votes']]], 15, ['+', 7, ['*', 0.22, ['get', 'votes']]]], 'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } });
  mapReady = true; pushMap(); requestAnimationFrame(loop);
  if (!LIGHT) intro();
});
function fitGlobe() {
  if (!document.body.classList.contains('home')) return;
  try {
    const h = document.querySelector('.hero'); const top = h ? h.getBoundingClientRect().top : innerHeight * 0.6;
    const gap = Math.max(24, innerHeight * 0.04), topBar = 72;
    const avail = Math.max(120, top - gap - topBar);
    const R = Math.max(60, Math.min(avail / 2, innerHeight * 0.22, innerWidth * 0.42));
    map.setPadding({ top: topBar, bottom: Math.max(0, innerHeight - top + gap), left: 0, right: 0 });
    map.setZoom(Math.log2(R * 2 * Math.PI / 512));
  } catch (e) {}
}
function intro() {
  $('#introSub').textContent = `${cities.length || 6} ${t('cities')} · ${reports.size || ''} ${t('reports')}`;
  fitGlobe(); addEventListener('resize', fitGlobe);
  spinning = true;
  (function rot() { if (!spinning) return; const c = map.getCenter(); map.jumpTo({ center: [c.lng + 0.12, c.lat] }); requestAnimationFrame(rot); })();
}

map.on('click', 'dots', e => openPopup(e.features[0].properties.id));
map.on('click', 'cols', e => openPopup(e.features[0].properties.id));
map.on('click', 'cities', e => { const c = cities.find(x => x.id === e.features[0].properties.id); map.flyTo({ center: [c.lng, c.lat], zoom: 12.3, pitch: LIGHT ? 0 : 55, duration: 3500 }); });
map.on('click', 'halo', e => openPopup(e.features[0].properties.id));
['dots', 'cols', 'cities'].forEach(l => { map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', l, () => map.getCanvas().style.cursor = ''); });
map.on('click', e => { if (!pickMode) return; pickAt = e.lngLat; endPick(); $('#repM').classList.add('on'); });

let popup = null;
function popHTML(r) {
  const c = CATS[r.category] || CATS.other, v = myVotes.has(r.id);
  const d = r.district ? (districts[r.district] ? nm(districts[r.district]) : r.district) : nm(cities.find(x => x.id === r.city_id));
  const inst = institutions[r.institution_id];
  return `<div class="pop"><h5>${c.icon} ${t(r.category)}</h5>
   <div class="meta">${esc(d)} · ${ago(r.created_at)} · <span class="st ${r.status}">${t(r.status === 'solved' ? 'solved_s' : r.status)}</span></div>
   ${r.note ? `<div>${esc(r.note)}</div>` : ''}${r.photo_url ? `<img src="${esc(r.photo_url)}" loading="lazy">` : ''}
   ${inst ? `<div class="meta">${t('to')} ${esc(nm(inst))}</div>` : ''}
   <button class="vote" data-vote="${r.id}" ${v ? 'disabled' : ''}>${v ? t('voted') : ic('up') + ' ' + t('metoo')} · ${r.votes}</button></div>`;
}
function openPopup(id) { const r = reports.get(id); if (!r) return; popup?.remove();
  popup = new maplibregl.Popup({ offset: 12, maxWidth: '280px' }).setLngLat([r.lng, r.lat]).setHTML(popHTML(r)).addTo(map); popup._rid = id; }
document.addEventListener('click', async e => { const b = e.target.closest('[data-vote]'); if (!b) return; vote(b.dataset.vote); });
function refreshPopup() { if (popup && popup.isOpen() && reports.get(popup._rid)) popup.setHTML(popHTML(reports.get(popup._rid))); }

/* ---------- data ---------- */
const districts = {}, institutions = {};
async function load() {
  const [{ data: rs }, { data: cs }, { data: ds }, { data: is }] = await Promise.all([
    sb.from('reports').select('*').order('created_at', { ascending: false }).limit(2000),
    sb.from('cities').select('*'), sb.from('districts').select('*'), sb.from('institutions').select('*')]);
  (ds || []).forEach(d => districts[d.name] = d); (is || []).forEach(i => institutions[i.id] = i);
  cities = cs || []; reports = new Map((rs || []).map(r => [r.id, r])); cityCounts(); renderAll(); renderCities(); pushMap(); refreshStats();
}
function cityCounts() { cities.forEach(c => c.open = 0); for (const r of reports.values()) if (r.status !== 'solved') { const c = cities.find(x => x.id === r.city_id); if (c) c.open++; } }
let statsT = null;
function refreshStats() { clearTimeout(statsT); statsT = setTimeout(async () => {
  const [{ data: ds }, { data: lb }] = await Promise.all([sb.rpc('district_stats'), sb.rpc('institution_leaderboard', { c: 'nouakchott' })]);
  renderBars(ds || []); renderLead(lb || []); }, lastBars.length ? 600 : 0); }

function renderAll() {
  const nk = [...reports.values()].filter(r => r.city_id === 'nouakchott');
  countTo('#kT', nk.length); countTo('#kO', nk.filter(r => r.status !== 'solved').length);
  countTo('#kS', nk.filter(r => r.status === 'solved').length); countTo('#kV', nk.reduce((a, r) => a + r.votes, 0));
  if (typeof renderLegend === 'function') try { renderLegend(); } catch (e) {}
  const last = [...reports.values()].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 7);
  $('#feed').innerHTML = last.map(r => { const c = CATS[r.category] || CATS.other; const d = r.district && districts[r.district] ? nm(districts[r.district]) : nm(cities.find(x => x.id === r.city_id));
    return `<div class="item" data-open="${r.id}"><span class="ic">${c.icon}</span><div><b>${t(r.category)}</b> · ${esc(d)}<small>${ago(r.created_at)} · ${ic('up',12)} ${r.votes} · <span class="st ${r.status}">${t(r.status === 'solved' ? 'solved_s' : r.status)}</span></small></div></div>`; }).join('');
}
$('#feed').onclick = e => { const it = e.target.closest('[data-open]'); if (!it) return; const r = reports.get(it.dataset.open); map.flyTo({ center: [r.lng, r.lat], zoom: 15, pitch: LIGHT ? 0 : 60, duration: 2200 }); setTimeout(() => openPopup(r.id), 2300); };
let lastBars = [], lastLead = [];
function renderBars(ds) { lastBars = ds; const top = ds.slice(0, 5), mx = Math.max(1, ...top.map(d => d.open));
  $('#bars').innerHTML = top.map(d => `<div class="row"><span>${esc(lang === 'ar' ? d.name_ar : d.name_fr)}</span><div class="bar"><i style="width:${d.open / mx * 100}%"></i></div><b>${d.open}</b></div>`).join(''); }
function renderLead(lb) { lastLead = lb; const medals = ['1', '2', '3'];
  $('#lead').innerHTML = lb.filter(x => x.avg_ack_h != null).slice(0, 3).map((x, i) => `<div class="row"><span class="rk r${i}">${medals[i]}</span><span class="nm">${CATS[x.category]?.icon || ''} ${esc(nm(x))}</span><span class="v">${x.avg_ack_h} ${t('ack')}</span></div>`).join(''); }
function renderCities() { $('#cities').innerHTML = cities.sort((a, b) => b.live - a.live).map(c => `<button class="pill" data-city="${c.id}"><i class="cd ${c.live ? 'live' : ''}"></i>${esc(nm(c))}</button>`).join(''); if (lastBars.length) renderBars(lastBars); if (lastLead.length) renderLead(lastLead); }
$('#cities').onclick = e => { const b = e.target.closest('[data-city]'); if (!b) return; const c = cities.find(x => x.id === b.dataset.city); map.flyTo({ center: [c.lng, c.lat], zoom: 12.3, pitch: LIGHT ? 0 : 55, duration: 4000 }); };
$('#panel').onclick = e => { if (innerWidth < 760 && !e.target.closest('[data-open]')) $('#panel').classList.toggle('open'); };

/* ---------- realtime + presence ---------- */
const me = crypto.randomUUID();
const ch = sb.channel('nabd', { config: { presence: { key: me } } });
ch.on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, p => {
  if (p.eventType === 'DELETE') { reports.delete(p.old.id); }
  else {
    const isNew = p.eventType === 'INSERT' && !reports.has(p.new.id);
    reports.set(p.new.id, p.new);
    if (isNew) { grow.set(p.new.id, performance.now()); pulses.push({ lng: p.new.lng, lat: p.new.lat, t: performance.now(), color: (CATS[p.new.category] || CATS.other).color });
      toast(`${t(p.new.category)} — ${p.new.district && districts[p.new.district] ? nm(districts[p.new.district]) : ''}`); }
  }
  cityCounts(); renderAll(); pushMap(); refreshPopup(); refreshStats();
});
let presT = null;
ch.on('presence', { event: 'sync' }, () => { clearTimeout(presT); presT = setTimeout(() => $('#online').textContent = Object.keys(ch.presenceState()).length, 400); });
ch.subscribe(async s => { if (s === 'SUBSCRIBED') await ch.track({ at: Date.now() }); });
setInterval(() => { if (ch.state !== 'joined') load(); }, 20000);

/* ---------- auth ---------- */
async function setUser(u) { user = u; renderAuth();
  if (u) { const { data } = await sb.from('votes').select('report_id').eq('user_id', u.id); myVotes = new Set((data || []).map(v => v.report_id)); refreshPopup(); } else myVotes = new Set(); }
function renderAuth() { $('#authBtn').innerHTML = user ? (user.user_metadata?.avatar_url ? `<img class="av" src="${esc(user.user_metadata.avatar_url)}">` : ic('user') + ' ') + esc((user.user_metadata?.full_name || user.user_metadata?.name || user.email.split('@')[0]).split(' ')[0]) : t('signin'); }
sb.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
sb.auth.onAuthStateChange((_e, s) => setUser(s?.user || null));
$('#authBtn').onclick = async () => { if (user) { if (confirm(t('signout') + '?')) await sb.auth.signOut(); } else $('#authM').classList.add('on'); };
$('#aGo').onclick = async () => {
  const email = $('#aEmail').value.trim(), password = $('#aPass').value, name = $('#aName').value.trim();
  if (!email || password.length < 6) return toast(t('password'));
  $('#aGo').disabled = true;
  let { data, error } = await sb.auth.signUp({ email, password, options: { data: { name } } });
  if (error && /registered|exists/i.test(error.message)) ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
  else if (!error && !data.session) ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
  $('#aGo').disabled = false;
  if (error) return toast(/confirm/i.test(error.message) ? ''+(lang === 'ar' ? 'تحقق من بريدك لتأكيد الحساب، أو استخدم Google' : lang === 'fr' ? 'Confirmez votre e-mail, ou utilisez Google' : 'Check your email to confirm, or use Google') : error.message);
  $('#authM').classList.remove('on'); toast(name || email);
  if (pendingReport) { pendingReport = false; startPick(); }
};
let pendingReport = false;

/* ---------- report ---------- */
function startPick() { pickMode = true; $('#banner').style.display = 'flex'; map.getCanvas().style.cursor = 'crosshair'; }
function endPick() { pickMode = false; $('#banner').style.display = 'none'; map.getCanvas().style.cursor = ''; }
$('#fab').onclick = () => { if (!user) { pendingReport = true; toast(t('needlogin')); return $('#authM').classList.add('on'); } startPick(); };
$('#pickCancel').onclick = endPick;
$('#myloc').onclick = () => navigator.geolocation?.getCurrentPosition(p => { pickAt = { lng: p.coords.longitude, lat: p.coords.latitude }; endPick(); $('#repM').classList.add('on'); }, () => toast('GPS ✗'), { enableHighAccuracy: true, timeout: 8000 });
$('#rPhotoBtn').onclick = () => $('#rPhoto').click();
$('#rPhoto').onchange = e => { photoFile = e.target.files[0] || null; $('#rPhotoBtn').textContent = photoFile ? t('photo') + ' ✓' : t('photo'); };
async function shrink(file) { const img = await createImageBitmap(file); const s = Math.min(1, 1024 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.72)); }
function nearestCity(ll) { let best = cities[0], bd = 1e9; for (const c of cities) { const d = (c.lat - ll.lat) ** 2 + (c.lng - ll.lng) ** 2; if (d < bd) { bd = d; best = c; } } return best?.id || 'nouakchott'; }
$('#rGo').onclick = async () => {
  if (!pickAt) return; $('#rGo').disabled = true;
  try {
    let photo_url = null;
    if (photoFile) { const blob = await shrink(photoFile); const path = `${user.id}/${Date.now()}.jpg`;
      const { error } = await sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' });
      if (!error) photo_url = sb.storage.from('photos').getPublicUrl(path).data.publicUrl; }
    const { data, error } = await sb.from('reports').insert({ category: chosenCat, note: $('#rNote').value.trim() || null, lat: pickAt.lat, lng: pickAt.lng, city_id: nearestCity(pickAt), photo_url }).select().single();
    if (error) throw error;
    if (!reports.has(data.id)) { reports.set(data.id, data); grow.set(data.id, performance.now()); pulses.push({ lng: data.lng, lat: data.lat, t: performance.now(), color: CATS[data.category].color }); }
    myVotes.add(data.id); cityCounts(); renderAll(); pushMap(); refreshStats();
    $('#repM').classList.remove('on'); $('#rNote').value = ''; photoFile = null; $('#rPhotoBtn').textContent = t('photo'); toast(t('sent'));
    map.flyTo({ center: [data.lng, data.lat], zoom: 15, pitch: LIGHT ? 0 : 60, duration: 1800 });
  } catch (e) { toast(e.message || 'Error'); } finally { $('#rGo').disabled = false; }
};
async function vote(id) {
  if (!user) { toast(t('needlogin')); return $('#authM').classList.add('on'); }
  if (myVotes.has(id)) return toast(t('already'));
  myVotes.add(id); const r = reports.get(id); if (r) { r.votes++; refreshPopup(); pushMap(); }
  const { error } = await sb.from('votes').insert({ report_id: id });
  if (error) { if (error.code !== '23505') { myVotes.delete(id); if (r) r.votes--; } toast(error.code === '23505' ? t('already') : error.message); refreshPopup(); }
  else pulses.push({ lng: r.lng, lat: r.lat, t: performance.now(), color: '#fb923c' });
}

/* ---------- cinema orbit ---------- */
function orbitStep() { if (!orbiting) return; map.easeTo({ bearing: map.getBearing() + 40, pitch: Math.max(map.getPitch(), 55), duration: 8000, easing: x => x }); }
map.on('moveend', () => { if (orbiting) orbitStep(); });
function setOrbit(on) { orbiting = on; $('#orbit').classList.toggle('on', on); if (on) { if (map.getZoom() < 11) map.flyTo({ center: NKC, zoom: 13, pitch: 60, duration: 2500 }); else orbitStep(); } }
$('#orbit').onclick = () => setOrbit(!orbiting);
['mousedown', 'touchstart', 'wheel'].forEach(ev => map.getCanvasContainer().addEventListener(ev, () => orbiting && setOrbit(false), { passive: true }));
/* ---------- category legend / filter ---------- */
function renderLegend() {
  const counts = {}; for (const r of reports.values()) if (r.city_id === 'nouakchott' && r.status !== 'solved') counts[r.category] = (counts[r.category] || 0) + 1;
  $('#legend').innerHTML = Object.entries(CATS).map(([k, c]) => `<button class="lg ${catFilter === k ? 'on' : ''} ${catFilter && catFilter !== k ? 'off' : ''}" data-cat="${k}" style="--c:${c.color}"><i></i>${c.icon} <span>${t(k)}</span> <b>${counts[k] || 0}</b></button>`).join('');
}
$('#legend').onclick = e => { const b = e.target.closest('[data-cat]'); if (!b) return; catFilter = catFilter === b.dataset.cat ? null : b.dataset.cat; renderLegend(); pushMap(); };
/* ---------- count-up KPIs ---------- */
const shown = {};
function countTo(id, v) { const el = $(id), from = shown[id] ?? 0; shown[id] = v; if (from === v) { el.textContent = v; return; } const t0 = performance.now();
  (function f(now) { const k = Math.min(1, (now - t0) / 900); el.textContent = Math.round(from + (v - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); }
/* ---------- google ---------- */
$('#gGo').onclick = async () => { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); if (error) toast(error.message); };

const unshift = () => { for (const el of [document.documentElement, document.body]) { el.scrollLeft = 0; el.scrollTop = 0; } if (scrollX || scrollY) scrollTo(0, 0); };
addEventListener('scroll', unshift, true); addEventListener('resize', unshift); setInterval(unshift, 1000); document.documentElement.scrollLeft = 0;
let spinning = false;
function enter(thenReport) { if (!document.body.classList.contains('home')) return; spinning = false; $('#intro').style.opacity = 0; setTimeout(() => $('#intro').style.display = 'none', 900);
  map.flyTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, center: NKC, zoom: 13, pitch: LIGHT ? 0 : 55, bearing: -15, duration: LIGHT ? 1500 : 7500, essential: true, curve: 1.8, easing: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 });
  setTimeout(() => { document.body.classList.remove('home'); if (thenReport) $('#fab').click(); }, LIGHT ? 1500 : 6800); }
$('#go').onclick = () => enter(false); $('#go2').onclick = () => enter(true);
setTimeout(() => enter(false), 15000); map.on('click', () => document.body.classList.contains('home') && enter(false));
applyLang(); load();
