import { ic } from '/icons.js';
export const CATS = {
  water:{icon:ic('water'),color:'#38bdf8'}, power:{icon:ic('power'),color:'#fbbf24'}, flood:{icon:ic('flood'),color:'#a78bfa'},
  garbage:{icon:ic('garbage'),color:'#34d399'}, road:{icon:ic('road'),color:'#fb923c'}, light:{icon:ic('light'),color:'#facc15'}, other:{icon:ic('other'),color:'#f472b6'}
};
export const T = {
  ar:{dir:'rtl',title:'نبض',tag:'نبض المدن الحي',online:'متصل الآن',report:'بلّغ عن مشكلة',signin:'دخول',signout:'خروج',
    total:'البلاغات',open:'مفتوحة',solved:'تم حلها',votes:'أصوات',districts:'الأحياء الأكثر تضررًا',leaders:'أسرع المؤسسات استجابة',feed:'مباشر',
    water:'انقطاع الماء',power:'انقطاع الكهرباء',flood:'فيضان / مياه راكدة',garbage:'نفايات',road:'طريق / حفرة',light:'إنارة عمومية',other:'أخرى',
    new:'جديد',in_progress:'قيد المعالجة',solved_s:'تم الحل',metoo:'أنا أيضًا',voted:'صوّتّ ✓',
    pick:'اضغط على الخريطة في مكان المشكلة',cancel:'إلغاء',send:'إرسال',note:'وصف قصير (اختياري)',photo:'صورة',
    name:'الاسم',email:'البريد الإلكتروني',password:'كلمة السر (6+)',enter:'دخول / تسجيل',authwhy:'سجّل لتبلّغ وتصوّت. التصفح مفتوح للجميع.',
    sent:'تم إرسال البلاغ',already:'صوّتّ من قبل',needlogin:'سجّل الدخول أولاً',ago:'منذ',min:'د',h:'س',d:'ي',
    ack:'ساعة للاستجابة',cities:'مدن',reports:'بلاغ',light:'وضع خفيف',to:'إلى',mylocation:'موقعي',admin:'لوحة المؤسسات',google:'المتابعة بحساب Google',or:'أو بالبريد',cinema:'وضع العرض',hero:'بلّغ عن مشاكل حيّك: الماء، الكهرباء، النفايات، الطرق. وشاهد المؤسسات وهي تستجيب أمام الجميع.',explore:'ادخل إلى نواكشوط',how:'كيف يعمل؟'},
  fr:{dir:'ltr',title:'Nabd',tag:'Le pouls vivant des villes',online:'en ligne',report:'Signaler',signin:'Connexion',signout:'Déconnexion',
    total:'Signalements',open:'Ouverts',solved:'Résolus',votes:'Votes',districts:'Quartiers les plus touchés',leaders:'Institutions les plus rapides',feed:'En direct',
    water:'Coupure d’eau',power:'Coupure d’électricité',flood:'Inondation',garbage:'Ordures',road:'Route / nid-de-poule',light:'Éclairage public',other:'Autre',
    new:'Nouveau',in_progress:'En cours',solved_s:'Résolu',metoo:'Moi aussi',voted:'Voté ✓',
    pick:'Touchez la carte à l’endroit du problème',cancel:'Annuler',send:'Envoyer',note:'Courte description (optionnel)',photo:'Photo',
    name:'Nom',email:'E-mail',password:'Mot de passe (6+)',enter:'Entrer / S’inscrire',authwhy:'Inscrivez-vous pour signaler et voter. La carte est ouverte à tous.',
    sent:'Signalement envoyé',already:'Déjà voté',needlogin:'Connectez-vous d’abord',ago:'il y a',min:'min',h:'h',d:'j',
    ack:'h de réponse',cities:'villes',reports:'signalements',light:'Mode léger',to:'→',mylocation:'Ma position',admin:'Espace institutions',google:'Continuer avec Google',or:'ou par e-mail',cinema:'Mode cinéma',hero:'Signalez les problèmes de votre quartier — eau, électricité, ordures, routes — et voyez les institutions répondre, en public.',explore:'Entrer à Nouakchott',how:'Comment ça marche ?'},
  en:{dir:'ltr',title:'Nabd',tag:'The live pulse of cities',online:'online now',report:'Report a problem',signin:'Sign in',signout:'Sign out',
    total:'Reports',open:'Open',solved:'Solved',votes:'Votes',districts:'Most affected districts',leaders:'Fastest institutions',feed:'Live',
    water:'Water cut',power:'Power cut',flood:'Flooding',garbage:'Garbage',road:'Road / pothole',light:'Street light',other:'Other',
    new:'New',in_progress:'In progress',solved_s:'Solved',metoo:'Me too',voted:'Voted ✓',
    pick:'Tap the map where the problem is',cancel:'Cancel',send:'Send',note:'Short description (optional)',photo:'Photo',
    name:'Name',email:'Email',password:'Password (6+)',enter:'Sign in / Sign up',authwhy:'Sign up to report and vote. Browsing is open to all.',
    sent:'Report sent',already:'Already voted',needlogin:'Please sign in first',ago:'',min:'m ago',h:'h ago',d:'d ago',
    ack:'h to respond',cities:'cities',reports:'reports',light:'Light mode',to:'→',mylocation:'My location',admin:'Institutions',google:'Continue with Google',or:'or with email',cinema:'Cinema',hero:'Report problems in your neighborhood — water, power, garbage, roads — and watch institutions respond, in public.',explore:'Enter Nouakchott',how:'How it works'}
};
export let lang = localStorage.getItem('lang') || 'ar';
export const t = k => (T[lang] && T[lang][k]) || T.en[k] || k;
export function setLang(l){ lang=l; localStorage.setItem('lang',l); document.documentElement.lang=l; document.documentElement.dir=T[l].dir; }
export const nm = o => o ? (o['name_'+lang] || o.name_fr || o.name_en || '') : '';
export function ago(ts){ const m=Math.max(1,Math.round((Date.now()-new Date(ts))/60000));
  const s = m<60? m+' '+t('min') : m<1440? Math.round(m/60)+' '+t('h') : Math.round(m/1440)+' '+t('d');
  return lang==='en'? s : t('ago')+' '+s; }
export const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
