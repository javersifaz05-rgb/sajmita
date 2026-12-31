{
const $ = s => document.querySelector(s);
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const by = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const photo = (p, c) => `img/${p.id}${c ? '-' + c : ''}.jpg`;
const colour = (p, c) => (p.colours || []).find(x => x[0] === c);
const label = (p, c) => p.name + (c ? `, ${colour(p, c)[1]}` : '');
const chosen = Object.fromEntries(PRODUCTS.map(p => [p.id, p.colours ? p.colours[0][0] : '']));

if (PRODUCTS.every(p => p.price)) $('#pnote').remove();

/* ---------- গয়না ---------- */
$('#grid').innerHTML = PRODUCTS.map(p => `
  <article id="p-${p.id}" class="${p.type}" data-type="${p.type}">
    <button class="pic" data-zoom="${p.id}" aria-label="${p.name}, বড় করে দেখুন"><img src="${photo(p, chosen[p.id])}" alt="${label(p, chosen[p.id])}" loading="lazy"></button>
    <h3>${p.name}</h3>
    <p>${p.has}</p>
    ${p.colours ? `<div class="dots" role="group" aria-label="রঙ">${p.colours.map((c, i) => `<button data-p="${p.id}" data-c="${c[0]}" aria-pressed="${!i}" aria-label="${c[1]}" title="${c[1]}"><i style="background:${c[2]}"></i></button>`).join('')}<span>${p.colours[0][1]}</span></div>` : ''}
    <div class="buy">${p.price ? `<b>৳${bn(p.price)}</b>` : ''}${p.sold ? '<em>এখন স্টকে নেই</em>' : `<button class="add" data-add="${p.id}">লিস্টে রাখুন</button>`}</div>
  </article>`).join('');

const setColour = (id, c) => {
  if (!c) return;
  chosen[id] = c;
  const a = $('#p-' + id), p = by[id], im = a.querySelector('img');
  im.src = photo(p, c); im.alt = label(p, c);
  a.querySelectorAll('.dots button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
  a.querySelector('.dots span').textContent = colour(p, c)[1];
};

const kinds = [['', 'সব'], ['set', 'সেট'], ['choker', 'চোকার'], ['churi', 'চুড়ি']];
$('#filter').innerHTML = kinds.map((k, i) => `<button data-k="${k[0]}" aria-pressed="${!i}">${k[1]}</button>`).join('');
const filter = k => {
  document.querySelectorAll('#filter button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  document.querySelectorAll('#grid article').forEach(a => a.hidden = !!k && a.dataset.type !== k);
};
const goTo = (id, c) => {
  filter(''); setColour(id, c);
  const a = $('#p-' + id);
  a.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  a.classList.add('hit'); setTimeout(() => a.classList.remove('hit'), 1800);
};

/* ---------- শাড়ির রঙ ---------- */
$('#tones').innerHTML = SAREES.map((s, i) => `<button data-s="${i}"><i style="background:${s[1]}"></i>${s[0]}</button>`).join('');
const saree = i => {
  const s = SAREES[i], el = $('#saree');
  el.style.setProperty('--s', s[1]); el.style.setProperty('--t', s[2]);
  $('#why').textContent = s[3];
  document.querySelectorAll('#tones button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('#picks').innerHTML = [s[4], s[5]].map(([id, c = '']) => `<button data-go="${id}" data-c="${c}"><img src="${photo(by[id], c)}" alt="" loading="lazy"><span>${label(by[id], c)}</span></button>`).join('');
};
saree(1);

/* ---------- ভিডিও ---------- */
$('#clips').innerHTML = CLIPS.map(c => `<button data-go="${c[1]}" data-c="${c[2]}"><video src="vid/${c[0]}.mp4" poster="vid/${c[0]}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><span>${c[3]}</span></button>`).join('');
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
  document.querySelectorAll('video').forEach(v => { v.muted = true; io.observe(v); });
}

/* ---------- পছন্দের লিস্ট ---------- */
let list = [];
try {
  list = JSON.parse(localStorage.getItem('sajmita-list') || '[]')
    .filter(x => by[x.id] && !by[x.id].sold && (by[x.id].colours ? colour(by[x.id], x.c) : !x.c) && x.n > 0);
} catch { list = []; }
const draw = () => {
  try { localStorage.setItem('sajmita-list', JSON.stringify(list)); } catch {}
  $('#count').textContent = bn(list.reduce((a, x) => a + x.n, 0));
  $('#send').hidden = !list.length;
  $('#items').innerHTML = list.length ? list.map((x, i) => `
    <div class="item"><img src="${photo(by[x.id], x.c)}" alt=""><div><b>${label(by[x.id], x.c)}</b>
    <div class="qty"><button data-n="${i}" data-d="-1" aria-label="একটা কমান">−</button><span>${bn(x.n)}</span><button data-n="${i}" data-d="1" aria-label="একটা বাড়ান">+</button><button class="del" data-n="${i}" data-d="0">বাদ দিন</button></div></div></div>`).join('')
    : '<p class="empty">লিস্ট এখনো খালি। কোনো গয়না ভালো লাগলে “লিস্টে রাখুন” চাপুন, এখানে জমা হবে।</p>';
  const m = 'আসসালামু আলাইকুম, এগুলো নিতে চাই:\n' + list.map(x => `• ${label(by[x.id], x.c)} (${bn(x.n)}টি)`).join('\n') + '\nদাম আর ডেলিভারি চার্জ জানাবেন।';
  $('#msg').value = m;
  $('#go').href = `https://m.me/${PAGE}?text=${encodeURIComponent(m)}`;
};
draw();
$('#go').onclick = () => {
  const done = t => $('#ok').textContent = t;
  try {
    navigator.clipboard.writeText($('#msg').value).then(
      () => done('মেসেজ কপি হয়েছে। মেসেঞ্জারে লেখাটা না এলে পেস্ট করে পাঠিয়ে দিন।'),
      () => done('কপি হয়নি। উপরের লেখাটা চেপে ধরে কপি করে নিন।'));
  } catch { done('কপি হয়নি। উপরের লেখাটা চেপে ধরে কপি করে নিন।'); }
};
$('#open').onclick = () => $('#list').showModal();

document.addEventListener('click', e => {
  if (e.target.tagName === 'DIALOG') return e.target.close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if ('close' in d) b.closest('dialog').close();
  else if (d.p) setColour(d.p, d.c);
  else if ('k' in d) filter(d.k);
  else if (d.s) saree(+d.s);
  else if (d.go) goTo(d.go, d.c);
  else if (d.zoom) {
    const p = by[d.zoom];
    $('#big').src = p.full ? `img/${p.id}-full.jpg` : photo(p, chosen[p.id]);
    $('#big').alt = label(p, chosen[p.id]); $('#zoom').showModal();
  } else if (d.add) {
    const c = chosen[d.add], x = list.find(x => x.id === d.add && x.c === c);
    x ? x.n++ : list.push({ id: d.add, c, n: 1 });
    draw(); b.textContent = 'রাখা হয়েছে'; clearTimeout(b.t); b.t = setTimeout(() => b.textContent = 'লিস্টে রাখুন', 1500);
  } else if (d.n) {
    const x = list[+d.n]; x.n = +d.d ? x.n + +d.d : 0;
    list = list.filter(x => x.n > 0); draw();
  }
});
}
