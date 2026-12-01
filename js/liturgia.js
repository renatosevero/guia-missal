// Aba Liturgia Diária: textos de https://liturgia.up.railway.app (API comunitária, não oficial),
// que reproduz a liturgia diária publicada por sites católicos brasileiros.
const API = 'https://liturgia.up.railway.app/v2/';
const mem = new Map();

function cacheGet(k) { try { const v = localStorage.getItem('missal.lit.' + k); return v ? JSON.parse(v) : null; } catch { return null; } }
function cacheSet(k, v) {
  try {
    localStorage.setItem('missal.lit.' + k, JSON.stringify(v));
    // guarda só os 14 dias mais recentes
    const keys = Object.keys(localStorage).filter((x) => x.startsWith('missal.lit.')).sort();
    keys.slice(0, Math.max(0, keys.length - 14)).forEach((x) => localStorage.removeItem(x));
  } catch { /* sem armazenamento */ }
}

export async function fetchLiturgia(date) {
  const k = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  if (mem.has(k)) return mem.get(k);
  const cached = cacheGet(k);
  if (cached) { mem.set(k, cached); return cached; }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const r = await fetch(`${API}?dia=${date.getDate()}&mes=${date.getMonth() + 1}&ano=${date.getFullYear()}`, { signal: ctrl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const data = await r.json();
    if (!data || !data.liturgia) throw new Error('vazio');
    mem.set(k, data); cacheSet(k, data);
    return data;
  } finally { clearTimeout(timer); }
}
