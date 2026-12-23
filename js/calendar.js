// Consulta do dia: calendário romano geral + próprio do Brasil + tabela de precedência (simplificada).
// Resume as regras que o Diretório da Liturgia da CNBB aplica. Em caso de diferença, vale o Diretório.
import { liturgicalDay, easter, addDays, stripTime } from './liturgical.js';
import * as P from './pages.js';

// S = solenidade, F = festa, M = memória obrigatória, FS = festa do Senhor (vence domingo do Tempo Comum)
// c: comum sugerido quando o formulário não é completo
const SANCTORAL = {
  '01-02': ['São Basílio Magno e São Gregório Nazianzeno', 'M', 'branco', 'pastores ou doutores'],
  '01-17': ['Santo Antão', 'M', 'branco', 'santos (religiosos)'],
  '01-21': ['Santa Inês', 'M', 'vermelho', 'mártires ou virgens'],
  '01-24': ['São Francisco de Sales', 'M', 'branco', 'pastores ou doutores'],
  '01-25': ['Conversão de São Paulo', 'F', 'branco'],
  '01-26': ['São Timóteo e São Tito', 'M', 'branco', 'pastores'],
  '01-28': ['Santo Tomás de Aquino', 'M', 'branco', 'doutores'],
  '01-31': ['São João Bosco', 'M', 'branco', 'pastores ou santos (educadores)'],
  '02-02': ['Apresentação do Senhor', 'FS', 'branco'],
  '02-05': ['Santa Águeda', 'M', 'vermelho', 'mártires ou virgens'],
  '02-06': ['São Paulo Miki e companheiros', 'M', 'vermelho', 'mártires'],
  '02-10': ['Santa Escolástica', 'M', 'branco', 'virgens'],
  '02-14': ['São Cirilo e São Metódio', 'M', 'branco', 'pastores'],
  '02-22': ['Cátedra de São Pedro', 'F', 'branco'],
  '02-23': ['São Policarpo', 'M', 'vermelho', 'mártires'],
  '03-07': ['Santa Perpétua e Santa Felicidade', 'M', 'vermelho', 'mártires'],
  '03-19': ['São José, Esposo da Virgem Maria', 'S', 'branco'],
  '03-25': ['Anunciação do Senhor', 'S', 'branco'],
  '04-07': ['São João Batista de la Salle', 'M', 'branco', 'santos (educadores)'],
  '04-11': ['Santo Estanislau', 'M', 'vermelho', 'mártires'],
  '04-25': ['São Marcos, Evangelista', 'F', 'vermelho'],
  '04-29': ['Santa Catarina de Sena', 'M', 'branco', 'virgens'],
  '05-02': ['Santo Atanásio', 'M', 'branco', 'pastores ou doutores'],
  '05-03': ['São Filipe e São Tiago, Apóstolos', 'F', 'vermelho'],
  '05-14': ['São Matias, Apóstolo', 'F', 'vermelho'],
  '05-26': ['São Filipe Néri', 'M', 'branco', 'pastores'],
  '05-31': ['Visitação de Nossa Senhora', 'F', 'branco'],
  '06-01': ['São Justino', 'M', 'vermelho', 'mártires'],
  '06-03': ['São Carlos Lwanga e companheiros', 'M', 'vermelho', 'mártires'],
  '06-05': ['São Bonifácio', 'M', 'vermelho', 'mártires'],
  '06-09': ['São José de Anchieta (próprio do Brasil)', 'M', 'branco', 'pastores'],
  '06-11': ['São Barnabé, Apóstolo', 'M', 'vermelho', 'mártires'],
  '06-13': ['Santo Antônio de Pádua', 'M', 'branco', 'pastores ou doutores'],
  '06-21': ['São Luís Gonzaga', 'M', 'branco', 'santos'],
  '06-24': ['Natividade de São João Batista', 'S', 'branco'],
  '06-28': ['Santo Irineu', 'M', 'vermelho', 'mártires ou doutores'],
  '06-29': ['São Pedro e São Paulo, Apóstolos', 'S', 'vermelho'],
  '07-03': ['São Tomé, Apóstolo', 'F', 'vermelho'],
  '07-09': ['Santa Paulina (próprio do Brasil)', 'M', 'branco', 'virgens ou santas'],
  '07-11': ['São Bento', 'M', 'branco', 'santos (religiosos)'],
  '07-15': ['São Boaventura', 'M', 'branco', 'pastores ou doutores'],
  '07-22': ['Santa Maria Madalena', 'F', 'branco'],
  '07-25': ['São Tiago, Apóstolo', 'F', 'vermelho'],
  '07-26': ['São Joaquim e Sant’Ana', 'M', 'branco', 'santos'],
  '07-29': ['Santa Marta, Santa Maria e São Lázaro', 'M', 'branco', 'santos'],
  '07-31': ['Santo Inácio de Loyola', 'M', 'branco', 'pastores'],
  '08-01': ['Santo Afonso Maria de Ligório', 'M', 'branco', 'pastores ou doutores'],
  '08-04': ['São João Maria Vianney', 'M', 'branco', 'pastores'],
  '08-06': ['Transfiguração do Senhor', 'FS', 'branco'],
  '08-08': ['São Domingos', 'M', 'branco', 'pastores'],
  '08-10': ['São Lourenço', 'F', 'vermelho'],
  '08-11': ['Santa Clara', 'M', 'branco', 'virgens'],
  '08-13': ['Santa Dulce dos Pobres (próprio do Brasil)', 'M', 'branco', 'santas'],
  '08-14': ['São Maximiliano Maria Kolbe', 'M', 'vermelho', 'mártires'],
  '08-15': ['Assunção de Nossa Senhora', 'S', 'branco'],
  '08-20': ['São Bernardo', 'M', 'branco', 'doutores'],
  '08-21': ['São Pio X', 'M', 'branco', 'pastores'],
  '08-22': ['Nossa Senhora Rainha', 'M', 'branco', 'Nossa Senhora'],
  '08-24': ['São Bartolomeu, Apóstolo', 'F', 'vermelho'],
  '08-27': ['Santa Mônica', 'M', 'branco', 'santas'],
  '08-28': ['Santo Agostinho', 'M', 'branco', 'pastores ou doutores'],
  '08-29': ['Martírio de São João Batista', 'M', 'vermelho', ''],
  '09-03': ['São Gregório Magno', 'M', 'branco', 'pastores ou doutores'],
  '09-08': ['Natividade de Nossa Senhora', 'F', 'branco'],
  '09-13': ['São João Crisóstomo', 'M', 'branco', 'pastores ou doutores'],
  '09-14': ['Exaltação da Santa Cruz', 'FS', 'vermelho'],
  '09-15': ['Nossa Senhora das Dores', 'M', 'branco', ''],
  '09-16': ['São Cornélio e São Cipriano', 'M', 'vermelho', 'mártires'],
  '09-20': ['Santo André Kim Taegon e companheiros', 'M', 'vermelho', 'mártires'],
  '09-21': ['São Mateus, Apóstolo e Evangelista', 'F', 'vermelho'],
  '09-23': ['São Pio de Pietrelcina', 'M', 'branco', 'pastores'],
  '09-27': ['São Vicente de Paulo', 'M', 'branco', 'santos'],
  '09-29': ['São Miguel, São Gabriel e São Rafael, Arcanjos', 'F', 'branco'],
  '09-30': ['São Jerônimo', 'M', 'branco', 'doutores'],
  '10-01': ['Santa Teresa do Menino Jesus', 'M', 'branco', 'virgens'],
  '10-02': ['Santos Anjos da Guarda', 'M', 'branco', ''],
  '10-03': ['Santos Mártires de Cunhaú e Uruaçu (próprio do Brasil)', 'M', 'vermelho', 'mártires'],
  '10-04': ['São Francisco de Assis', 'M', 'branco', 'santos'],
  '10-07': ['Nossa Senhora do Rosário', 'M', 'branco', ''],
  '10-12': ['Nossa Senhora da Conceição Aparecida, Padroeira do Brasil', 'S', 'branco'],
  '10-15': ['Santa Teresa de Jesus', 'M', 'branco', 'virgens ou doutores'],
  '10-17': ['Santo Inácio de Antioquia', 'M', 'vermelho', 'mártires'],
  '10-18': ['São Lucas, Evangelista', 'F', 'vermelho'],
  '10-25': ['Santo Antônio de Sant’Ana Galvão (próprio do Brasil)', 'M', 'branco', 'pastores ou santos'],
  '10-28': ['São Simão e São Judas, Apóstolos', 'F', 'vermelho'],
  '11-01': ['Todos os Santos', 'S', 'branco'],
  '11-02': ['Comemoração de todos os fiéis defuntos', 'D', 'roxo'],
  '11-04': ['São Carlos Borromeu', 'M', 'branco', 'pastores'],
  '11-09': ['Dedicação da Basílica do Latrão', 'FS', 'branco'],
  '11-10': ['São Leão Magno', 'M', 'branco', 'pastores ou doutores'],
  '11-11': ['São Martinho de Tours', 'M', 'branco', 'pastores'],
  '11-12': ['São Josafá', 'M', 'vermelho', 'mártires'],
  '11-17': ['Santa Isabel da Hungria', 'M', 'branco', 'santas'],
  '11-21': ['Apresentação de Nossa Senhora', 'M', 'branco', ''],
  '11-22': ['Santa Cecília', 'M', 'vermelho', 'mártires ou virgens'],
  '11-24': ['Santo André Dung-Lac e companheiros', 'M', 'vermelho', 'mártires'],
  '11-30': ['Santo André, Apóstolo', 'F', 'vermelho'],
  '12-03': ['São Francisco Xavier', 'M', 'branco', 'pastores'],
  '12-07': ['Santo Ambrósio', 'M', 'branco', 'pastores ou doutores'],
  '12-08': ['Imaculada Conceição de Nossa Senhora', 'S', 'branco'],
  '12-12': ['Nossa Senhora de Guadalupe, Padroeira da América Latina', 'F', 'branco'],
  '12-13': ['Santa Luzia', 'M', 'vermelho', 'mártires ou virgens'],
  '12-14': ['São João da Cruz', 'M', 'branco', 'pastores ou doutores'],
  '12-26': ['Santo Estêvão, primeiro mártir', 'F', 'vermelho'],
  '12-27': ['São João, Apóstolo e Evangelista', 'F', 'branco'],
  '12-28': ['Santos Inocentes, mártires', 'F', 'vermelho'],
};
// No Brasil estas solenidades passam para o domingo quando não caem em domingo
const BR_TO_SUNDAY = ['06-29', '08-15', '11-01'];

const key = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const same = (a, b) => +stripTime(a) === +stripTime(b);
const nextSunday = (d) => addDays(d, 7 - d.getDay());
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

// Celebrações móveis e transferências do ano civil.
// Formato da entrada: [nome, grau, cor, comum, nota de transferência, chave da página]
function movable(y) {
  const E = easter(y), palm = addDays(E, -7), m = new Map();
  const put = (d, v) => m.set(+stripTime(d), v);
  const moved = (k, note) => { const e = SANCTORAL[k]; return [e[0], e[1], e[2], e[3] || '', note, k]; };
  put(addDays(E, 60), ['Santíssimo Corpo e Sangue de Cristo', 'S', 'branco', '', '', 'corpus']);
  put(addDays(E, 68), ['Sagrado Coração de Jesus', 'S', 'branco', '', '', 'sagrado-coracao']);
  put(addDays(E, 69), ['Imaculado Coração de Maria', 'M', 'branco', '', '', 'imaculado-coracao']);
  put(addDays(E, 50), ['Bem-aventurada Virgem Maria, Mãe da Igreja', 'M', 'branco', '', '', 'mae-igreja']);
  // Sagrada Família: domingo na oitava do Natal; se não houver, 30 de dezembro
  let sf = null; for (let d = 26; d <= 31; d++) if (new Date(y, 11, d).getDay() === 0) sf = new Date(y, 11, d);
  put(sf || new Date(y, 11, 30), ['Sagrada Família de Jesus, Maria e José', 'FS', 'branco', '', '', 'sagrada-familia']);
  // Transferências no Brasil (conforme o índice do Missal):
  // São Pedro e São Paulo: domingo entre 28 de junho e 4 de julho; Assunção e Todos os Santos: domingo seguinte.
  for (const k of BR_TO_SUNDAY) {
    const [mm, dd] = k.split('-').map(Number), d = new Date(y, mm - 1, dd);
    if (d.getDay() === 0) continue;
    let s;
    if (k === '06-29') { s = new Date(y, 5, 28); while (s.getDay() !== 0) s = addDays(s, 1); }
    else s = nextSunday(d);
    if (k === '11-01' && s.getDate() === 2) continue; // não coincide com Finados: fica no dia 1º
    put(s, moved(k, 'no Brasil, celebrada neste domingo'));
    put(d, null);
  }
  // Solenidades impedidas
  const jose = new Date(y, 2, 19), anun = new Date(y, 2, 25), imac = new Date(y, 11, 8);
  if (jose >= palm && jose < addDays(E, 8)) { put(addDays(palm, -1), moved('03-19', 'transferida (caiu na Semana Santa)')); put(jose, null); }
  else if (jose.getDay() === 0) { put(addDays(jose, 1), moved('03-19', 'transferida (caiu em domingo da Quaresma)')); put(jose, null); }
  if (anun >= palm && anun < addDays(E, 8)) { put(addDays(E, 8), moved('03-25', 'transferida (caiu na Semana Santa ou na oitava da Páscoa)')); put(anun, null); }
  else if (anun.getDay() === 0) { put(addDays(anun, 1), moved('03-25', 'transferida (caiu em domingo)')); put(anun, null); }
  if (imac.getDay() === 0) { put(addDays(imac, 1), moved('12-08', 'transferida (caiu em domingo do Advento)')); put(imac, null); }
  return m;
}

function isPrivileged(t, date) {
  const y = date.getFullYear(), E = easter(y);
  if (t.season === 'Tríduo Pascal') return true;
  if (['Advento', 'Quaresma'].includes(t.season) && t.isSunday) return true;
  if (t.season === 'Tempo Pascal' && (t.isSunday || date < addDays(E, 8))) return true;
  if (t.season === 'Quaresma' && (date >= addDays(E, -7) || same(date, addDays(E, -46)))) return true; // Semana Santa e Cinzas
  if (t.season === 'Natal' && /Natal do Senhor|Epifania|Batismo|Mãe de Deus/.test(t.title)) return true;
  if (/Santíssima Trindade|Rei do Universo|Pentecostes|Ascensão/.test(t.title)) return true;
  return false;
}

const RANK_NAME = { S: 'Solenidade', F: 'Festa', FS: 'Festa do Senhor', M: 'Memória obrigatória', D: 'Comemoração', season: '' };
const pg = (value, approx = false, note = '') => (value ? { value: String(value), approx, note } : null);
const list = (pairs) => pairs.map(([n, p]) => `${n} (p. ${p})`).join(', ');

export function resolveDay(date = new Date()) {
  date = stripTime(date);
  const t = liturgicalDay(date);
  const mv = movable(date.getFullYear());
  const notes = [];
  const fx = SANCTORAL[key(date)];
  let entry = fx ? [fx[0], fx[1], fx[2], fx[3] || '', '', key(date)] : null;
  if (mv.has(+date)) entry = mv.get(+date) || null;
  if (BR_TO_SUNDAY.includes(key(date)) && mv.has(+date) && mv.get(+date) === null) {
    notes.push(`${SANCTORAL[key(date)][0]}: no Brasil, celebrada no domingo.`);
  }
  const [name, rank, color, comum, transferNote, pageKey] = entry || [];
  const privileged = isPrivileged(t, date);
  const advLate = t.season === 'Advento' && date.getMonth() === 11 && date.getDate() >= 17;
  const xmasOctave = date.getMonth() === 11 && date.getDate() > 25;
  const lentWeekday = t.season === 'Quaresma' && !t.isSunday;

  let cel = { kind: 'season', name: t.title, rank: t.isSunday ? 'Domingo' : (privileged ? 'Dia privilegiado' : 'Féria'), color: t.color };
  if (entry) {
    const c = { kind: 'saint', name, color, comum, pageKey };
    if (privileged) {
      if (rank === 'S') notes.push(`${name} é transferida neste ano (cai num dia privilegiado). Confira a data no Diretório.`);
      else notes.push(`${name} não é celebrada este ano: cede lugar ao ${t.title}.`);
    } else if (rank === 'S' || rank === 'D') {
      cel = { ...c, rank: RANK_NAME[rank], code: rank };
    } else if (rank === 'FS' || (rank === 'F' && !t.isSunday)) {
      cel = { ...c, rank: 'Festa', code: 'F' };
    } else if (rank === 'F' && t.isSunday) {
      notes.push(`${name} (festa) não é celebrada: o domingo tem precedência.`);
    } else if (rank === 'M') {
      if (t.isSunday) notes.push(`${name}: memória omitida, porque hoje é domingo.`);
      else if (lentWeekday || advLate || xmasOctave) {
        notes.push(`${name}: pode ser feita apenas a comemoração (a coleta do santo, p. ${P.SANTOS[pageKey] || '—'}, no lugar da coleta do dia). A Missa é a do dia.`);
      } else cel = { ...c, rank: 'Memória obrigatória', code: 'M' };
    }
    if (transferNote && cel.kind === 'saint') notes.push(`${name}: ${transferNote}.`);
  }
  // Glória e Creio (IGMR 53 e 68)
  const solemnLike = (cel.kind === 'saint' && cel.code === 'S') || /Natal do Senhor|Mãe de Deus|Epifania|Páscoa da Ressurreição|Pentecostes|Ascensão|Trindade|Rei do Universo/.test(cel.name);
  const octave = /Oitava/.test(t.title);
  const gloria = cel.code === 'D' ? false : solemnLike || (cel.kind === 'saint' && cel.code === 'F') || octave || (t.isSunday && !['Advento', 'Quaresma'].includes(t.season)) || /Batismo/.test(cel.name);
  const credo = cel.code !== 'D' && (solemnLike || t.isSunday);

  // Liturgia do dia: as fitas
  const ribbons = [];
  const dm = `${date.getDate()} de ${MONTHS[date.getMonth()]}`;
  if (cel.kind === 'saint' && cel.code !== 'D') {
    const p = P.SANTOS[cel.pageKey] || P.TEMPO[cel.name];
    const where = P.TEMPO[cel.name] ? 'Próprio do Tempo' : `Próprio dos Santos — ${/^\d/.test(cel.pageKey) ? dm : 'data móvel'}`;
    ribbons.push({ id: 'proprio', label: 'Próprio do dia', where, detail: cel.name + (cel.code === 'M' ? '. Na memória, a coleta é própria; as outras orações podem vir do Comum ou da féria.' : ''), page: `form:${cel.pageKey}`, pg: pg(p) });
  } else if (cel.code === 'D') {
    ribbons.push({ id: 'proprio', label: 'Próprio do dia', where: 'Próprio dos Santos — 2 de novembro', detail: 'Comemoração de todos os fiéis defuntos. O Missal traz três formulários; o sacerdote escolhe um.', page: 'form:11-02', pg: pg(P.SANTOS['11-02']) });
  } else {
    const tp = P.tempoPage(t, date);
    const exact = tp && !tp.approx ? tp.p : null;
    const holyWeek = t.season === 'Quaresma' && date >= addDays(easter(date.getFullYear()), -7);
    const start = holyWeek ? P.SEASON_START['Semana Santa'] : P.SEASON_START[t.season];
    ribbons.push({ id: 'proprio', label: 'Próprio do dia', where: `Próprio do Tempo — ${holyWeek ? 'Semana Santa' : t.season}`, detail: cel.name, page: `form:${t.title}`,
      pg: exact ? pg(exact, false, tp.note || '') : tp ? pg(tp.p, true, tp.note) : pg(start, true, `O índice do Missal não traz a página de cada dia. O ${holyWeek ? 'tempo' : t.season} começa na p. ${start}: procure a partir dela pelo título do dia.`) });
  }
  ribbons.push({ id: 'ordinario', label: 'Ordinário', where: 'Ordinário da Missa — Ritos iniciais', detail: `${gloria ? 'Com Glória' : 'Sem Glória'}, ${credo ? 'com Creio' : 'sem Creio'}`, page: 'ordinario', pg: pg(P.ORDINARIO.ritosIniciais) });
  const pref = preface(t, cel, date);
  ribbons.push({ id: 'prefacio', label: 'Prefácio', where: pref.where || 'Ordinário — Prefácios', detail: pref.text, page: `pref:${pref.key}`, pg: pg(pref.page) });
  const oe = (t.isSunday || solemnLike) ? 'Oração Eucarística III' : 'Oração Eucarística II';
  ribbons.push({ id: 'oe', label: 'Oração Eucarística', where: 'Ordinário — Orações Eucarísticas', detail: `${oe}${t.isSunday || solemnLike ? ' (ou I, p. 523)' : ''}: sugestão da IGMR 365. Quem escolhe é o sacerdote.`, page: `oe:${oe}`, pg: pg(P.OE[oe]) });
  if (cel.kind === 'saint' && cel.code === 'M' && cel.comum) {
    const opts = cel.comum.split(' ou ').map((c) => [c, P.COMUNS[c.split(' ')[0]]]).filter(([, p]) => p);
    ribbons.push({ id: 'comum', label: 'Comum', where: `Missas dos Comuns — ${cel.comum}`, detail: `Para as orações que o formulário do santo não traz${opts.length > 1 ? ': ' + list(opts) : ''}.`, page: `comum:${cel.comum}`, pg: pg(opts[0] && opts[0][1]) });
  } else if (t.isSunday || solemnLike) {
    const b = { Advento: 'Advento', Natal: 'Natal', Quaresma: 'Paixão do Senhor', 'Tempo Pascal': 'Tempo Pascal', 'Tempo Comum': 'Tempo Comum' }[t.season] || 'do dia';
    ribbons.push({ id: 'bencao', label: 'Bênção solene (opcional)', where: 'Ordinário — Bênçãos no fim da Missa e orações sobre o povo', detail: `Bênção solene: ${b}. A seção começa na p. ${P.ORDINARIO.bencaos}.`, page: `bencao:${b}`, pg: pg(P.ORDINARIO.bencaos, true, 'Início da seção de bênçãos solenes.') });
  }
  return { date, t, cel, notes, gloria, credo, ribbons, readings: readings(t, cel, date), color: cel.color };
}

// Prefácio do dia: { text, key, page }
const PROPER_PREFACE = {
  '03-25': 'Anunciação', '09-14': 'Exaltação da Santa Cruz', '02-02': 'Apresentação do Senhor', '08-06': 'Transfiguração',
  '08-15': 'Nossa Senhora VI (Assunção)', '10-12': 'Nossa Senhora VII (Aparecida)', '12-08': 'Nossa Senhora VII (Imaculada)',
  '09-29': 'Anjos (29/9)', '10-02': 'Anjos (2/10)', '06-24': 'São João Batista (24/6)', '08-29': 'São João Batista (29/8)',
  '03-19': 'São José (19/3)', '06-29': 'São Pedro e São Paulo', '07-22': 'Santa Maria Madalena', '11-01': 'Todos os Santos',
  '11-09': 'Dedicação I', 'corpus': 'Santíssima Eucaristia I', 'sagrado-coracao': 'Sagrado Coração',
};
function preface(t, cel, date) {
  const one = (name, extra = '') => ({ text: `${name}${extra}`, key: name, page: P.PREFACIOS[name] });
  if (cel.code === 'D') return { ...one('Defuntos I', ' (ou II a V, pp. 519–522)') };
  if (cel.kind === 'saint') {
    if (cel.pageKey === 'sagrada-familia') return one('Natal I', ' (ou II, p. 456; III, p. 457)');
    const proper = PROPER_PREFACE[cel.pageKey];
    if (proper) return { ...one(proper, ' (próprio da celebração)'), where: P.PREFACIOS[proper] > 600 || P.PREFACIOS[proper] < 430 ? 'No próprio formulário do dia' : 'Ordinário — Prefácios' };
    if (/Nossa Senhora|Maria/.test(cel.name)) return one('Nossa Senhora I', ' (ou II, p. 494)');
    if (/Apóstol/.test(cel.name)) return one('Apóstolos I', ' (ou II, p. 499)');
    if (cel.color === 'vermelho') return one('Mártires I', ' (ou II, p. 503)');
    const c = cel.comum || '';
    if (/^pastores/.test(c)) return one('Pastores I', ' (ou II, p. 505; ou dos Santos)');
    if (/^doutores/.test(c)) return one('Doutores I', ' (ou II, p. 507)');
    if (/^virgens/.test(c)) return one('Virgens e Religiosos');
    return one('Santos I', ' (ou II, p. 501)');
  }
  switch (t.season) {
    case 'Advento': return date.getDate() >= 17 && date.getMonth() === 11
      ? one('Advento II', ' (de 17 a 24 de dezembro; ou II/A, p. 454)')
      : one('Advento I', ' (até 16 de dezembro; ou I/A, p. 452)');
    case 'Natal':
      if (/Epifania/.test(t.title)) return one('Epifania');
      if (/Batismo/.test(t.title)) return { ...one('Batismo do Senhor', ' (próprio)'), where: 'Próprio do Tempo — no formulário do dia' };
      if (/Mãe de Deus/.test(t.title)) return one('Nossa Senhora I', ' (Maternidade de Maria)');
      return one('Natal I', ' (ou II, p. 456; III, p. 457)');
    case 'Quaresma': {
      if (/Ramos/.test(t.title)) return { ...one('Paixão do Senhor III (Ramos)', ' (próprio)'), where: 'Próprio do Tempo — no formulário do dia' };
      if (/Semana Santa/.test(t.title)) return one('Paixão do Senhor II');
      if (t.isSunday) {
        const w = Number((t.title.match(/(\d)º/) || [])[1]);
        const n = ['', 'VI (1º domingo)', 'VII (2º domingo)', 'VIII (3º domingo)', 'IX (4º domingo)', 'X (5º domingo)'][w];
        const extra = w >= 3 ? ' (próprio, com as leituras do ano A; nos anos B e C pode-se usar Quaresma I ou II)' : ' (próprio)';
        return { ...one(`Quaresma ${n}`, extra), where: 'Próprio do Tempo — no formulário do domingo' };
      }
      return one('Quaresma I', ' (ou II a IV, pp. 460–462)');
    }
    case 'Tríduo Pascal': return { text: 'Prefácio próprio do dia (no formulário)', key: 'triduo', page: null, where: 'Próprio do Tempo — Tríduo Pascal' };
    case 'Tempo Pascal':
      if (/Ascensão/.test(t.title)) return one('Ascensão I', ' (ou II, p. 472)');
      if (/Pentecostes/.test(t.title)) return { ...one('Pentecostes', ' (próprio)'), where: 'Próprio do Tempo — no formulário do dia' };
      if (/Oitava|Páscoa da Ressurreição/.test(t.title)) return one('Páscoa I', ' (“neste dia”)');
      if (date > addDays(easter(date.getFullYear()), 39)) return one('Ascensão III', ' (depois da Ascensão; ou da Páscoa I a V)');
      return one('Páscoa I', ' (ou II a V, pp. 467–470)');
    default:
      if (/Trindade/.test(t.title)) return { ...one('Santíssima Trindade', ' (próprio)'), where: 'Próprio do Tempo — no formulário do dia' };
      if (/Rei do Universo/.test(t.title)) return { ...one('Cristo Rei', ' (próprio)'), where: 'Próprio do Tempo — no formulário do dia' };
      return t.isSunday ? one('Domingos do Tempo Comum I', ' (ou II a X, pp. 475–483)') : one('Comum I', ' (ou II a X, pp. 510–517; ou dos Domingos)');
  }
}

// Leituras: Advento e Natal (ano B para os domingos de 2026–2027); fora daí, indica o livro e a semana.
const ADVENT_WEEKDAYS = {
  '1-1': ['Is 2,1-5 (no ano A: Is 4,2-6)', 'Mt 8,5-11'], '1-2': ['Is 11,1-10', 'Lc 10,21-24'], '1-3': ['Is 25,6-10a', 'Mt 15,29-37'],
  '1-4': ['Is 26,1-6', 'Mt 7,21.24-27'], '1-5': ['Is 29,17-24', 'Mt 9,27-31'], '1-6': ['Is 30,19-21.23-26', 'Mt 9,35–10,1.5a.6-8'],
  '2-1': ['Is 35,1-10', 'Lc 5,17-26'], '2-2': ['Is 40,1-11', 'Mt 18,12-14'], '2-3': ['Is 40,25-31', 'Mt 11,28-30'],
  '2-4': ['Is 41,13-20', 'Mt 11,11-15'], '2-5': ['Is 48,17-19', 'Mt 11,16-19'], '2-6': ['Eclo 48,1-4.9-11', 'Mt 17,10-13'],
  '3-1': ['Nm 24,2-7.15-17a', 'Mt 21,23-27'], '3-2': ['Sf 3,1-2.9-13', 'Mt 21,28-32'], '3-3': ['Is 45,6b-8.18.21b-25', 'Lc 7,19-23'],
  '3-4': ['Is 54,1-10', 'Lc 7,24-30'], '3-5': ['Is 56,1-3a.6-8', 'Jo 5,33-36'],
};
const ADVENT_LATE = {
  17: ['Gn 49,2.8-10', 'Mt 1,1-17'], 18: ['Jr 23,5-8', 'Mt 1,18-24'], 19: ['Jz 13,2-7.24-25a', 'Lc 1,5-25'], 20: ['Is 7,10-14', 'Lc 1,26-38'],
  21: ['Ct 2,8-14 ou Sf 3,14-18a', 'Lc 1,39-45'], 22: ['1Sm 1,24-28', 'Lc 1,46-56'], 23: ['Ml 3,1-4.23-24', 'Lc 1,57-66'], 24: ['2Sm 7,1-5.8b-12.14a.16', 'Lc 1,67-79'],
};
const ADVENT_SUNDAYS_B = {
  1: ['Is 63,16b-17.19b; 64,2b-7', '1Cor 1,3-9', 'Mc 13,33-37'], 2: ['Is 40,1-5.9-11', '2Pd 3,8-14', 'Mc 1,1-8'],
  3: ['Is 61,1-2a.10-11', '1Ts 5,16-24', 'Jo 1,6-8.19-28'], 4: ['2Sm 7,1-5.8b-12.14a.16', 'Rm 16,25-27', 'Lc 1,26-38'],
};
function readings(t, cel, date) {
  const base = { book: t.isSunday ? `Lecionário Dominical — ano ${t.cycle}` : `Lecionário Semanal — ano ${t.ferial} (${t.ferial === 'I' ? 'ímpar' : 'par'})`, refs: null };
  if (cel.kind === 'saint' && (cel.code === 'S' || cel.code === 'F')) return { book: 'Lecionário Santoral (ou Dominical, se for domingo)', refs: null, note: `Leituras próprias de ${cel.name}.` };
  if (cel.code === 'D') return { book: 'Lecionário — Missas pelos fiéis defuntos', refs: null };
  if (t.season === 'Advento') {
    if (date.getDate() >= 17 && date.getMonth() === 11 && !t.isSunday) { const r = ADVENT_LATE[date.getDate()]; return { ...base, book: 'Lecionário Semanal (dias 17 a 24 de dezembro)', refs: [['1ª leitura', r[0]], ['Evangelho', r[1]]] }; }
    const w = Number((t.title.match(/(\d)[ºª]/) || [])[1]);
    if (t.isSunday && t.cycle === 'B' && ADVENT_SUNDAYS_B[w]) { const r = ADVENT_SUNDAYS_B[w]; return { ...base, refs: [['1ª leitura', r[0]], ['2ª leitura', r[1]], ['Evangelho', r[2]]] }; }
    const r = ADVENT_WEEKDAYS[`${w}-${date.getDay()}`];
    if (r) return { ...base, book: 'Lecionário Semanal (no Advento, as leituras são as mesmas todos os anos)', refs: [['1ª leitura', r[0]], ['Evangelho', r[1]]], note: cel.kind === 'saint' ? 'Na memória, usam-se em geral as leituras do dia (féria).' : '' };
  }
  return { ...base, note: `Procure no Lecionário: ${t.title}.` };
}

export const OFFICIAL = [
  { name: 'Liturgia Diária — CNBB', url: 'https://www.cnbb.org.br/liturgia-diaria/', what: 'Leituras e orações de cada dia, publicadas pela CNBB.' },
  { name: 'Edições CNBB', url: 'https://edicoescnbb.com.br/', what: 'Onde comprar o Diretório da Liturgia do ano e o Missal Romano.' },
];

// Santo do calendário fixo para uma data (Santo do dia)
export function SANCTORAL_OF(date) { const k = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; return SANCTORAL[k] || null; }
