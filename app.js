const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ } }
};
const $ = id => document.querySelector('#' + id);

/* Profile */
const pn = $('profileName'), ps = $('profileState');
pn.value = store.get('profileName') || '';
if (pn.value) ps.textContent = 'Welcome back, ' + pn.value + '. Free local profile active.';
$('saveProfile').onclick = () => {
  store.set('profileName', pn.value.trim());
  ps.textContent = pn.value.trim() ? 'Welcome, ' + pn.value.trim() + '. Saved only in this browser.' : 'Free access, no account needed.';
};

/* Theme toggle: data-theme on <html> was set pre-paint by the head script. */
const themeBtn = $('theme');
function syncThemeButton() {
  themeBtn.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
}
themeBtn.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  store.set('theme', next);
  syncThemeButton();
};
syncThemeButton();

function parseIngredients(s) {
  return [...new Set(s.toLowerCase().split(/[,\x0A]/).map(x => x.trim()).filter(Boolean))];
}
function recipes(items, diet, time) {
  const base = items.slice(0, 4).join(', ') || 'seasonal vegetables';
  return [
    { title: 'Golden skillet bowl', time, steps: `Sauté aromatics, add ${base}, season, finish with lemon or herbs.` },
    { title: 'Comfort soup', time, steps: `Simmer ${base} in stock or water, blend partly, add protein or beans.` },
    { title: 'Fresh wrap plate', time, steps: `Chop ${base}, toss with a sharp dressing, serve in wraps or over grains.` }
  ].map(r => ({ ...r, diet, missing: ['olive oil', 'salt', 'black pepper'] }));
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let current = [];
function render() {
  const items = parseIngredients($('ingredients').value);
  current = recipes(items, $('diet').value, $('time').value);
  $('recipes').innerHTML = current.map(r =>
    `<article class="card"><h3>${escapeHtml(r.title)}</h3><p class="meta">${escapeHtml(r.diet)} · ${escapeHtml(r.time)}</p><p>${escapeHtml(r.steps)}</p><p>${items.map(i => `<span class="chip">${escapeHtml(i)}</span>`).join('')}</p><small class="pantry">Check pantry: ${escapeHtml(r.missing.join(', '))}</small></article>`
  ).join('');
  $('recipeStatus').textContent = `${current.length} recipes ready: ${current.map(r => r.title).join(', ')}.`;
}
$('cook').onclick = render;
$('save').onclick = () => {
  if (!current.length) render();
  store.set('fridgefeast', current[0].title);
  $('saved').textContent = current[0].title;
};
$('export').onclick = () => {
  if (!current.length) render();
  const nl = String.fromCharCode(10);
  const blob = new Blob([current.map(r => r.title + nl + r.steps).join(nl + nl)], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fridgefeast.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
};
$('saved').textContent = store.get('fridgefeast') || 'No favourite saved yet. Create recipes above, then choose Save favourite and it will appear here.';
render();
