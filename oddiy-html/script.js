{
// Havolalar: hujjat o‘zgarsa, faqat shu yerni yangilang
const drive = id => `https://drive.google.com/file/d/${id}/view`;
const LINKS = {
  sat: drive('1CRuAbJYd1qzrQ1I6cQwknJiDNoxgtJlj'),
  ped: drive('1A7QlWyhJRxWMW2HhFR6tnGTD5uSItM8R'),
  job: drive('1Pd343a3rV2LcksUX5Wpw1sYu7OehV-Dn'),
};
const CV = 'https://drive.google.com/uc?export=download&id=1R04Fx2x9fQ_ny529alIdFb5AX8LE5cJ6';
const TELEGRAM = 'prog_r_ammer';

const $ = id => document.getElementById(id), all = s => document.querySelectorAll(s);
all('[data-l]').forEach(a => a.href = LINKS[a.dataset.l]);
all('[data-cv]').forEach(a => a.href = CV);

// Til: o‘zbekcha matn HTML ichida, inglizchasi data-en atributida
const texts = [...all('[data-en]')].map(e => [e, e.innerHTML, e.dataset.en]);
let lang = 'uz';
const note = (uz, en, bad) => { $('msg').innerHTML = lang === 'en' ? en : uz; $('msg').classList.toggle('bad', !!bad); };
function setLang(l) {
  lang = l;
  texts.forEach(([e, uz, en]) => e.innerHTML = l === 'en' ? en : uz);
  $('msg').classList.remove('bad');
  document.documentElement.lang = l;
  $('uz').setAttribute('aria-pressed', l === 'uz'); $('en').setAttribute('aria-pressed', l === 'en');
  try { localStorage.setItem('til', l); } catch {}
  build();
}
function build() {
  const v = id => $(id).value.trim(), en = lang === 'en';
  const rows = [[en ? 'Subject' : 'Mavzu', $('f-sub').selectedOptions[0].text], [en ? 'Name' : 'Ism', v('f-name')], [en ? 'School or centre' : 'Maktab yoki markaz', v('f-org')], [en ? 'Contact' : 'Aloqa', v('f-tel')]];
  const text = (en ? 'Hello, Bekzod!' : 'Assalomu alaykum, Bekzod!') + '\n' + rows.filter(r => r[1]).map(r => r.join(': ')).join('\n') + (v('f-msg') ? '\n\n' + v('f-msg') : '');
  $('send').href = `https://t.me/${TELEGRAM}?text=${encodeURIComponent(text)}`;
}
$('form').addEventListener('input', build);
$('form').addEventListener('submit', e => { e.preventDefault(); $('send').click(); });
$('send').addEventListener('click', e => {
  const empty = ['f-name', 'f-msg'].find(id => !$(id).value.trim());
  if (empty) { e.preventDefault(); note('Ismingiz va xabaringizni yozing.', 'Add your name and a message.', true); $(empty).focus(); }
  else note('Telegram ochilmasa, +998 94 588 13 53 raqamiga qo‘ng‘iroq qiling.', 'If Telegram doesn’t open, call +998 94 588 13 53.');
});
$('uz').onclick = () => setLang('uz'); $('en').onclick = () => setLang('en');
const menu = open => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
$('menu').onclick = () => menu(!$('nav').classList.contains('open'));
$('nav').onclick = () => menu(false);
all('[data-zoom]').forEach(b => b.onclick = () => { const from = $('z-' + b.dataset.zoom), to = $('big').querySelector('img'); to.src = from.src; to.alt = from.alt; $('big').showModal(); });
$('big').addEventListener('click', e => { if (e.target === $('big')) $('big').close(); });
let saved; try { saved = localStorage.getItem('til'); } catch {}
setLang(saved === 'en' ? 'en' : 'uz');
}
