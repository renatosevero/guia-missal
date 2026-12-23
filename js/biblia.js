// Bíblia Figueiredo, edição Toma e Lê (tomaele.com.br). Licença CC BY 4.0.
// Um arquivo JSON por livro em biblia/, carregado só quando o livro é aberto.

export const CREDIT = 'Bíblia Figueiredo, edição Toma e Lê (tomaele.com.br). Tradução do Pe. António Pereira de Figueiredo. Licença CC BY 4.0.';

export const ABBR = {
  GEN: 'Gn', EXO: 'Ex', LEV: 'Lv', NUM: 'Nm', DEU: 'Dt', JOS: 'Js', JDG: 'Jz', RUT: 'Rt', '1SA': '1Sm', '2SA': '2Sm',
  '1KI': '1Rs', '2KI': '2Rs', '1CH': '1Cr', '2CH': '2Cr', EZR: 'Esd', NEH: 'Ne', TOB: 'Tb', JDT: 'Jt', EST: 'Est',
  '1MA': '1Mc', '2MA': '2Mc', JOB: 'Jó', PSA: 'Sl', PRO: 'Pr', ECC: 'Ecl', SNG: 'Ct', WIS: 'Sb', SIR: 'Eclo',
  ISA: 'Is', JER: 'Jr', LAM: 'Lm', BAR: 'Br', EZK: 'Ez', DAN: 'Dn', HOS: 'Os', JOL: 'Jl', AMO: 'Am', OBA: 'Ab',
  JON: 'Jn', MIC: 'Mq', NAM: 'Na', HAB: 'Hab', ZEP: 'Sf', HAG: 'Ag', ZEC: 'Zc', MAL: 'Ml',
  MAT: 'Mt', MRK: 'Mc', LUK: 'Lc', JHN: 'Jo', ACT: 'At', ROM: 'Rm', '1CO': '1Cor', '2CO': '2Cor', GAL: 'Gl',
  EPH: 'Ef', PHP: 'Fl', COL: 'Cl', '1TH': '1Ts', '2TH': '2Ts', '1TI': '1Tm', '2TI': '2Tm', TIT: 'Tt', PHM: 'Fm',
  HEB: 'Hb', JAS: 'Tg', '1PE': '1Pd', '2PE': '2Pd', '1JN': '1Jo', '2JN': '2Jo', '3JN': '3Jo', JUD: 'Jd', REV: 'Ap',
};

// Grupos do cânon católico (ordem do livros.json)
export const GROUPS = [
  { name: 'Pentateuco', ids: ['GEN', 'EXO', 'LEV', 'NUM', 'DEU'] },
  { name: 'Livros históricos', ids: ['JOS', 'JDG', 'RUT', '1SA', '2SA', '1KI', '2KI', '1CH', '2CH', 'EZR', 'NEH', 'TOB', 'JDT', 'EST', '1MA', '2MA'] },
  { name: 'Livros sapienciais', ids: ['JOB', 'PSA', 'PRO', 'ECC', 'SNG', 'WIS', 'SIR'] },
  { name: 'Livros proféticos', ids: ['ISA', 'JER', 'LAM', 'BAR', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO', 'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL'] },
  { name: 'Evangelhos', ids: ['MAT', 'MRK', 'LUK', 'JHN'], nt: true },
  { name: 'Atos dos Apóstolos', ids: ['ACT'], nt: true },
  { name: 'Cartas', ids: ['ROM', '1CO', '2CO', 'GAL', 'EPH', 'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS', '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD'], nt: true },
  { name: 'Apocalipse', ids: ['REV'], nt: true },
];

let BOOKS = null;
const cache = new Map();

export async function books() {
  if (BOOKS) return BOOKS;
  const r = await fetch('biblia/livros.json');
  const list = await r.json();
  BOOKS = Object.fromEntries(list.map((b) => [b.livro, b]));
  return BOOKS;
}

export async function book(id) {
  if (cache.has(id)) return cache.get(id);
  const r = await fetch(`biblia/${id}.json`);
  if (!r.ok) throw new Error('Livro não encontrado');
  const d = await r.json();
  cache.set(id, d);
  return d;
}

const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// "Jo 3,16", "jo 3", "1 cor 13, 4-7", "Salmos 22" → { id, cap, v1, v2 }
export async function parseRef(text) {
  const B = await books();
  const m = /^\s*([1-3]?\s*[a-zA-ZÀ-ÿ. ]+?)\s*(\d+)(?:\s*[,:.]\s*(\d+)(?:\s*-\s*(\d+))?)?\s*$/.exec(text || '');
  if (!m) return null;
  const name = norm(m[1].replace(/[.\s]/g, ''));
  let id = Object.keys(ABBR).find((k) => norm(ABBR[k]) === name);
  if (!id) id = Object.keys(B).find((k) => norm(B[k].nome.replace(/\s/g, '')) === name);
  if (!id) id = Object.keys(B).find((k) => norm(B[k].nome.replace(/\s/g, '')).startsWith(name) && name.length >= 3);
  if (!id) return null;
  const cap = +m[2];
  if (cap < 1 || cap > B[id].capitulos) return null;
  return { id, cap, v1: m[3] ? +m[3] : null, v2: m[4] ? +m[4] : null };
}

// Busca em toda a Bíblia (carrega os 73 livros uma vez; ~6 MB)
export async function search(q, onProgress) {
  const B = await books();
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const out = [];
  const ids = Object.keys(B);
  for (let i = 0; i < ids.length; i++) {
    const d = await book(ids[i]);
    if (onProgress) onProgress(i + 1, ids.length);
    for (const c of d.capitulos) for (const v of c.versiculos) {
      const t = norm(v.texto);
      if (words.every((w) => t.includes(w))) out.push({ id: ids[i], nome: d.nome, cap: c.cap, v: v.v, texto: v.texto });
      if (out.length >= 300) return out;
    }
  }
  return out;
}
export { norm };

// Versículo do dia: lista escolhida, um por dia do ano (numeração da Vulgata nos Salmos)
const DAILY = [
  ['JHN', 3, 16], ['PSA', 22, 1], ['MAT', 11, 28], ['ISA', 40, 31], ['ROM', 8, 28], ['PHP', 4, 13], ['JER', 29, 11],
  ['LUK', 1, 38], ['JHN', 14, 6], ['PSA', 26, 1], ['MAT', 5, 8], ['1CO', 13, 4], ['PRO', 3, 5], ['JHN', 15, 5],
  ['ISA', 43, 1], ['MAT', 6, 33], ['LUK', 1, 46], ['PSA', 118, 105], ['JHN', 6, 35], ['ROM', 12, 12], ['MRK', 10, 27],
  ['PSA', 45, 11], ['JHN', 8, 12], ['MAT', 28, 20], ['2CO', 12, 9], ['LUK', 6, 36], ['PSA', 50, 12], ['JHN', 11, 25],
  ['GAL', 2, 20], ['MAT', 16, 18], ['ISA', 9, 6], ['JHN', 13, 34], ['PSA', 102, 2], ['HEB', 13, 8], ['LUK', 11, 9],
  ['ROM', 5, 8], ['1JN', 4, 16], ['PSA', 41, 2], ['MAT', 5, 14], ['JHN', 20, 29], ['EPH', 2, 8], ['SIR', 2, 6],
  ['WIS', 3, 1], ['PSA', 33, 9], ['MAT', 7, 7], ['JHN', 10, 11], ['COL', 3, 14], ['1PE', 5, 7], ['LUK', 2, 19],
  ['PSA', 90, 11], ['MIC', 6, 8], ['JAS', 1, 17], ['JHN', 21, 17], ['ISA', 55, 8], ['MAT', 18, 20], ['REV', 3, 20],
  ['PSA', 15, 11], ['2TI', 4, 7], ['LUK', 23, 46], ['ROM', 8, 31],
];
export function dailyRef(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date - start) / 86400000);
  const [id, cap, v] = DAILY[day % DAILY.length];
  return { id, cap, v };
}
export async function verse(id, cap, v) {
  const d = await book(id);
  const c = d.capitulos.find((x) => x.cap === cap);
  const vv = c && c.versiculos.find((x) => x.v === v);
  return vv ? { nome: d.nome, texto: vv.texto } : null;
}
