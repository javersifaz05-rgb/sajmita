{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- ভাষা: 0 বাংলা, 1 English ---------- */
let L = store('sajmita-lang') === 'en' ? 1 : 0;
const T = (bn, en) => L ? en : bn;
const num = n => L ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const taka = n => '৳' + num(n);

const by = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const photo = (p, c) => `img/${p.id}${c ? '-' + c : ''}.jpg`;
const label = (p, c) => p.name[L] + (c ? ', ' + p.colours[c][L + 1] : '');
const chosen = Object.fromEntries(PRODUCTS.map(p => [p.id, p.colours ? Object.keys(p.colours)[0] : '']));
let kind = '', tone = 1;

/* ---------- গয়না ---------- */
const addText = () => T('লিস্টে রাখুন', 'Add to list');
const buy = p => `${p.price ? `<b>${taka(p.price)}</b>` : ''}${p.sold ? `<em>${T('এখন স্টকে নেই', 'Out of stock')}</em>` : `<button class="add" data-add="${p.id}">${addText()}</button>`}`;
const drawGrid = () => {
  $('#pnote').hidden = PRODUCTS.every(p => p.price);
  $('#filter').innerHTML = Object.entries(KINDS).map(([k, v]) => `<button data-k="${k}" aria-pressed="${k === kind}">${v[L]}</button>`).join('');
  $('#grid').innerHTML = PRODUCTS.map(p => {
    const c = chosen[p.id], n = p.photos.length;
    return `<article id="p-${p.id}" class="${p.type}" ${kind && kind !== p.type ? 'hidden' : ''}>
    <button class="pic" data-zoom="${p.id}" aria-label="${label(p, c)}: ${T('সব ছবি দেখুন', 'see all photos')}"><img src="${photo(p, c)}" alt="${label(p, c)}" loading="lazy"><span>${T(`${num(n)}টি ছবি${p.video ? ' ও ভিডিও' : ''}`, `${n} photos${p.video ? ' and a video' : ''}`)}</span></button>
    <h3>${p.name[L]}</h3><p>${p.has[L]}</p>
    ${p.colours ? `<div class="dots" role="group" aria-label="${T('রঙ', 'Colour')}">${Object.entries(p.colours).map(([k, v]) => `<button data-p="${p.id}" data-c="${k}" aria-pressed="${k === c}" aria-label="${v[L + 1]}" title="${v[L + 1]}"><i style="background:${v[0]}"></i></button>`).join('')}<span>${p.colours[c][L + 1]}</span></div>` : ''}
    <div class="buy">${buy(p)}</div></article>`;
  }).join('');
};
const setColour = (id, c) => {
  if (!c) return;
  chosen[id] = c;
  const a = $('#p-' + id), p = by[id], im = a.querySelector('img');
  im.src = photo(p, c); im.alt = label(p, c);
  a.querySelectorAll('.dots button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
  a.querySelector('.dots span').textContent = p.colours[c][L + 1];
};
const setKind = k => { kind = k; drawGrid(); };
const goTo = (id, c) => {
  if (kind) setKind('');
  setColour(id, c);
  const a = $('#p-' + id);
  a.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  a.classList.add('hit'); setTimeout(() => a.classList.remove('hit'), 1800);
};

/* ---------- সব ছবির জানালা ---------- */
let cur = null, at = 0;
const slides = p => [...p.photos.map(([f, c]) => ({ f: `img/${f}.jpg`, c })), ...(p.video ? [{ v: p.video, f: `vid/${p.video}.jpg` }] : [])];
const showSlide = (i, how = calm ? 'auto' : 'smooth') => { const r = $('#reel'); r.scrollTo({ left: i * r.clientWidth, behavior: how }); };
const mark = () => {
  const s = slides(cur)[at];
  $$('#thumbs button').forEach((b, i) => { b.setAttribute('aria-current', i === at); if (i === at) { const t = $('#thumbs'); t.scrollLeft = b.offsetLeft - t.clientWidth / 2 + 32; } });
  if (s.c) setColour(cur.id, s.c);
  $('#zname').textContent = label(cur, chosen[cur.id]);
  const v = $('#reel video'); if (v) s.v ? v.play().catch(() => {}) : v.pause();
};
const openZoom = id => {
  cur = by[id];
  const s = slides(cur), c = chosen[id];
  at = Math.max(0, s.findIndex(x => x.c === c && c));
  $('#reel').innerHTML = s.map((x, i) => `<div>${x.v ? `<video src="vid/${x.v}.mp4" poster="${x.f}" muted loop playsinline controls preload="none"></video>` : `<img src="${x.f}" alt="${label(cur, x.c)}" ${Math.abs(i - at) > 1 ? 'loading="lazy"' : ''}>`}</div>`).join('');
  $('#thumbs').innerHTML = s.map((x, i) => `<button data-slide="${i}" aria-label="${x.v ? T('ভিডিও', 'Video') : T('ছবি', 'Photo') + ' ' + num(i + 1)}"><img src="${x.f}" alt="">${x.v ? '<i></i>' : ''}</button>`).join('');
  $('#zhas').textContent = cur.has[L];
  $('#zbuy').innerHTML = buy(cur);
  $('#zoom').showModal(); showSlide(at, 'auto'); mark();
};
let wait;
$('#reel').addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(() => {
  if (!$('#zoom').open) return;
  const r = $('#reel'), i = Math.round(r.scrollLeft / r.clientWidth); if (i !== at) { at = i; mark(); }
}, 90); });
addEventListener('resize', () => { if ($('#zoom').open) showSlide(at, 'auto'); });
$('#zoom').addEventListener('keydown', e => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (d) { e.preventDefault(); showSlide(Math.min(slides(cur).length - 1, Math.max(0, at + d))); }
});
$('#zoom').addEventListener('close', () => { const v = $('#reel video'); if (v) v.pause(); });

/* ---------- শাড়ির রঙ ---------- */
const drawSaree = () => {
  const s = SAREES[tone], el = $('#saree');
  el.style.setProperty('--s', s[0]); el.style.setProperty('--t', s[1]);
  $('#tones').innerHTML = SAREES.map((x, i) => `<button data-s="${i}" aria-pressed="${i === tone}"><i style="background:${x[0]}"></i>${x[2][L]}</button>`).join('');
  $('#why').textContent = s[3][L];
  $('#picks').innerHTML = [s[4], s[5]].map(([id, c = '']) => `<button data-go="${id}" data-c="${c}"><img src="${photo(by[id], c)}" alt="" loading="lazy"><span>${label(by[id], c)}</span></button>`).join('');
};

/* ---------- ভিডিও ---------- */
$('#clips').innerHTML = CLIPS.map(c => `<button data-go="${c[1]}" data-c="${c[2]}"><video src="vid/${c[0]}.mp4" poster="vid/${c[0]}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video><span></span></button>`).join('');
const drawClips = () => $$('#clips span').forEach((s, i) => s.textContent = CLIPS[i][3][L]);
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
  $$('#clips video').forEach(v => { v.muted = true; io.observe(v); });
}

/* ---------- পছন্দের লিস্ট ---------- */
let list = [];
try {
  list = JSON.parse(store('sajmita-list') || '[]').filter(x => by[x.id] && !by[x.id].sold && (by[x.id].colours ? by[x.id].colours[x.c] : !x.c) && x.n > 0);
} catch { list = []; }
const hint = () => T('মেসেঞ্জারে লেখাটা না এলে পেস্ট করে পাঠিয়ে দিন।', 'If the text does not appear in Messenger, paste it and send.');
const drawList = () => {
  store('sajmita-list', JSON.stringify(list));
  $('#count').textContent = num(list.reduce((a, x) => a + x.n, 0));
  $('#send').hidden = !list.length;
  $('#items').innerHTML = list.length ? list.map((x, i) => { const p = by[x.id]; return `
    <div class="item"><img src="${photo(p, x.c)}" alt=""><div><b>${label(p, x.c)}</b>${p.price ? `<span class="pr">${taka(p.price * x.n)}</span>` : ''}
    <div class="qty"><button data-n="${i}" data-d="-1" aria-label="${T('একটা কমান', 'One less')}">−</button><span>${num(x.n)}</span><button data-n="${i}" data-d="1" aria-label="${T('একটা বাড়ান', 'One more')}">+</button><button class="del" data-n="${i}" data-d="0">${T('বাদ দিন', 'Remove')}</button></div></div></div>`; }).join('')
    : `<p class="empty">${T('লিস্ট এখনো খালি। কোনো গয়না ভালো লাগলে “লিস্টে রাখুন” চাপুন, এখানে জমা হবে।', 'Your list is empty. When you like a piece, press “Add to list” and it will wait here.')}</p>`;
  const all = list.length && list.every(x => by[x.id].price), sum = all ? list.reduce((a, x) => a + by[x.id].price * x.n, 0) : 0;
  $('#sum').hidden = !all;
  $('#sum').textContent = T(`মোট ${taka(sum)}, ডেলিভারি চার্জ আলাদা`, `Total ${taka(sum)}, delivery not included`);
  const m = T('আসসালামু আলাইকুম, এগুলো নিতে চাই:', 'Assalamu alaikum, I would like to order:') + '\n'
    + list.map(x => `• ${label(by[x.id], x.c)} (${T(num(x.n) + 'টি', x.n + ' pc')})`).join('\n') + '\n'
    + (all ? T(`মোট ${taka(sum)}। ডেলিভারি চার্জ জানাবেন।`, `Total ${taka(sum)}. Please tell me the delivery charge.`) : T('দাম আর ডেলিভারি চার্জ জানাবেন।', 'Please tell me the price and delivery charge.'));
  $('#msg').value = m;
  $('#go').href = `https://m.me/${PAGE}?text=${encodeURIComponent(m)}`;
  $('#ok').textContent = hint();
};
$('#go').onclick = () => {
  const good = () => $('#ok').textContent = T('মেসেজ কপি হয়েছে। ', 'Message copied. ') + hint();
  const bad = () => $('#ok').textContent = T('কপি হয়নি। উপরের লেখাটা চেপে ধরে কপি করে নিন।', 'Could not copy. Press and hold the text above to copy it.');
  try { navigator.clipboard.writeText($('#msg').value).then(good, bad); } catch { bad(); }
};
$('#open').onclick = () => $('#list').showModal();

/* ---------- ভাষা বদল ---------- */
$$('[data-en]').forEach(e => e.dataset.bn = e.textContent);
const drawAll = () => {
  document.documentElement.lang = T('bn', 'en');
  $$('[data-en]').forEach(e => e.textContent = L ? e.dataset.en : e.dataset.bn);
  $$('[data-close]').forEach(b => b.setAttribute('aria-label', T('বন্ধ করুন', 'Close')));
  $('#lang').textContent = T('English', 'বাংলা'); $('#lang').lang = T('en', 'bn');
  drawGrid(); drawSaree(); drawClips(); drawList();
};
drawAll();
$('#lang').onclick = () => { L = 1 - L; store('sajmita-lang', T('bn', 'en')); drawAll(); };

document.addEventListener('click', e => {
  if (e.target.tagName === 'DIALOG') return e.target.close();
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if ('close' in d) b.closest('dialog').close();
  else if (d.p) setColour(d.p, d.c);
  else if ('k' in d) { setKind(d.k); $(`#filter [data-k="${d.k}"]`).focus({ preventScroll: true }); }
  else if (d.s) { tone = +d.s; drawSaree(); $(`#tones [data-s="${tone}"]`).focus({ preventScroll: true }); }
  else if (d.go) goTo(d.go, d.c);
  else if (d.zoom) openZoom(d.zoom);
  else if (d.slide) showSlide(+d.slide);
  else if (d.step) showSlide((at + +d.step + slides(cur).length) % slides(cur).length);
  else if (d.add) {
    const c = chosen[d.add], x = list.find(x => x.id === d.add && x.c === c);
    x ? x.n++ : list.push({ id: d.add, c, n: 1 });
    drawList(); b.textContent = T('রাখা হয়েছে', 'Added'); clearTimeout(b.t); b.t = setTimeout(() => b.textContent = addText(), 1500);
  } else if (d.n) {
    const x = list[+d.n]; x.n = +d.d ? x.n + +d.d : 0;
    list = list.filter(x => x.n > 0); drawList();
  }
});
}
