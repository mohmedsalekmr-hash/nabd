import { sb } from '/config.js';
import { CATS, T, t, lang, setLang, nm, ago, esc } from '/i18n.js';
Object.assign(T.ar, { ackavg: 'متوسط الاستجابة', insts: 'المؤسسات', all: 'الكل', where: 'المكان', notecol: 'البلاغ', waiting: 'الانتظار', statuscol: 'الحالة', denied: 'هذا الحساب ليس مديرًا ولا عضوًا في مؤسسة.', del: 'حذف هذا البلاغ؟' });
Object.assign(T.fr, { ackavg: 'Réponse moy.', insts: 'Institutions', all: 'Tous', where: 'Lieu', notecol: 'Signalement', waiting: 'Attente', statuscol: 'Statut', denied: 'Ce compte n’est ni admin ni membre d’une institution.', del: 'Supprimer ce signalement ?' });
Object.assign(T.en, { ackavg: 'Avg response', insts: 'Institutions', all: 'All', where: 'Where', notecol: 'Report', waiting: 'Waiting', statuscol: 'Status', denied: 'This account is not an admin or institution member.', del: 'Delete this report?' });
const $ = s => document.querySelector(s);
let user = null, isAdmin = false, myInst = new Set(), reports = new Map(), insts = [], cities = [], districts = {}, city = 'nouakchott', inst = 'all', stf = 'open', q = '';
const toast = m => { const e = $('#toast'); e.textContent = m; e.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => e.style.display = 'none', 2500); };
function applyLang() { setLang(lang); document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t)); document.querySelectorAll('.langs button').forEach(b => b.classList.toggle('on', b.dataset.l === lang)); $('#authBtn').textContent = user ? t('signout') : t('signin'); render(); }
document.querySelectorAll('.langs button').forEach(b => b.onclick = () => { setLang(b.dataset.l); applyLang(); });

async function gate(u) {
  user = u; $('#authBtn').textContent = user ? t('signout') : t('signin');
  if (!u) { $('#gate').classList.add('on'); $('#dash').classList.remove('on'); $('#gateMsg').textContent = ''; return; }
  const [{ data: a }, { data: m }] = await Promise.all([sb.from('admins').select('user_id').eq('user_id', u.id), sb.from('institution_members').select('institution_id').eq('user_id', u.id)]);
  isAdmin = !!a?.length; myInst = new Set((m || []).map(x => x.institution_id));
  if (!isAdmin && !myInst.size) { $('#gate').classList.add('on'); $('#dash').classList.remove('on'); $('#gateMsg').textContent = t('denied') + ' (' + u.email + ')'; return; }
  $('#gate').classList.remove('on'); $('#dash').classList.add('on'); if (!isAdmin) inst = [...myInst][0]; await load();
}
$('#aGo').onclick = async () => { const { error } = await sb.auth.signInWithPassword({ email: $('#aEmail').value.trim(), password: $('#aPass').value }); if (error) toast(error.message); };
$('#gGo').onclick = () => sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/admin' } });
$('#authBtn').onclick = () => user ? sb.auth.signOut() : $('#aEmail').focus();
sb.auth.getSession().then(({ data }) => gate(data.session?.user || null));
sb.auth.onAuthStateChange((e, s) => { if (e === 'SIGNED_IN' || e === 'SIGNED_OUT') gate(s?.user || null); });

async function load() {
  const [{ data: rs }, { data: is }, { data: cs }, { data: ds }] = await Promise.all([sb.from('reports').select('*').order('created_at', { ascending: false }).limit(3000), sb.from('institutions').select('*'), sb.from('cities').select('*'), sb.from('districts').select('*')]);
  reports = new Map((rs || []).map(r => [r.id, r])); insts = is || []; cities = cs || []; (ds || []).forEach(d => districts[d.name] = d);
  $('#city').innerHTML = cities.map(c => `<option value="${c.id}" ${c.id === city ? 'selected' : ''}>${c.live ? '🔴' : '⚪'} ${esc(nm(c))}</option>`).join('');
  $('#city').style.display = isAdmin ? '' : 'none'; render(); stats();
}
$('#city').onchange = e => { city = e.target.value; inst = 'all'; render(); stats(); };
let st = null;
function stats() { clearTimeout(st); st = setTimeout(async () => {
  const [{ data: lb }, { data: ds }] = await Promise.all([sb.rpc('institution_leaderboard', { c: city }), sb.rpc('district_stats')]);
  const medals = ['🥇', '🥈', '🥉', '4', '5', '6'];
  $('#lead').innerHTML = (lb || []).map((x, i) => `<div class="row"><span class="rk">${x.avg_ack_h != null ? medals[i] : '–'}</span><span class="nm">${CATS[x.category]?.icon || ''} ${esc(nm(x))}<br><small style="color:var(--mut)">${x.solved}/${x.total} ✓</small></span><span class="v">${x.avg_ack_h ?? '–'} h</span></div>`).join('');
  const top = (ds || []).slice(0, 9), mx = Math.max(1, ...top.map(d => d.open));
  $('#bars').innerHTML = city !== 'nouakchott' ? '' : top.map(d => `<div class="row"><span>${esc(lang === 'ar' ? d.name_ar : d.name_fr)}</span><div class="bar"><i style="width:${d.open / mx * 100}%"></i></div><b>${d.open}</b></div>`).join('');
  const acks = [...reports.values()].filter(r => r.city_id === city && r.acknowledged_at && (inst === 'all' || r.institution_id === inst));
  $('#kA').textContent = acks.length ? (acks.reduce((a, r) => a + (new Date(r.acknowledged_at) - new Date(r.created_at)), 0) / acks.length / 3.6e6).toFixed(1) + ' h' : '–';
}, 400); }

function render() {
  if (!$('#dash').classList.contains('on')) return;
  const inCity = [...reports.values()].filter(r => r.city_id === city);
  const visibleInsts = insts.filter(i => i.city_id === city && (isAdmin || myInst.has(i.id)));
  $('#insts').innerHTML = (isAdmin ? `<button class="inst ${inst === 'all' ? 'on' : ''}" data-i="all"><span>🌐</span><span class="n">${t('all')}</span><span class="c">${inCity.filter(r => r.status !== 'solved').length}</span></button>` : '') +
    visibleInsts.map(i => `<button class="inst ${inst === i.id ? 'on' : ''}" data-i="${i.id}"><span>${CATS[i.category]?.icon}</span><span class="n">${esc(nm(i))}</span><span class="c">${inCity.filter(r => r.institution_id === i.id && r.status !== 'solved').length}</span></button>`).join('');
  const scope = inCity.filter(r => inst === 'all' || r.institution_id === inst);
  $('#kT').textContent = scope.length; $('#kN').textContent = scope.filter(r => r.status === 'new').length;
  $('#kP').textContent = scope.filter(r => r.status === 'in_progress').length; $('#kS').textContent = scope.filter(r => r.status === 'solved').length;
  const F = { open: t('open'), new: t('new'), in_progress: t('in_progress'), solved: t('solved_s'), all: t('all') };
  $('#stf').innerHTML = Object.entries(F).map(([k, v]) => `<button class="${k === stf ? 'on' : ''}" data-f="${k}">${v}</button>`).join('');
  const rows = scope.filter(r => stf === 'all' || (stf === 'open' ? r.status !== 'solved' : r.status === stf))
    .filter(r => !q || (r.note || '').toLowerCase().includes(q) || (r.district || '').includes(q) || t(r.category).toLowerCase().includes(q))
    .sort((a, b) => (a.status === 'solved') - (b.status === 'solved') || b.votes - a.votes).slice(0, 200);
  $('#rows').innerHTML = rows.map(r => { const c = CATS[r.category] || CATS.other, hrs = (Date.now() - new Date(r.created_at)) / 3.6e6;
    return `<tr data-id="${r.id}"><td style="font-size:20px">${c.icon}</td><td>${esc(r.district && districts[r.district] ? nm(districts[r.district]) : nm(cities.find(x => x.id === r.city_id)))}</td>
    <td><b>${t(r.category)}</b><br><small style="color:var(--mut)">${esc(r.note || '')}</small>${r.photo_url ? ` <a href="${esc(r.photo_url)}" target="_blank">📷</a>` : ''}</td>
    <td><b>${r.votes}</b></td><td class="wait ${r.status === 'new' && hrs > 12 ? 'late' : ''}">${r.status === 'solved' ? '✓' : ago(r.created_at)}</td>
    <td><div class="seg">${['new', 'in_progress', 'solved'].map(s => `<button class="${s} ${r.status === s ? 'on' : ''}" data-s="${s}">${t(s === 'solved' ? 'solved_s' : s)}</button>`).join('')}</div></td>
    <td>${isAdmin ? '<button class="del" data-del>🗑️</button>' : ''}</td></tr>`; }).join('');
}
$('#insts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; inst = b.dataset.i; render(); stats(); };
$('#stf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; stf = b.dataset.f; render(); };
$('#q').oninput = e => { q = e.target.value.trim().toLowerCase(); render(); };
$('#rows').onclick = async e => {
  const tr = e.target.closest('tr'); if (!tr) return; const id = tr.dataset.id;
  const sbtn = e.target.closest('[data-s]');
  if (sbtn) { const r = reports.get(id), prev = r.status; r.status = sbtn.dataset.s; render();
    const { error } = await sb.rpc('set_status', { rid: id, s: sbtn.dataset.s }); if (error) { r.status = prev; render(); toast(error.message); } else toast('✓ ' + t(sbtn.dataset.s === 'solved' ? 'solved_s' : sbtn.dataset.s)); }
  if (e.target.closest('[data-del]') && confirm(t('del'))) { const { error } = await sb.from('reports').delete().eq('id', id); if (error) toast(error.message); else { reports.delete(id); render(); stats(); } }
};
sb.channel('admin').on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, p => {
  if (p.eventType === 'DELETE') reports.delete(p.old.id); else reports.set(p.new.id, p.new);
  render(); stats(); const tr = document.querySelector(`tr[data-id="${p.new?.id}"]`); tr?.classList.add('flash');
  if (p.eventType === 'INSERT') toast(`${CATS[p.new.category]?.icon} ${t(p.new.category)}`);
}).subscribe();
applyLang();
