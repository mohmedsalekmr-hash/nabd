import { sb } from '/config.js';
import { CATS, T, t, lang, setLang, nm, ago, esc } from '/i18n.js';
import { ic } from '/icons.js';

/* ---------- strings for the phone app ---------- */
Object.assign(T.ar, { appname:'نبض', city:'نواكشوط · مباشر', all:'الكل', outBtn:'انقطاع', outSub:'كهرباء أو ماء', probBtn:'صوّر مشكلة', probSub:'نفايات أو حفرة',
  pw:'الكهرباء', wt:'الماء', pwNow:'بلا كهرباء', wtNow:'بلا ماء', garbageS:'نفايات', roadS:'حفر وطرق',
  areas:'الأحياء', latest:'آخر البلاغات', whatCut:'ما الذي انقطع عندك؟', outHelp:'نستخدم موقعك لنعرف الحي. اضغط مرة واحدة فقط.',
  whatProblem:'ما نوع المشكلة؟', takePhoto:'التقط صورة', retake:'صورة أخرى', locating:'جارٍ تحديد موقعك…', here:'موقعك الحالي', picked:'المكان الذي اخترته', adjust:'تعديل المكان',
  moveMap:'حرّك الخريطة حتى يكون الدبوس فوق المكان', confirmHere:'هنا بالضبط', noGps:'لم نستطع تحديد موقعك. اختر المكان على الخريطة.',
  outSent:'تم. الجميع يرى الانقطاع الآن.', outJoined:'تم. أكّدت انقطاعًا أبلغ عنه جيرانك.', photoNeeded:'التقط صورة أولًا', outside:'هذا المكان خارج نواكشوط',
  stillOut:'ما زال مقطوعًا عندي', back:'عادت الخدمة', backDone:'شكرًا، تم تحديث الخريطة', confirms:'تأكيدات', since:'منذ', lastSeen:'آخر تأكيد',
  empty:'لا توجد بلاغات بعد. كن أول من يبلّغ في حيّك.', emptyF:'لا شيء هنا الآن.', install:'ثبّت التطبيق على هاتفك', iosHint:'على iPhone: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».',
  close:'إغلاق', privacy:'الخصوصية', signinTitle:'سجّل الدخول مرة واحدة', guest:'زائر', guestSub:'سجّل لتبلّغ وتؤكد البلاغات', mine:'بلاغاتي', solvedS:'تم الحل', outages:'انقطاع' });
Object.assign(T.fr, { appname:'Nabd', city:'Nouakchott · en direct', all:'Tout', outBtn:'Coupure', outSub:'Électricité ou eau', probBtn:'Photo d’un problème', probSub:'Ordures ou trou',
  pw:'Électricité', wt:'Eau', pwNow:'Sans courant', wtNow:'Sans eau', garbageS:'Ordures', roadS:'Routes',
  areas:'Quartiers', latest:'Récents', whatCut:'Qu’est-ce qui est coupé chez vous ?', outHelp:'Votre position sert à trouver le quartier. Une seule touche.',
  whatProblem:'Quel problème ?', takePhoto:'Prendre une photo', retake:'Reprendre', locating:'Localisation…', here:'Votre position', picked:'Lieu choisi', adjust:'Modifier le lieu',
  moveMap:'Déplacez la carte pour placer l’épingle sur le lieu', confirmHere:'Ici', noGps:'Position introuvable. Choisissez le lieu sur la carte.',
  outSent:'C’est fait. Tout le monde voit la coupure.', outJoined:'C’est fait. Vous confirmez une coupure signalée par vos voisins.', photoNeeded:'Prenez d’abord une photo', outside:'Ce lieu est hors de Nouakchott',
  stillOut:'Toujours coupé chez moi', back:'C’est revenu', backDone:'Merci, carte mise à jour', confirms:'confirmations', since:'depuis', lastSeen:'Dernière confirmation',
  empty:'Aucun signalement pour l’instant. Soyez le premier dans votre quartier.', emptyF:'Rien ici pour l’instant.', install:'Installer l’app sur le téléphone', iosHint:'Sur iPhone : touchez Partager dans Safari, puis « Sur l’écran d’accueil ».',
  close:'Fermer', privacy:'Confidentialité', signinTitle:'Connectez-vous une fois', guest:'Visiteur', guestSub:'Connectez-vous pour signaler et confirmer', mine:'Mes signalements', solvedS:'Résolu', outages:'Coupures' });
Object.assign(T.en, { appname:'Nabd', city:'Nouakchott · live', all:'All', outBtn:'Outage', outSub:'Power or water', probBtn:'Photo a problem', probSub:'Garbage or pothole',
  pw:'Power', wt:'Water', pwNow:'No power', wtNow:'No water', garbageS:'Garbage', roadS:'Roads',
  areas:'Areas', latest:'Latest', whatCut:'What is cut at your place?', outHelp:'We use your location to find your area. One tap.',
  whatProblem:'What kind of problem?', takePhoto:'Take a photo', retake:'Retake', locating:'Finding your location…', here:'Your location', picked:'Place you picked', adjust:'Change place',
  moveMap:'Move the map so the pin sits on the place', confirmHere:'Right here', noGps:'Could not find your location. Pick the place on the map.',
  outSent:'Done. Everyone can see the outage now.', outJoined:'Done. You confirmed an outage your neighbors reported.', photoNeeded:'Take a photo first', outside:'This place is outside Nouakchott',
  stillOut:'Still out here', back:'It’s back', backDone:'Thanks, the map is updated', confirms:'confirmations', since:'since', lastSeen:'Last confirmed',
  empty:'No reports yet. Be the first in your area.', emptyF:'Nothing here right now.', install:'Install the app on your phone', iosHint:'On iPhone: tap Share in Safari, then “Add to Home Screen”.',
  close:'Close', privacy:'Privacy', signinTitle:'Sign in once', guest:'Guest', guestSub:'Sign in to report and confirm', mine:'My reports', solvedS:'Solved', outages:'Outages' });

const $ = s => document.querySelector(s);
const NKC = [-15.9785, 18.0858];
const LIVE_H = 6;                         // an outage stays "live" this many hours after its last confirmation
const KINDS = ['power', 'water', 'garbage', 'road'];
const OUT = new Set(['power', 'water']);
const short = { power: 'pw', water: 'wt', garbage: 'garbageS', road: 'roadS' };
const nowLbl = { power: 'pwNow', water: 'wtNow', garbage: 'garbageS', road: 'roadS' };
let user = null, reports = new Map(), districts = {}, institutions = {}, myVotes = new Set(), filter = null, mapReady = false;
let pending = null;                       // action to resume after sign-in
let probCat = null, photoBlob = null, probAt = null, probAtGps = false, pickResolve = null;

const isLive = r => !r.is_demo && r.status !== 'solved' && (!OUT.has(r.category) || Date.now() - new Date(r.last_seen_at || r.created_at) < LIVE_H * 3600e3);
const areaName = r => r.district && districts[r.district] ? nm(districts[r.district]) : t('city').split(' · ')[0];
const catColor = c => (CATS[c] || CATS.other).color;

/* ---------- toast ---------- */
function toast(msg, ms = 2800) { const el = $('#toast'); el.textContent = msg; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => el.style.display = 'none', ms); }
const openM = id => $(id).classList.add('on'), closeM = id => $(id).classList.remove('on');
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.classList.remove('on'); }));

/* ---------- language ---------- */
function applyLang() {
  setLang(lang);
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  $('#aName').placeholder = t('name'); $('#aEmail').placeholder = t('email'); $('#aPass').placeholder = t('password'); $('#pNote').placeholder = t('note');
  $('#outIco').innerHTML = ic('power', 22); $('#probIco').innerHTML = ic('camera', 22); $('#locBtn').innerHTML = ic('locate', 20);
  document.querySelectorAll('[data-out]').forEach(b => { const k = b.dataset.out; b.style.setProperty('--c', catColor(k)); b.innerHTML = ic(k, 40) + t(short[k]); });
  document.querySelectorAll('[data-prob]').forEach(b => { const k = b.dataset.prob; b.style.setProperty('--c', catColor(k)); b.innerHTML = ic(k, 40) + t(k); });
  $('#retake').innerHTML = ic('camera', 16) + ' ' + t('retake');
  $('#installBtn').innerHTML = ic('plus', 18) + ' ' + t('install'); $('#iosHint').textContent = t('iosHint');
  $('#probTitle').textContent = probCat ? t(probCat) : t('whatProblem');
  renderUser(); render();
}
document.querySelectorAll('.langs button').forEach(b => b.onclick = () => { setLang(b.dataset.l); applyLang(); });

/* ---------- map ---------- */
const SAT = { version: 8,
  sources: { sat: { type: 'raster', tileSize: 256, maxzoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'] },
    lbl: { type: 'raster', tileSize: 256, maxzoom: 18, tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'] } },
  layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#0b1017' } },
    { id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-saturation': -0.15, 'raster-brightness-max': 0.85 } },
    { id: 'lbl', type: 'raster', source: 'lbl', paint: { 'raster-opacity': 0.85 } }] };
const small = innerWidth < 900;
const map = new maplibregl.Map({ container: 'map', style: SAT, center: NKC, zoom: small ? 11.4 : 12.2, minZoom: 10, maxZoom: 18,
  maxBounds: [[-16.45, 17.7], [-15.5, 18.5]], attributionControl: false, dragRotate: false, pitchWithRotate: false });
map.touchZoomRotate.disableRotation();
map.on('error', e => console.warn('map', e?.error?.message));

// meters -> pixels at Nouakchott's latitude
const mpx = m => ['interpolate', ['exponential', 2], ['zoom'], 10, m / 145.6, 18, m / 0.5688];
function geo() {
  const out = [], iss = [];
  for (const r of reports.values()) {
    if (r.is_demo) continue;
    if (filter && r.category !== filter) continue;
    const live = isLive(r);
    const f = { type: 'Feature', geometry: { type: 'Point', coordinates: [r.lng, r.lat] }, properties: { id: r.id, color: live ? catColor(r.category) : '#22c55e', v: r.votes || 1 } };
    if (OUT.has(r.category)) { if (live) out.push(f); } else iss.push({ ...f, properties: { ...f.properties, s: live ? 0 : 1 } });
  }
  return { out: { type: 'FeatureCollection', features: out }, iss: { type: 'FeatureCollection', features: iss } };
}
function pushMap() { if (!mapReady) return; const g = geo(); map.getSource('out').setData(g.out); map.getSource('iss').setData(g.iss); }
map.on('load', () => {
  const empty = { type: 'FeatureCollection', features: [] };
  ['out', 'iss', 'sel', 'me'].forEach(s => map.addSource(s, { type: 'geojson', data: empty }));
  // outages: a soft area about 400 m wide that grows with confirmations
  map.addLayer({ id: 'out-area', type: 'circle', source: 'out', paint: { 'circle-radius': ['max', 16, ['*', mpx(380), ['min', 1.8, ['+', 0.85, ['*', 0.08, ['get', 'v']]]]]],
    'circle-color': ['get', 'color'], 'circle-opacity': 0.22, 'circle-blur': 0.55 } });
  map.addLayer({ id: 'out-ring', type: 'circle', source: 'out', paint: { 'circle-radius': 12, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 2, 'circle-stroke-opacity': 0.7 } });
  map.addLayer({ id: 'out-dot', type: 'circle', source: 'out', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 5, 16, 9], 'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } });
  map.addLayer({ id: 'iss-glow', type: 'circle', source: 'iss', filter: ['==', ['get', 's'], 0], paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 9, 16, 22], 'circle-color': ['get', 'color'], 'circle-opacity': 0.35, 'circle-blur': 1 } });
  map.addLayer({ id: 'iss-dot', type: 'circle', source: 'iss', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, ['case', ['==', ['get', 's'], 1], 3, 5], 16, ['case', ['==', ['get', 's'], 1], 6, 9]],
    'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': ['case', ['==', ['get', 's'], 1], 1, 2], 'circle-opacity': ['case', ['==', ['get', 's'], 1], 0.75, 1] } });
  map.addLayer({ id: 'sel', type: 'circle', source: 'sel', paint: { 'circle-radius': 18, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } });
  map.addLayer({ id: 'me-halo', type: 'circle', source: 'me', paint: { 'circle-radius': 16, 'circle-color': '#3b82f6', 'circle-opacity': 0.2 } });
  map.addLayer({ id: 'me', type: 'circle', source: 'me', paint: { 'circle-radius': 7, 'circle-color': '#3b82f6', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.5 } });
  mapReady = true; pushMap(); requestAnimationFrame(loop);
});
let lastFrame = 0;
function loop(now) {   // gentle pulse on live outages, ~20 fps to save battery
  if (now - lastFrame > 50 && mapReady && !document.hidden) { lastFrame = now; const k = (now % 2400) / 2400;
    map.setPaintProperty('out-ring', 'circle-radius', 10 + k * 26); map.setPaintProperty('out-ring', 'circle-stroke-opacity', 0.75 * (1 - k)); }
  requestAnimationFrame(loop);
}
['out-dot', 'out-area', 'iss-dot'].forEach(l => {
  map.on('click', l, e => { if (document.body.classList.contains('picking')) return; e.preventDefault(); openDetail(e.features[0].properties.id); });
  map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', l, () => map.getCanvas().style.cursor = '');
});
function sheetH() { return small && !document.body.classList.contains('picking') ? $('#sheet').getBoundingClientRect().height : 0; }
function fitPadding() { const h = sheetH(); document.documentElement.style.setProperty('--sheetH', h + 'px');
  map.setPadding({ top: small ? 100 : 110, bottom: h, left: small ? 0 : 420, right: 0 }); }
new ResizeObserver(fitPadding).observe($('#sheet'));
function flyTo(r, z = 15.5) { map.flyTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), z), duration: 1200 }); }

/* ---------- my location ---------- */
function locate(opts = {}) { return new Promise((res, rej) => {
  if (!navigator.geolocation) return rej(new Error('nogeo'));
  navigator.geolocation.getCurrentPosition(p => { const at = { lng: p.coords.longitude, lat: p.coords.latitude, acc: p.coords.accuracy };
    if (mapReady) map.getSource('me').setData({ type: 'Feature', geometry: { type: 'Point', coordinates: [at.lng, at.lat] } }); res(at); },
    rej, { enableHighAccuracy: true, timeout: opts.timeout || 9000, maximumAge: 60000 }); }); }
const inCity = at => at.lat > 17.85 && at.lat < 18.35 && at.lng > -16.2 && at.lng < -15.75;
$('#locBtn').onclick = async () => { try { const at = await locate(); if (!inCity(at)) return toast(t('outside')); map.flyTo({ center: [at.lng, at.lat], zoom: 15, duration: 1200 }); } catch { toast(t('noGps')); } };

/* ---------- pick a place on the map ---------- */
function pickPlace(start) { return new Promise(res => {
  closeM('#probM'); closeM('#outM');
  document.body.classList.add('picking'); fitPadding();
  document.documentElement.style.setProperty('--pickH', $('#pickbar').getBoundingClientRect().height + 'px');
  map.setPadding({ top: 0, bottom: small ? $('#pickbar').getBoundingClientRect().height : 0, left: 0, right: 0 });
  map.flyTo({ center: start ? [start.lng, start.lat] : map.getCenter(), zoom: Math.max(map.getZoom(), 15.5), duration: 800 });
  pickResolve = res;
}); }
function endPick(val) { document.body.classList.remove('picking'); fitPadding(); const r = pickResolve; pickResolve = null; r && r(val); }
$('#pickOk').onclick = () => { const c = map.getCenter(); if (!inCity(c)) return toast(t('outside')); endPick({ lng: c.lng, lat: c.lat }); };
$('#pickCancel').onclick = () => endPick(null);

/* ---------- data ---------- */
async function load() {
  const [{ data: rs }, { data: ds }, { data: is }] = await Promise.all([
    sb.from('reports').select('*').eq('is_demo', false).order('created_at', { ascending: false }).limit(3000),
    sb.from('districts').select('*'), sb.from('institutions').select('*').eq('city_id', 'nouakchott')]);
  (ds || []).forEach(d => districts[d.name] = d); (is || []).forEach(i => institutions[i.id] = i);
  reports = new Map((rs || []).map(r => [r.id, r])); render(); pushMap();
}

/* ---------- render sheet ---------- */
function counts(list) { const c = { power: 0, water: 0, garbage: 0, road: 0 }; for (const r of list) if (isLive(r) && c[r.category] != null) c[r.category]++; return c; }
function render() {
  if (!districts) return;
  const all = [...reports.values()].filter(r => !r.is_demo), c = counts(all);
  $('#stats').innerHTML = KINDS.map(k => `<button class="stat" data-f="${k}" style="--c:${catColor(k)}">${ic(k, 18)}<b class="${c[k] ? '' : 'z'}">${c[k]}</b><span>${t(nowLbl[k])}</span></button>`).join('');
  $('#chips').innerHTML = `<button class="chip ${filter ? '' : 'on'}" data-f="">${t('all')}</button>` +
    KINDS.map(k => `<button class="chip ${filter === k ? 'on' : ''}" data-f="${k}" style="--c:${catColor(k)}">${ic(k, 15)}${t(short[k])} <b>${c[k]}</b></button>`).join('');
  // per-area table
  const rows = Object.values(districts).map(d => { const cc = counts(all.filter(r => r.district === d.name)); return { d, cc, sum: KINDS.reduce((a, k) => a + cc[k], 0) }; })
    .sort((a, b) => (filter ? b.cc[filter] - a.cc[filter] : 0) || b.sum - a.sum || nm(a.d).localeCompare(nm(b.d)));
  $('#areas').innerHTML = `<div class="arow h"><span></span>${KINDS.map(k => `<span class="c" style="color:${catColor(k)}" title="${t(k)}">${ic(k, 15)}</span>`).join('')}</div>` +
    rows.map(({ d, cc }) => `<button class="arow" data-area="${d.name}"><span class="n">${esc(nm(d))}</span>${KINDS.map(k => `<span class="c ${cc[k] ? 'p' : 'z'}" style="--c:${catColor(k)}">${cc[k] || '·'}</span>`).join('')}</button>`).join('');
  const last = all.filter(r => !filter || r.category === filter).sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 40);
  $('#latest').innerHTML = last.length ? last.map(r => `<button class="item" data-open="${r.id}" style="--c:${isLive(r) ? catColor(r.category) : '#22c55e'}"><span class="ib">${ic(r.category, 18)}</span>
    <div><b>${t(r.category)}</b><small>${esc(areaName(r))} · ${ago(r.created_at)}${r.votes > 1 ? ` · ${r.votes} ${t('confirms')}` : ''}${isLive(r) ? '' : ' · ' + t('solvedS')}</small></div>${r.photo_url ? `<img src="${esc(r.photo_url)}" loading="lazy" alt="">` : ''}</button>`).join('')
    : `<div class="empty">${t(all.length ? 'emptyF' : 'empty')}</div>`;
}
function setFilter(f) { filter = f || null; render(); pushMap(); }
$('#chips').onclick = e => { const b = e.target.closest('[data-f]'); if (b) setFilter(b.dataset.f === filter ? null : b.dataset.f); };
$('#stats').onclick = e => { const b = e.target.closest('[data-f]'); if (b) setFilter(b.dataset.f === filter ? null : b.dataset.f); };
$('#grab').onclick = () => $('#sheet').classList.toggle('open');
let ty = null; $('#grab').addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
$('#grab').addEventListener('touchend', e => { if (ty == null) return; const dy = e.changedTouches[0].clientY - ty; ty = null; if (Math.abs(dy) > 25) { e.preventDefault(); $('#sheet').classList.toggle('open', dy < 0); } });
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return;
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); $('#areas').hidden = b.dataset.tab !== 'areas'; $('#latest').hidden = b.dataset.tab !== 'latest'; };
$('#areas').onclick = e => { const b = e.target.closest('[data-area]'); if (!b) return; const d = districts[b.dataset.area]; if (small) $('#sheet').classList.remove('open'); map.flyTo({ center: [d.lng, d.lat], zoom: 14, duration: 1200 }); };
$('#latest').onclick = e => { const b = e.target.closest('[data-open]'); if (!b) return; if (small) $('#sheet').classList.remove('open'); openDetail(b.dataset.open, true); };

/* ---------- detail card ---------- */
let detId = null;
function openDetail(id, fly) {
  const r = reports.get(id); if (!r) return; detId = id;
  map.getSource('sel')?.setData({ type: 'Feature', geometry: { type: 'Point', coordinates: [r.lng, r.lat] } });
  if (fly) flyTo(r);
  const live = isLive(r), outg = OUT.has(r.category), inst = institutions[r.institution_id], voted = myVotes.has(r.id);
  const stLbl = r.status === 'solved' ? t('solved_s') : outg && !live ? t('solvedS') : t(r.status);
  $('#det').style.setProperty('--c', live ? catColor(r.category) : '#22c55e');
  $('#det').innerHTML = `<div class="dh"><span class="ib">${ic(r.category, 24)}</span><div><h3>${t(r.category)}</h3><small>${esc(areaName(r))} · ${ago(r.created_at)}</small></div><span class="st ${live ? r.status : 'solved'}">${stLbl}</span></div>
    ${r.photo_url ? `<img class="dimg" src="${esc(r.photo_url)}" alt="">` : ''}${r.note ? `<p>${esc(r.note)}</p>` : ''}
    <div class="facts"><div><b>${r.votes || 1}</b><span>${t('confirms')}</span></div><div><b>${ago(outg ? (r.last_seen_at || r.created_at) : r.created_at)}</b><span>${outg ? t('lastSeen') : t('since')}</span></div></div>
    ${inst ? `<p class="mut small">${ic('building', 14)} ${t('to')} ${esc(nm(inst))}</p>` : ''}
    ${live ? `<div class="row"><button class="btn ${voted ? '' : 'pri'}" id="dVote" ${voted && !outg ? 'disabled' : ''}>${ic('up', 16)} ${outg ? t('stillOut') : voted ? t('voted') : t('metoo')}</button>${outg ? `<button class="btn" id="dBack">${t('back')}</button>` : ''}</div>` : ''}
    <button class="btn ghost full" data-close>${t('close')}</button>`;
  openM('#detM');
  $('#dVote') && ($('#dVote').onclick = () => outg ? stillOut(r) : vote(r));
  $('#dBack') && ($('#dBack').onclick = () => restored(r));
}
$('#detM').addEventListener('click', e => { if (!$('#detM').classList.contains('on')) { detId = null; map.getSource('sel')?.setData({ type: 'FeatureCollection', features: [] }); } });
function refreshDetail() { if (detId && $('#detM').classList.contains('on')) openDetail(detId); }

/* ---------- auth ---------- */
function needUser(then) { if (user) return true; pending = then; closeM('#outM'); closeM('#probM'); closeM('#detM'); openM('#authM'); return false; }
async function setUser(u) { user = u; renderUser();
  if (u) { const { data } = await sb.from('votes').select('report_id').eq('user_id', u.id); myVotes = new Set((data || []).map(v => v.report_id));
    if (pending) { const p = pending; pending = null; closeM('#authM'); p(); } } else myVotes = new Set(); }
function renderUser() {
  const n = user ? (user.user_metadata?.full_name || user.user_metadata?.name || user.email.split('@')[0]) : '';
  const av = user?.user_metadata?.avatar_url;
  $('#menuBtn').innerHTML = av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ic(user ? 'user' : 'user', 20);
  const mineN = user ? [...reports.values()].filter(r => r.user_id === user.id).length : 0;
  $('#who').innerHTML = user ? `<span class="av">${av ? `<img class="av" src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ic('user', 22)}</span><div><b>${esc(n)}</b><small>${mineN} · ${t('mine')}</small></div><button class="btn" id="outU">${t('signout')}</button>`
    : `<span class="av">${ic('user', 22)}</span><div><b>${t('guest')}</b><small>${t('guestSub')}</small></div><button class="btn pri" id="inU">${t('signin')}</button>`;
  $('#outU') && ($('#outU').onclick = async () => { await sb.auth.signOut(); closeM('#menuM'); });
  $('#inU') && ($('#inU').onclick = () => { closeM('#menuM'); openM('#authM'); });
}
sb.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
sb.auth.onAuthStateChange((_e, s) => { if ((s?.user?.id || null) !== (user?.id || null)) setUser(s?.user || null); });
$('#menuBtn').onclick = () => { renderUser(); openM('#menuM'); };
$('#aGo').onclick = async () => {
  const email = $('#aEmail').value.trim(), password = $('#aPass').value, name = $('#aName').value.trim();
  if (!email || password.length < 6) return toast(t('password'));
  $('#aGo').disabled = true;
  let { data, error } = await sb.auth.signUp({ email, password, options: { data: { name } } });
  if (error && /registered|exists/i.test(error.message)) ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
  else if (!error && !data.session) ({ data, error } = await sb.auth.signInWithPassword({ email, password }));
  $('#aGo').disabled = false;
  if (error) return toast(error.message);
  closeM('#authM');
};
$('#gGo').onclick = async () => { if (pending) sessionStorage.setItem('resume', pending.name || ''); const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/' } }); if (error) toast(error.message); };
$('#authM').addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target === $('#authM')) pending = null; });

/* ---------- outage: two taps ---------- */
$('#outBtn').onclick = function openOutage() { if (!needUser(openOutage)) return; openM('#outM'); };
document.querySelectorAll('[data-out]').forEach(b => b.onclick = async () => {
  const cat = b.dataset.out; document.querySelectorAll('[data-out]').forEach(x => x.disabled = true); toast(t('locating'), 9000);
  let at = null; try { at = await locate(); if (!inCity(at)) at = null; } catch {}
  document.querySelectorAll('[data-out]').forEach(x => x.disabled = false);
  if (!at) { toast(t('noGps')); at = await pickPlace(); if (!at) return; }
  closeM('#outM');
  const { data: id, error } = await sb.rpc('report_outage', { cat, la: at.lat, lo: at.lng });
  if (error) return toast(/outside/.test(error.message) ? t('outside') : error.message);
  const existed = reports.has(id) && reports.get(id).user_id !== user.id;
  myVotes.add(id); toast(existed ? t('outJoined') : t('outSent'));
  await refreshOne(id); const r = reports.get(id); if (r) flyTo(r, 15);
});
async function refreshOne(id) { const { data } = await sb.from('reports').select('*').eq('id', id).maybeSingle(); if (data) { reports.set(id, data); render(); pushMap(); refreshDetail(); } }
async function stillOut(r) {
  if (!needUser(() => openDetail(r.id))) return;
  const { error } = await sb.rpc('report_outage', { cat: r.category, la: r.lat, lo: r.lng });
  if (error) return toast(error.message); myVotes.add(r.id); toast(t('outJoined')); refreshOne(r.id);
}
async function restored(r) {
  if (!needUser(() => openDetail(r.id))) return;
  const { error } = await sb.rpc('mark_restored', { rid: r.id }); if (error) return toast(error.message);
  toast(t('backDone')); closeM('#detM'); refreshOne(r.id);
}
async function vote(r) {
  if (!needUser(() => openDetail(r.id))) return;
  if (myVotes.has(r.id)) return toast(t('already'));
  myVotes.add(r.id); r.votes++; refreshDetail();
  const { error } = await sb.from('votes').insert({ report_id: r.id });
  if (error && error.code !== '23505') { myVotes.delete(r.id); r.votes--; toast(error.message); }
  refreshOne(r.id);
}

/* ---------- problem with a photo ---------- */
function resetProb() { probCat = null; photoBlob = null; probAt = null; $('#probTiles').hidden = false; $('#probForm').hidden = true; $('#probCancel').hidden = false; $('#pNote').value = ''; $('#probTitle').textContent = t('whatProblem'); $('#photo').value = ''; }
$('#probBtn').onclick = function openProb() { if (!needUser(openProb)) return; resetProb(); openM('#probM'); };
document.querySelectorAll('[data-prob]').forEach(b => b.onclick = () => { probCat = b.dataset.prob; $('#probTitle').textContent = t(probCat); $('#photo').click();
  locate().then(at => { if (!probAt && inCity(at)) { probAt = at; probAtGps = true; locTxt(); } }).catch(() => {}); });
$('#retake').onclick = () => $('#photo').click();
$('#photo').onchange = async e => { const f = e.target.files[0]; if (!f) return;
  try { photoBlob = await shrink(f); } catch { photoBlob = f; }
  $('#shotImg').src = URL.createObjectURL(photoBlob); $('#probTiles').hidden = true; $('#probForm').hidden = false; $('#probCancel').hidden = true; locTxt(); };
function locTxt() { $('#locTxt').innerHTML = ic('locate', 15) + ' ' + (probAt ? (probAtGps ? t('here') : t('picked')) : t('locating')); }
$('#adjust').onclick = async () => { const at = await pickPlace(probAt); if (at) { probAt = at; probAtGps = false; } openM('#probM'); locTxt(); };
async function shrink(file) { const img = await createImageBitmap(file); const s = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.75)); }
$('#pSend').onclick = async () => {
  if (!photoBlob) return toast(t('photoNeeded'));
  if (!probAt) { const at = await pickPlace(); openM('#probM'); if (!at) return; probAt = at; probAtGps = false; locTxt(); }
  $('#pSend').disabled = true;
  try {
    const path = `${user.id}/${Date.now()}.jpg`;
    const up = await sb.storage.from('photos').upload(path, photoBlob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const photo_url = sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
    const { data, error } = await sb.from('reports').insert({ category: probCat, note: $('#pNote').value.trim() || null, lat: probAt.lat, lng: probAt.lng, photo_url }).select().single();
    if (error) throw error;
    reports.set(data.id, data); myVotes.add(data.id); render(); pushMap(); closeM('#probM'); toast(t('sent')); flyTo(data, 15.5);
  } catch (e) { toast(/outside_city/.test(e.message) ? t('outside') : /photo_required/.test(e.message) ? t('photoNeeded') : e.message || 'Error'); }
  finally { $('#pSend').disabled = false; }
};

/* ---------- realtime + presence ---------- */
const me = crypto.randomUUID();
const ch = sb.channel('nabd', { config: { presence: { key: me } } });
ch.on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, p => {
  if (p.eventType === 'DELETE') reports.delete(p.old.id);
  else { if (p.new.is_demo) return; const isNew = !reports.has(p.new.id); reports.set(p.new.id, p.new);
    if (isNew && p.new.user_id !== user?.id) toast(`${t(p.new.category)} · ${areaName(p.new)}`); }
  render(); pushMap(); refreshDetail();
});
let presT = null;
ch.on('presence', { event: 'sync' }, () => { clearTimeout(presT); presT = setTimeout(() => $('#online').textContent = Object.keys(ch.presenceState()).length, 400); });
ch.subscribe(async s => { if (s === 'SUBSCRIBED') await ch.track({ at: Date.now() }); });
setInterval(() => { if (ch.state !== 'joined') load(); else { render(); pushMap(); } }, 60000);   // also expires old outages
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });

/* ---------- install as an app ---------- */
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
$('#installBtn').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('#installBtn').hidden = true; };
if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) $('#iosHint').hidden = false;
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));

applyLang(); load(); fitPadding();
