import { sb } from '/config.js';
import { CATS, T, t, lang, setLang, nm, ago, esc } from '/i18n.js';
import { ic } from '/icons.js';

/* ---------- strings ---------- */
Object.assign(T.ar, { appname:'نبض', city:'نواكشوط', all:'الكل', probBtn:'صوّر مشكلة', probSub:'نفايات، طريق أو إنارة',
  garbageS:'نفايات', roadS:'طرق', lightS:'إنارة', areas:'الأحياء', latest:'آخر البلاغات', week:'هذا الأسبوع', solvedN:'تم حلها', openN:'مفتوحة',
  stepPhoto:'صوّر المشكلة', photoHelp:'الصورة إلزامية. صوّر المشكلة من مكانها حتى يُلتقط الموقع تلقائيًا.', takePhoto:'افتح الكاميرا', retake:'صورة أخرى',
  stepType:'ما نوع المشكلة؟', stepSend:'تأكيد وإرسال', locating:'جارٍ تحديد موقعك…', here:'موقعك الحالي', picked:'المكان الذي اخترته', noLoc:'لم يُحدد الموقع', adjust:'تعديل المكان',
  acc:'دقة', moveMap:'حرّك الخريطة أو اضغط على المكان حتى يكون الدبوس فوق المشكلة', confirmHere:'هنا بالضبط', useGps:'موقعي', noGps:'لم نستطع تحديد موقعك. اسمح للمتصفح بالوصول إلى الموقع أو اختر المكان على الخريطة.',
  dupQ:'يوجد بلاغ قريب من نفس النوع. هل هي نفس المشكلة؟', dupNo:'لا، مشكلة أخرى', metoo:'نعم، أنا أيضًا', joined:'تم. أُضيف صوتك إلى البلاغ الموجود.',
  photoNeeded:'التقط صورة أولًا', outside:'هذا المكان خارج نواكشوط', sentTo:'سيصل البلاغ إلى', confirms:'تأكيدات', since:'منذ', fixedPhoto:'صورة بعد الإصلاح',
  empty:'لا توجد بلاغات بعد. كن أول من يبلّغ في حيّك.', emptyF:'لا شيء هنا الآن.', mineEmpty:'لم تبلّغ عن شيء بعد.', install:'ثبّت التطبيق على هاتفك', iosHint:'على iPhone: اضغط زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية».',
  close:'إغلاق', privacy:'الخصوصية', signinTitle:'سجّل الدخول مرة واحدة', authwhy:'نحتاج حسابك لنخبرك عندما تُحل مشكلتك. التصفح مفتوح للجميع.', guest:'زائر', guestSub:'سجّل لتبلّغ', mine:'بلاغاتي', solvedS:'تم الحل',
  geoDenied:'الموقع مرفوض لهذا الموقع.', geoFixIos:'على iPhone: الإعدادات ← الخصوصية والأمان ← خدمات الموقع ← مواقع Safari ← «أثناء الاستخدام»، ثم في Safari اضغط «aA» ← إعدادات الموقع ← الموقع ← السماح.', geoFixAndroid:'على Android: اضغط القفل بجانب العنوان ← الأذونات ← الموقع ← السماح، وتأكد أن GPS مفعّل.',
  geoOff:'لا إشارة GPS. تأكد أن خدمات الموقع مفعّلة واخرج إلى مكان مكشوف.', geoTimeout:'تأخر GPS كثيرًا. حاول مرة أخرى أو حدّد المكان على الخريطة.', geoInsecure:'الموقع يعمل فقط عبر https.',
  area:'الحي', areaOpen:'بلاغات مفتوحة', areaSolved:'تم حلها', areaReports:'بلاغات الحي', tapArea:'اضغط على حي لترى بلاغاته' });
Object.assign(T.fr, { appname:'Nabd', city:'Nouakchott', all:'Tout', probBtn:'Photographier un problème', probSub:'Ordures, route ou éclairage',
  garbageS:'Ordures', roadS:'Routes', lightS:'Éclairage', areas:'Quartiers', latest:'Récents', week:'cette semaine', solvedN:'résolus', openN:'ouverts',
  stepPhoto:'Photographiez le problème', photoHelp:'La photo est obligatoire. Prenez-la sur place pour que la position soit relevée automatiquement.', takePhoto:'Ouvrir l’appareil photo', retake:'Reprendre',
  stepType:'Quel problème ?', stepSend:'Vérifier et envoyer', locating:'Localisation…', here:'Votre position', picked:'Lieu choisi', noLoc:'Lieu non défini', adjust:'Modifier le lieu',
  acc:'précision', moveMap:'Déplacez la carte ou touchez le lieu pour placer l’épingle sur le problème', confirmHere:'Ici', useGps:'Ma position', noGps:'Position introuvable. Autorisez la localisation dans le navigateur, ou choisissez le lieu sur la carte.',
  dupQ:'Un signalement du même type existe tout près. Est-ce le même problème ?', dupNo:'Non, un autre problème', metoo:'Oui, moi aussi', joined:'C’est fait. Votre voix est ajoutée au signalement existant.',
  photoNeeded:'Prenez d’abord une photo', outside:'Ce lieu est hors de Nouakchott', sentTo:'Le signalement ira à', confirms:'confirmations', since:'depuis', fixedPhoto:'Photo après réparation',
  empty:'Aucun signalement pour l’instant. Soyez le premier dans votre quartier.', emptyF:'Rien ici pour l’instant.', mineEmpty:'Vous n’avez rien signalé pour l’instant.', install:'Installer l’app sur le téléphone', iosHint:'Sur iPhone : touchez Partager dans Safari, puis « Sur l’écran d’accueil ».',
  close:'Fermer', privacy:'Confidentialité', signinTitle:'Connectez-vous une fois', authwhy:'Votre compte sert à vous prévenir quand le problème est résolu. La carte est ouverte à tous.', guest:'Visiteur', guestSub:'Connectez-vous pour signaler', mine:'Mes signalements', solvedS:'Résolu',
  geoDenied:'La localisation est refusée pour ce site.', geoFixIos:'Sur iPhone : Réglages → Confidentialité et sécurité → Service de localisation → Sites web Safari → « Lorsque l’app est active », puis dans Safari « aA » → Réglages du site → Position → Autoriser.', geoFixAndroid:'Sur Android : touchez le cadenas près de l’adresse → Autorisations → Position → Autoriser, et vérifiez que le GPS est activé.',
  geoOff:'Pas de signal GPS. Vérifiez que la localisation est activée et sortez à l’air libre.', geoTimeout:'Le GPS met trop de temps. Réessayez ou placez le lieu sur la carte.', geoInsecure:'La localisation ne marche qu’en https.',
  area:'Quartier', areaOpen:'signalements ouverts', areaSolved:'résolus', areaReports:'Signalements du quartier', tapArea:'Touchez un quartier pour voir ses signalements' });
Object.assign(T.en, { appname:'Nabd', city:'Nouakchott', all:'All', probBtn:'Photo a problem', probSub:'Garbage, road or street light',
  garbageS:'Garbage', roadS:'Roads', lightS:'Lights', areas:'Areas', latest:'Latest', week:'this week', solvedN:'solved', openN:'open',
  stepPhoto:'Photo the problem', photoHelp:'A photo is required. Take it at the spot so the location is captured automatically.', takePhoto:'Open the camera', retake:'Retake',
  stepType:'What kind of problem?', stepSend:'Check and send', locating:'Finding your location…', here:'Your location', picked:'Place you picked', noLoc:'No location yet', adjust:'Change place',
  acc:'accuracy', moveMap:'Move the map or tap the spot so the pin sits on the problem', confirmHere:'Right here', useGps:'My location', noGps:'Could not find your location. Allow location in the browser, or pick the place on the map.',
  dupQ:'A report of the same kind exists very close. Is it the same problem?', dupNo:'No, a different problem', metoo:'Yes, me too', joined:'Done. Your voice was added to the existing report.',
  photoNeeded:'Take a photo first', outside:'This place is outside Nouakchott', sentTo:'This report goes to', confirms:'confirmations', since:'since', fixedPhoto:'Photo after the fix',
  empty:'No reports yet. Be the first in your area.', emptyF:'Nothing here right now.', mineEmpty:'You have not reported anything yet.', install:'Install the app on your phone', iosHint:'On iPhone: tap Share in Safari, then “Add to Home Screen”.',
  close:'Close', privacy:'Privacy', signinTitle:'Sign in once', authwhy:'Your account lets us tell you when the problem is fixed. Browsing is open to all.', guest:'Guest', guestSub:'Sign in to report', mine:'My reports', solvedS:'Solved',
  geoDenied:'Location is blocked for this site.', geoFixIos:'On iPhone: Settings → Privacy & Security → Location Services → Safari Websites → “While Using”, then in Safari tap “aA” → Website Settings → Location → Allow.', geoFixAndroid:'On Android: tap the lock next to the address → Permissions → Location → Allow, and check GPS is on.',
  geoOff:'No GPS signal. Check location services are on and step outside.', geoTimeout:'GPS took too long. Try again or place the spot on the map.', geoInsecure:'Location only works over https.',
  area:'Area', areaOpen:'open reports', areaSolved:'solved', areaReports:'Reports in this area', tapArea:'Tap an area to see its reports' });

const $ = s => document.querySelector(s);
const NKC = [-15.9785, 18.0858];
const KINDS = ['garbage', 'road', 'light'];
const short = { garbage: 'garbageS', road: 'roadS', light: 'lightS' };
let user = null, reports = new Map(), districts = {}, institutions = {}, myVotes = new Set(), filter = null, mapReady = false;
let pending = null;
const live = r => !r.is_demo && r.status !== 'solved';
const areaName = r => r.district && districts[r.district] ? nm(districts[r.district]) : t('city');
const catColor = c => (CATS[c] || CATS.other).color;
const stColor = r => live(r) ? (r.status === 'in_progress' ? '#f5b82e' : catColor(r.category)) : '#22c55e';
const stLabel = r => t(r.status === 'solved' ? 'solved_s' : r.status);

/* ---------- small helpers ---------- */
function toast(msg, ms = 2800) { const el = $('#toast'); el.textContent = msg; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => el.style.display = 'none', ms); }
const openM = id => $(id).classList.add('on'), closeM = id => $(id).classList.remove('on');
document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) m.classList.remove('on'); }));

function applyLang() {
  setLang(lang);
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
  $('#pNote').placeholder = t('note');
  $('#probIco').innerHTML = ic('camera', 22); $('#locBtn').innerHTML = ic('locate', 20);
  $('#camBtn').innerHTML = ic('camera', 44) + t('takePhoto');
  document.querySelectorAll('[data-prob]').forEach(b => { const k = b.dataset.prob; b.style.setProperty('--c', catColor(k)); b.innerHTML = ic(k, 32) + t(k); });
  $('#retake').innerHTML = ic('camera', 16) + ' ' + t('retake'); $('#pickGps').innerHTML = ic('locate', 16) + ' ' + t('useGps'); $('#pickTxt').textContent = t('moveMap');
  $('#mineBtn').innerHTML = ic('user', 18) + ' ' + t('mine');
  $('#installBtn').innerHTML = ic('plus', 18) + ' ' + t('install'); $('#iosHint').textContent = t('iosHint');
  setStep(step);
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

function geo() {
  const f = [];
  for (const r of reports.values()) {
    if (r.is_demo || (filter && r.category !== filter)) continue;
    f.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [r.lng, r.lat] }, properties: { id: r.id, color: stColor(r), s: live(r) ? 0 : 1 } });
  }
  return { type: 'FeatureCollection', features: f };
}
function pushMap() { if (mapReady) { map.getSource('iss').setData(geo()); renderBubbles(); } }
map.on('load', () => {
  const empty = { type: 'FeatureCollection', features: [] };
  ['iss', 'sel', 'me'].forEach(s => map.addSource(s, { type: 'geojson', data: empty }));
  map.addLayer({ id: 'iss-glow', type: 'circle', source: 'iss', filter: ['==', ['get', 's'], 0], paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 10, 16, 24], 'circle-color': ['get', 'color'], 'circle-opacity': 0.35, 'circle-blur': 1 } });
  map.addLayer({ id: 'iss-dot', type: 'circle', source: 'iss', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, ['case', ['==', ['get', 's'], 1], 3.5, 5.5], 16, ['case', ['==', ['get', 's'], 1], 6, 9]],
    'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': ['case', ['==', ['get', 's'], 1], 1, 2], 'circle-opacity': ['case', ['==', ['get', 's'], 1], 0.8, 1] } });
  map.addLayer({ id: 'sel', type: 'circle', source: 'sel', paint: { 'circle-radius': 18, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } });
  map.addLayer({ id: 'me-halo', type: 'circle', source: 'me', paint: { 'circle-radius': 16, 'circle-color': '#3b82f6', 'circle-opacity': 0.2 } });
  map.addLayer({ id: 'me', type: 'circle', source: 'me', paint: { 'circle-radius': 7, 'circle-color': '#3b82f6', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.5 } });
  mapReady = true; pushMap();
});
map.on('click', 'iss-dot', e => { if (picking) return; openDetail(e.features[0].properties.id); });
/* district bubbles (HTML markers: no font glyphs needed) */
const bubbles = {};
function renderBubbles() {
  if (!mapReady) return; const all = [...reports.values()].filter(r => !r.is_demo), z = map.getZoom();
  for (const d of Object.values(districts)) {
    const cc = counts(all.filter(r => r.district === d.name)), n = filter ? cc[filter] : KINDS.reduce((a, k) => a + cc[k], 0);
    let b = bubbles[d.name];
    if (!b) { const el = document.createElement('button'); el.className = 'bub'; el.onclick = e => { e.stopPropagation(); if (!picking) openArea(d.name); };
      b = bubbles[d.name] = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([d.lng, d.lat]).addTo(map); }
    const el = b.getElement(); el.innerHTML = `<b class="${n ? '' : 'z'}">${n}</b><span>${esc(nm(d))}</span>`;
    el.classList.toggle('hide', z >= 14.2 || picking); el.style.setProperty('--c', filter ? catColor(filter) : '#3b82f6');
  }
}
map.on('zoom', renderBubbles);
function openArea(name) {
  const d = districts[name]; if (!d) return;
  const list = [...reports.values()].filter(r => !r.is_demo && r.district === name).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const cc = counts(list), solved = list.filter(r => r.status === 'solved').length;
  $('#areaCard').innerHTML = `<div class="dh"><span class="ib" style="--c:#3b82f6">${ic('map', 24)}</span><div><h3>${esc(nm(d))}</h3><small>${list.filter(live).length} ${t('areaOpen')} · ${solved} ${t('areaSolved')}</small></div></div>
    <div class="kinds">${KINDS.map(k => `<div class="stat" style="--c:${catColor(k)}">${ic(k, 18)}<b class="${cc[k] ? '' : 'z'}">${cc[k]}</b><span>${t(short[k])}</span></div>`).join('')}</div>
    <div class="list areaList">${itemList(list, 'emptyF')}</div>
    <button class="btn ghost full" data-close>${t('close')}</button>`;
  openM('#areaM'); map.flyTo({ center: [d.lng, d.lat], zoom: Math.max(map.getZoom(), 13.5), duration: 900 });
}
map.on('mouseenter', 'iss-dot', () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', 'iss-dot', () => map.getCanvas().style.cursor = '');
map.on('click', e => { if (picking) map.easeTo({ center: e.lngLat, duration: 400 }); });   // tap moves the pin
function sheetH() { return small && !picking ? $('#sheet').getBoundingClientRect().height : 0; }
function fitPadding() { const h = sheetH(); document.documentElement.style.setProperty('--sheetH', h + 'px'); map.setPadding({ top: small ? 100 : 110, bottom: h, left: small ? 0 : 420, right: 0 }); }
new ResizeObserver(fitPadding).observe($('#sheet'));
function flyTo(r, z = 15.5) { map.flyTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), z), duration: 1200 }); }

/* ---------- location ---------- */
const inCity = at => at.lat > 17.85 && at.lat < 18.35 && at.lng > -16.2 && at.lng < -15.75;
let lastFix = null, geoWatch = null;
// Resolves on the FIRST fix (so the map moves at once) and keeps refining through onFix for a few seconds.
function locate(timeout = 10000, onFix) { return new Promise((res, rej) => {
  if (!navigator.geolocation) return rej({ code: 0 });
  if (!isSecureContext) return rej({ code: 9 });
  if (geoWatch != null) navigator.geolocation.clearWatch(geoWatch);
  let first = true, best = null;
  const stop = () => { if (geoWatch != null) navigator.geolocation.clearWatch(geoWatch); geoWatch = null; clearTimeout(tm); };
  geoWatch = navigator.geolocation.watchPosition(p => {
    const at = { lng: p.coords.longitude, lat: p.coords.latitude, acc: Math.round(p.coords.accuracy) };
    if (!best || at.acc <= best.acc) { best = at; lastFix = at; onFix && onFix(at); }
    if (mapReady) map.getSource('me').setData({ type: 'Feature', geometry: { type: 'Point', coordinates: [at.lng, at.lat] } });
    if (first) { first = false; res(at); }
    if (at.acc <= 25) stop();
  }, err => { if (first) { first = false; stop(); rej(err); } }, { enableHighAccuracy: true, timeout, maximumAge: 15000 });
  const tm = setTimeout(() => { stop(); if (first) { first = false; rej({ code: 3 }); } }, timeout);
}); }
const iOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
function geoMsg(err) {
  const c = err?.code;
  if (c === 1) return t('geoDenied') + ' ' + t(iOS ? 'geoFixIos' : 'geoFixAndroid');
  if (c === 2) return t('geoOff');
  if (c === 3) return t('geoTimeout');
  if (c === 9) return t('geoInsecure');
  return t('noGps');
}
async function checkPerm() { try { const p = await navigator.permissions?.query({ name: 'geolocation' }); return p?.state; } catch { return null; } }
$('#locBtn').onclick = async () => { $('#locBtn').classList.add('busy');
  try { const at = await locate(10000, a => map.easeTo({ center: [a.lng, a.lat], duration: 500 })); if (!inCity(at)) toast(t('outside')); else map.flyTo({ center: [at.lng, at.lat], zoom: 15.5, duration: 1000 }); }
  catch (e) { toast(geoMsg(e), 7000); } $('#locBtn').classList.remove('busy'); };

/* ---------- pick a place on the map ---------- */
let picking = false, pickResolve = null;
function pickPlace(start) { return new Promise(res => {
  closeM('#probM'); picking = true; document.body.classList.add('picking'); fitPadding(); renderBubbles();
  const ph = $('#pickbar').getBoundingClientRect().height;
  document.documentElement.style.setProperty('--pickH', ph + 'px');
  map.setPadding({ top: 0, bottom: small ? ph : 0, left: 0, right: 0 });
  map.flyTo({ center: start ? [start.lng, start.lat] : map.getCenter(), zoom: Math.max(map.getZoom(), 16), duration: 700 });
  pickResolve = res;
}); }
function endPick(val) { picking = false; document.body.classList.remove('picking'); fitPadding(); renderBubbles(); const r = pickResolve; pickResolve = null; r && r(val); }
$('#pickOk').onclick = () => { const c = map.getCenter(); if (!inCity(c)) return toast(t('outside')); endPick({ lng: c.lng, lat: c.lat, acc: 0 }); };
$('#pickCancel').onclick = () => endPick(null);
$('#pickGps').onclick = async () => { $('#pickGps').disabled = true; $('#pickTxt').textContent = t('locating');
  try { const at = await locate(10000, a => map.easeTo({ center: [a.lng, a.lat], zoom: Math.max(map.getZoom(), 16.5), duration: 500 })); $('#pickTxt').textContent = `${t('here')} · ${t('acc')} ${at.acc} m. ${t('moveMap')}`; }
  catch (e) { $('#pickTxt').textContent = geoMsg(e); } $('#pickGps').disabled = false; };

/* ---------- data ---------- */
async function load() {
  const [{ data: rs }, { data: ds }, { data: is }] = await Promise.all([
    sb.from('reports').select('*').eq('is_demo', false).order('created_at', { ascending: false }).limit(3000),
    sb.from('districts').select('*'), sb.from('institutions').select('*').eq('city_id', 'nouakchott')]);
  (ds || []).forEach(d => districts[d.name] = d); (is || []).forEach(i => institutions[i.id] = i);
  reports = new Map((rs || []).map(r => [r.id, r])); render(); pushMap();
}
async function refreshOne(id) { const { data } = await sb.from('reports').select('*').eq('id', id).maybeSingle(); if (data) { reports.set(id, data); render(); pushMap(); refreshDetail(); } }

/* ---------- sheet ---------- */
const WEEK = 7 * 864e5;
function counts(list) { const c = { garbage: 0, road: 0, light: 0 }; for (const r of list) if (live(r) && c[r.category] != null) c[r.category]++; return c; }
function render() {
  const all = [...reports.values()].filter(r => !r.is_demo), c = counts(all);
  const week = all.filter(r => Date.now() - new Date(r.created_at) < WEEK).length, solved = all.filter(r => r.status === 'solved').length, open = all.filter(live).length;
  $('#stats').innerHTML = `<div class="stat"><b>${week}</b><span>${t('week')}</span></div><div class="stat" style="--c:#fb7185"><b class="${open ? '' : 'z'}" style="color:${open ? '#fb7185' : ''}">${open}</b><span>${t('openN')}</span></div><div class="stat" style="--c:#22c55e"><b class="${solved ? '' : 'z'}" style="color:${solved ? '#4ade80' : ''}">${solved}</b><span>${t('solvedN')}</span></div>`;
  $('#chips').innerHTML = `<button class="chip ${filter ? '' : 'on'}" data-f="">${t('all')}</button>` +
    KINDS.map(k => `<button class="chip ${filter === k ? 'on' : ''}" data-f="${k}" style="--c:${catColor(k)}">${ic(k, 15)}${t(short[k])} <b>${c[k]}</b></button>`).join('');
  const rows = Object.values(districts).map(d => { const cc = counts(all.filter(r => r.district === d.name)); return { d, cc, sum: KINDS.reduce((a, k) => a + cc[k], 0) }; })
    .sort((a, b) => (filter ? b.cc[filter] - a.cc[filter] : 0) || b.sum - a.sum || nm(a.d).localeCompare(nm(b.d)));
  $('#areas').innerHTML = `<div class="arow h"><span></span>${KINDS.map(k => `<span class="c" style="color:${catColor(k)}">${ic(k, 15)}</span>`).join('')}</div>` +
    rows.map(({ d, cc }) => `<button class="arow" data-area="${d.name}"><span class="n">${esc(nm(d))}</span>${KINDS.map(k => `<span class="c ${cc[k] ? 'p' : 'z'}" style="--c:${catColor(k)}">${cc[k] || '·'}</span>`).join('')}</button>`).join('');
  $('#latest').innerHTML = itemList(all.filter(r => !filter || r.category === filter).slice(0, 40), all.length ? 'emptyF' : 'empty');
}
function itemList(list, emptyKey) {
  return list.length ? list.map(r => `<button class="item" data-open="${r.id}" style="--c:${stColor(r)}"><span class="ib">${ic(r.category, 18)}</span>
    <div><b>${t(r.category)}</b><small>${esc(areaName(r))} · ${ago(r.created_at)}${r.votes > 1 ? ` · ${r.votes} ${t('confirms')}` : ''}</small></div><span class="st ${r.status}">${stLabel(r)}</span>${r.photo_url ? `<img src="${esc(r.photo_url)}" loading="lazy" alt="">` : ''}</button>`).join('')
    : `<div class="empty">${t(emptyKey)}</div>`;
}
function setFilter(f) { filter = f || null; render(); pushMap(); }
$('#chips').onclick = e => { const b = e.target.closest('[data-f]'); if (b) setFilter(b.dataset.f === filter ? null : b.dataset.f); };
$('#grab').onclick = () => $('#sheet').classList.toggle('open');
let ty = null; $('#grab').addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
$('#grab').addEventListener('touchend', e => { if (ty == null) return; const dy = e.changedTouches[0].clientY - ty; ty = null; if (Math.abs(dy) > 25) { e.preventDefault(); $('#sheet').classList.toggle('open', dy < 0); } });
document.querySelector('.tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return;
  document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); $('#areas').hidden = b.dataset.tab !== 'areas'; $('#latest').hidden = b.dataset.tab !== 'latest'; };
$('#areas').onclick = e => { const b = e.target.closest('[data-area]'); if (!b) return; if (small) $('#sheet').classList.remove('open'); openArea(b.dataset.area); };
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; if (small) $('#sheet').classList.remove('open'); closeM('#mineM'); closeM('#areaM'); openDetail(b.dataset.open, true); });

/* ---------- detail ---------- */
let detId = null;
function openDetail(id, fly) {
  const r = reports.get(id); if (!r) return; detId = id;
  map.getSource('sel')?.setData({ type: 'Feature', geometry: { type: 'Point', coordinates: [r.lng, r.lat] } });
  if (fly) flyTo(r);
  const inst = institutions[r.institution_id], voted = myVotes.has(r.id);
  $('#det').style.setProperty('--c', stColor(r));
  $('#det').innerHTML = `<div class="dh"><span class="ib">${ic(r.category, 24)}</span><div><h3>${t(r.category)}</h3><small>${esc(areaName(r))} · ${ago(r.created_at)}</small></div><span class="st ${r.status}">${stLabel(r)}</span></div>
    ${r.photo_url ? `<img class="dimg" src="${esc(r.photo_url)}" alt="">` : ''}${r.note ? `<p>${esc(r.note)}</p>` : ''}
    ${r.fixed_photo_url ? `<p class="mut small">${t('fixedPhoto')}</p><img class="dimg" src="${esc(r.fixed_photo_url)}" alt="">` : ''}
    <div class="facts"><div><b>${r.votes || 1}</b><span>${t('confirms')}</span></div><div><b>${ago(r.status === 'solved' && r.resolved_at ? r.resolved_at : r.created_at)}</b><span>${r.status === 'solved' ? t('solvedS') : t('since')}</span></div></div>
    ${inst ? `<p class="mut small">${ic('building', 14)} ${t('to')} ${esc(nm(inst))}</p>` : ''}
    ${live(r) ? `<button class="btn ${voted ? '' : 'pri'} full" id="dVote" ${voted ? 'disabled' : ''}>${ic('up', 16)} ${voted ? t('voted') : t('metoo')}</button>` : ''}
    <button class="btn ghost full" data-close>${t('close')}</button>`;
  openM('#detM');
  $('#dVote') && ($('#dVote').onclick = () => vote(r));
}
$('#detM').addEventListener('click', () => { if (!$('#detM').classList.contains('on')) { detId = null; map.getSource('sel')?.setData({ type: 'FeatureCollection', features: [] }); } });
function refreshDetail() { if (detId && $('#detM').classList.contains('on')) openDetail(detId); }
async function vote(r) {
  if (!needUser(() => openDetail(r.id))) return;
  if (myVotes.has(r.id)) return toast(t('already'));
  myVotes.add(r.id); r.votes++; refreshDetail();
  const { error } = await sb.from('votes').insert({ report_id: r.id });
  if (error && error.code !== '23505') { myVotes.delete(r.id); r.votes--; toast(error.message); }
  refreshOne(r.id);
}

/* ---------- auth (Google only) ---------- */
function needUser(then) { if (user) return true; pending = then; closeM('#probM'); closeM('#detM'); openM('#authM'); return false; }
async function setUser(u) { user = u; renderUser();
  if (u) { const { data } = await sb.from('votes').select('report_id').eq('user_id', u.id); myVotes = new Set((data || []).map(v => v.report_id));
    const resume = sessionStorage.getItem('resume'); sessionStorage.removeItem('resume');
    if (pending) { const p = pending; pending = null; closeM('#authM'); p(); } else if (resume === 'report') openProb(); } else myVotes = new Set(); }
function renderUser() {
  const n = user ? (user.user_metadata?.full_name || user.user_metadata?.name || user.email.split('@')[0]) : '', av = user?.user_metadata?.avatar_url;
  $('#menuBtn').innerHTML = av ? `<img src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ic('user', 20);
  const mine = user ? [...reports.values()].filter(r => r.user_id === user.id) : [];
  $('#who').innerHTML = user ? `<span class="av">${av ? `<img class="av" src="${esc(av)}" alt="" referrerpolicy="no-referrer">` : ic('user', 22)}</span><div><b>${esc(n)}</b><small>${mine.length} · ${t('mine')}</small></div><button class="btn" id="outU">${t('signout')}</button>`
    : `<span class="av">${ic('user', 22)}</span><div><b>${t('guest')}</b><small>${t('guestSub')}</small></div><button class="btn pri" id="inU">${t('signin')}</button>`;
  $('#outU') && ($('#outU').onclick = async () => { await sb.auth.signOut(); closeM('#menuM'); });
  $('#inU') && ($('#inU').onclick = () => { closeM('#menuM'); openM('#authM'); });
  $('#mineList').innerHTML = itemList(mine, 'mineEmpty');
}
sb.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
sb.auth.onAuthStateChange((_e, s) => { if ((s?.user?.id || null) !== (user?.id || null)) setUser(s?.user || null); });
$('#menuBtn').onclick = () => { renderUser(); openM('#menuM'); };
$('#mineBtn').onclick = () => { closeM('#menuM'); if (!needUser(() => openM('#mineM'))) return; renderUser(); openM('#mineM'); };
$('#gGo').onclick = async () => { if (pending) sessionStorage.setItem('resume', 'report'); const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/' } }); if (error) toast(error.message); };
$('#authM').addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target === $('#authM')) pending = null; });

/* ---------- report: photo → location → type → (duplicate?) → send ---------- */
let step = 0, probCat = null, photoBlob = null, probAt = null, probAtGps = false, dupTarget = null;
const titles = ['stepPhoto', 'stepType', 'stepType', 'stepSend'];
function setStep(n) { step = n; $('#probTitle').textContent = t(n === 2 ? 'stepType' : titles[n]);
  document.querySelectorAll('#steps i').forEach((i, k) => i.classList.toggle('on', k <= Math.min(n, 2)));
  $('#stepPhoto').hidden = n !== 0; $('#stepType').hidden = n !== 1; $('#stepDup').hidden = n !== 2; $('#stepSend').hidden = n !== 3; }
function openProb() { if (!needUser(openProb)) return; geoErr = null; probCat = null; photoBlob = null; probAt = null; dupTarget = null; $('#pNote').value = ''; $('#photo').value = '';
  document.querySelectorAll('[data-prob]').forEach(b => b.classList.remove('on')); setStep(0); openM('#probM'); $('#camBtn').focus(); }
$('#probBtn').onclick = openProb;
$('#camBtn').onclick = () => { $('#photo').click(); startLocate(); };
$('#retake').onclick = () => $('#photo').click();
let locating = false;
async function startLocate() { probAt = null; locating = true; locTxt();
  try { await locate(12000, at => { if (!probAt || probAtGps) { probAt = at; probAtGps = true; locTxt(); } }); } catch (e) { geoErr = e; }
  locating = false; locTxt(); }
let geoErr = null;
$('#photo').onchange = async e => { const f = e.target.files[0]; if (!f) return;
  try { photoBlob = await shrink(f); } catch { photoBlob = f; }
  $('#shotImg').src = URL.createObjectURL(photoBlob); setStep(1); locTxt(); };
function locTxt() {
  const g = probAt ? (probAtGps ? `<span class="gps ${probAt.acc <= 50 ? 'ok' : ''}">${ic('locate', 14)} ${t('here')}${probAt.acc ? ` · ${t('acc')} ${probAt.acc} m` : ''}</span>` : `<span class="gps ok">${ic('map', 14)} ${t('picked')}</span>`)
    : `<span class="gps ${locating ? '' : 'bad'}">${ic('locate', 14)} ${locating ? t('locating') : (geoErr ? geoMsg(geoErr) : t('noLoc'))}</span>`;
  $('#locTxt').innerHTML = g; }
$('#adjust').onclick = async () => { const at = await pickPlace(probAt || lastFix); if (at) { probAt = at; probAtGps = false; } openM('#probM'); locTxt(); };
document.querySelectorAll('[data-prob]').forEach(b => b.onclick = async () => {
  probCat = b.dataset.prob; document.querySelectorAll('[data-prob]').forEach(x => x.classList.toggle('on', x === b));
  if (!probAt) { toast(geoErr ? geoMsg(geoErr) : t('noGps'), 6000); const at = await pickPlace(lastFix); openM('#probM'); if (!at) return; probAt = at; probAtGps = false; locTxt(); }
  if (!inCity(probAt)) return toast(t('outside'));
  const { data: near } = await sb.rpc('nearby_reports', { cat: probCat, la: probAt.lat, lo: probAt.lng, m: 100 });
  if (near && near.length) {
    $('#dupList').innerHTML = near.map(r => `<div class="dup">${r.photo_url ? `<img src="${esc(r.photo_url)}" alt="">` : ''}<div><b>${t(r.category)}</b><small>${esc(areaName(r))} · ${ago(r.created_at)} · ${r.votes} ${t('confirms')}</small></div><button class="btn pri" data-dup="${r.id}">${t('metoo')}</button></div>`).join('');
    setStep(2); return;
  }
  toSend();
});
$('#dupList').onclick = async e => { const b = e.target.closest('[data-dup]'); if (!b) return; b.disabled = true;
  const id = b.dataset.dup; if (!myVotes.has(id)) { myVotes.add(id); const { error } = await sb.from('votes').insert({ report_id: id }); if (error && error.code !== '23505') { myVotes.delete(id); return toast(error.message); } }
  closeM('#probM'); toast(t('joined')); await refreshOne(id); const r = reports.get(id); if (r) { flyTo(r); openDetail(id); } };
$('#dupNo').onclick = toSend;
function toSend() { const inst = Object.values(institutions).find(i => i.category === probCat);
  $('#sum').innerHTML = `<img src="${$('#shotImg').src}" alt=""><div><b>${t(probCat)}</b><small>${probAtGps ? t('here') : t('picked')}</small>${inst ? `<small>${t('sentTo')} ${esc(nm(inst))}</small>` : ''}</div>`; setStep(3); }
async function shrink(file) { const img = await createImageBitmap(file); const s = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(r, 'image/jpeg', 0.75)); }
$('#pSend').onclick = async () => {
  if (!photoBlob) return toast(t('photoNeeded')); if (!probAt) return toast(t('noGps'));
  $('#pSend').disabled = true;
  try {
    const path = `${user.id}/${Date.now()}.jpg`;
    const up = await sb.storage.from('photos').upload(path, photoBlob, { contentType: 'image/jpeg' }); if (up.error) throw up.error;
    const photo_url = sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
    const { data, error } = await sb.from('reports').insert({ category: probCat, note: $('#pNote').value.trim() || null, lat: probAt.lat, lng: probAt.lng, photo_url }).select().single();
    if (error) throw error;
    reports.set(data.id, data); myVotes.add(data.id); render(); pushMap(); closeM('#probM'); toast(t('sent')); flyTo(data, 16); setTimeout(() => openDetail(data.id), 900);
  } catch (e) { toast(/outside_city/.test(e.message) ? t('outside') : /photo_required/.test(e.message) ? t('photoNeeded') : e.message || 'Error', 4000); }
  finally { $('#pSend').disabled = false; }
};

/* ---------- realtime + presence ---------- */
const me = crypto.randomUUID();
const ch = sb.channel('nabd', { config: { presence: { key: me } } });
ch.on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, p => {
  if (p.eventType === 'DELETE') reports.delete(p.old.id);
  else { if (p.new.is_demo) return; const old = reports.get(p.new.id); reports.set(p.new.id, p.new);
    if (!old && p.new.user_id !== user?.id) toast(`${t(p.new.category)} · ${areaName(p.new)}`);
    if (old && user && p.new.user_id === user.id && old.status !== p.new.status) toast(`${t(p.new.category)} · ${stLabel(p.new)}`, 5000); }
  render(); pushMap(); refreshDetail(); renderUser();
});
let presT = null;
ch.on('presence', { event: 'sync' }, () => { clearTimeout(presT); presT = setTimeout(() => $('#online').textContent = Object.keys(ch.presenceState()).length, 400); });
ch.subscribe(async s => { if (s === 'SUBSCRIBED') await ch.track({ at: Date.now() }); });
setInterval(() => { if (ch.state !== 'joined') load(); }, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });

/* ---------- install ---------- */
let deferred = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#installBtn').hidden = false; });
$('#installBtn').onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('#installBtn').hidden = true; };
if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) $('#iosHint').hidden = false;
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));

applyLang(); load(); fitPadding();
/* splash: 2 s logo animation, then the map */
setTimeout(() => { $('#splash').classList.add('out'); setTimeout(() => $('#splash').remove(), 600); }, sessionStorage.getItem('seen') ? 600 : 2000);
sessionStorage.setItem('seen', '1');
