import { STEPS, PARTS, WHERE, POSTURES, ROLES, BOOK, RIBBONS, SEASONS, COLOR_RULES, PRECEDENCE, FIND_STEPS, GESTURES, MINISTRIES, GLOSSARY, QUIZ } from './data.js';
import { formatDate, COLORS } from './liturgical.js';
import { resolveDay, OFFICIAL, SANCTORAL_OF } from './calendar.js';
import * as BIB from './biblia.js';
import { fetchLiturgia } from './liturgia.js';
import { PRAYERS, PRAYER_GROUPS, MYSTERIES, mysteryOfDay, buildChaplet, HOURS, HOURS_FIXED, hoursInfo, OFICIO, oficioHourNow, REMINDER_HOURS, remindersICS } from './oracoes.js';

const $main = document.getElementById('main');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Preferências (por aparelho)
const store = {
  get(k, d) { try { const v = localStorage.getItem('missal.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('missal.' + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } },
};
let role = store.get('role', 'fiel');

const ROMAN = ['I', 'II', 'III', 'IV'];
const POSTURE_SVG = {
  pe: '<svg class="posture" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M12 7v7M8 10l4-2 4 2M12 14l-3 7M12 14l3 7"/></svg>',
  sentado: '<svg class="posture" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="4" r="2"/><path d="M10 7v7h6v7M7 10l3-1 4 2M5 14h5M5 14v7"/></svg>',
  joelhos: '<svg class="posture" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="4" r="2"/><path d="M11 7v7l-4 1v5M11 14l5 6h3M8 10l3-2 4 2"/></svg>',
};
const whereTag = (w) => w ? `<span class="where-tag where-${w}" title="${esc(WHERE[w].label)}">${WHERE[w].short}</span>` : '';
const colorOf = (c) => COLORS[c] || COLORS.verde;

// ---------- Views ----------
// Liturgia do dia + fitas (usado no Início e no Calendário)
function liturgyBlock(r, opts = {}) {
  const c = colorOf(r.color);
  const t = r.t;
  return `
    <div class="meta ui">
      <span class="chip"><span class="swatch" style="background:${c.hex}"></span>${c.name}</span>
      <span class="chip">${esc(r.cel.rank)}</span>
      <span class="chip">${esc(t.season)}</span>
      <span class="chip">Domingos: ano ${t.cycle}</span>
      <span class="chip">Semana: ano ${t.ferial}</span>
    </div>
    ${r.cel.kind === 'saint' ? `<p class="note">${esc(t.title)}</p>` : ''}
    ${t.note ? `<p class="note">${esc(t.note)}</p>` : ''}
    ${r.notes.map((n) => `<p class="note rubric">${esc(n)}</p>`).join('')}`;
}
function ribbonsBlock(r, opts = {}) {
  return `
    <section class="today" aria-labelledby="${opts.id || 'fitas-hoje'}">
      <h2 id="${opts.id || 'fitas-hoje'}">${opts.id ? 'Fitas do dia' : 'Fitas de hoje'}</h2>
      <p class="muted ui" style="margin-top:4px">Páginas do Missal Romano das Edições CNBB (3ª edição típica), tiradas do índice do livro. Se o seu exemplar for diferente, toque no número e corrija: o app guarda a sua correção neste aparelho.</p>
      <ol class="today-list">
        ${r.ribbons.map((b) => `
          <li>
            <span class="rb" aria-hidden="true"></span>
            <div>
              <h3>${esc(b.label)}</h3>
              <p class="where">${esc(b.where)}</p>
              <p>${esc(b.detail)}</p>
            </div>
            <label class="pg ui"><span>pág.</span><input inputmode="numeric" maxlength="5" data-page="${esc(b.page)}" value="${esc(store.get('pg.' + b.page, '') || (b.pg ? b.pg.value : ''))}" aria-label="Página do Missal: ${esc(b.label)}"></label>
            ${b.pg && b.pg.note && !store.get('pg.' + b.page, '') ? `<p class="pg-note ui">${esc(b.pg.note)}</p>` : ''}
          </li>`).join('')}
      </ol>
      <div class="readings">
        <h3>Leituras</h3>
        <p class="where">${esc(r.readings.book)}</p>
        ${r.readings.refs ? `<dl>${r.readings.refs.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
        ${r.readings.note ? `<p class="muted" style="font-size:1rem;margin-top:6px">${esc(r.readings.note)}</p>` : ''}
      </div>
      <p class="muted ui" style="font-size:.9rem;margin-top:12px">Calculado pelo calendário romano e pelo próprio do Brasil. Memórias facultativas e celebrações da sua diocese não aparecem: confira no Diretório da Liturgia da CNBB.</p>
    </section>`;
}

function viewHome(dateStr) {
  const r = resolveDay(parseIso(dateStr) || new Date());
  const today = isoDate(r.date) === isoDate(new Date());
  return `
  <section class="hero" aria-labelledby="hoje">
    <div class="ribbon${dateStr ? ' still' : ''}" aria-hidden="true"></div>
    ${dateNav(r.date, 'home-dt', '#/dia', '#/')}
    <p class="date">${esc(formatDate(r.date))}</p>
    <h1 id="hoje">${esc(r.cel.name)}</h1>
    ${liturgyBlock(r)}
  </section>
  ${dayWordBlock(r)}
  ${ribbonsBlock(r, today ? {} : { id: 'fitas-dia' })}
  <div class="hero-actions">
    <a class="btn" href="#/missa/entrada?acompanhar=1">Acompanhar a Missa passo a passo</a>
    <a class="btn ghost" href="#/calendario">Consultar outra data</a>
  </div>

  <section class="section stack">
    <h2>Como ler o Missal</h2>
    <div class="inks">
      <div class="say"><b>Orações</b><p>Impressas em preto: são as palavras que se dizem em voz alta.</p></div>
      <div class="do"><b>Rubricas</b><p>Impressas em vermelho: indicam o que se faz, como gestos, escolhas e avisos.</p></div>
    </div>
    <p class="muted" style="font-size:1rem">Este guia segue a mesma convenção: em cada parte da Missa, as orações aparecem no texto normal e as rubricas, em vermelho.</p>
  </section>

  <section class="section">
    <div class="section-head"><h2>Como você participa?</h2></div>
    <div class="roles" role="group" aria-label="Escolha sua função">
      ${ROLES.map((r) => `<button class="role-btn" data-role="${r.id}" aria-pressed="${r.id === role}">${r.name}</button>`).join('')}
    </div>
    <p class="muted ui" style="margin-top:10px" id="role-desc">${esc(ROLES.find((r) => r.id === role).desc)} Em cada parte da Missa você verá o que cabe a você.</p>
  </section>

  <section class="section">
    <h2>Aprenda</h2>
    <ul class="links" style="margin-top:12px">
      ${[
        ['#/missa', 'As partes da Missa', 'Os 29 momentos da celebração, em ordem, com a postura e onde encontrar cada texto'],
        ['#/livro', 'Como o Missal é organizado', 'As seções do livro, as fitas e o roteiro para preparar o Missal'],
        ['#/calendario', 'Ano litúrgico e cores', 'Tempos, cores, graus das celebrações e o dia litúrgico de qualquer data'],
        ['#/gestos', 'Gestos, posturas e silêncio', 'Quando ficar de pé, sentado ou de joelhos, segundo a IGMR 42–45'],
        ['#/funcoes', 'Funções na Missa', 'Diácono, acólito, leitor, concelebração'],
        ['#/teste', 'Teste o que aprendeu', '10 perguntas rápidas'],
      ].map(([h, t, d]) => `<li><a href="${h}"><h3>${t}</h3><p>${d}</p><span class="go" aria-hidden="true">›</span></a></li>`).join('')}
    </ul>
  </section>
  <p class="foot">Explicações baseadas na Instrução Geral sobre o Missal Romano (3ª edição típica, tradução da CNBB). Os números “IGMR 00” indicam os parágrafos da Instrução. Este guia não substitui o Missal nem as orientações da sua paróquia.</p>`;
}

function viewMissa() {
  let n = 0;
  return `
  <h1>As partes da Missa</h1>
  <p class="lede" style="margin-top:12px">A Missa tem duas partes principais, a Liturgia da Palavra e a Liturgia Eucarística, que formam um só ato de culto. Ritos de abertura e de conclusão as envolvem (IGMR 28).</p>
  <div class="legend">
    <span>${POSTURE_SVG.pe} De pé</span><span>${POSTURE_SVG.sentado} Sentado</span><span>${POSTURE_SVG.joelhos} De joelhos</span>
  </div>
  <div class="legend">
    ${Object.entries(WHERE).map(([k, w]) => `<span>${whereTag(k)} ${esc(w.hint)}</span>`).join('')}
  </div>
  <p style="margin-top:20px"><a class="btn" href="#/missa/entrada?acompanhar=1">Acompanhar passo a passo</a></p>
  ${PARTS.map((p, i) => `
    <section class="part" aria-labelledby="p-${p.id}">
      <div class="part-head"><span class="roman" aria-hidden="true">${ROMAN[i]}</span><h2 id="p-${p.id}">${p.name}</h2><p>${esc(p.purpose)} <span class="ref">IGMR ${p.igmr}</span></p></div>
      <ol class="timeline">
        ${STEPS.filter((s) => s.part === p.id).map((s) => { n++; return `
          <li><a href="#/missa/${s.id}">
            <span class="n">${n}</span>
            <span class="t">${esc(s.name)}</span>
            <span class="tags">${whereTag(s.where)}<span title="${POSTURES[s.posture]}">${POSTURE_SVG[s.posture]}</span></span>
          </a></li>`; }).join('')}
      </ol>
    </section>`).join('')}`;
}

function viewStep(id, follow) {
  const i = STEPS.findIndex((s) => s.id === id);
  if (i < 0) return viewNotFound();
  const s = STEPS[i];
  const partIdx = PARTS.findIndex((p) => p.id === s.part);
  const prev = STEPS[i - 1], next = STEPS[i + 1];
  const q = follow ? '?acompanhar=1' : '';
  const partSteps = (pid) => STEPS.filter((x) => x.part === pid);
  const progress = PARTS.map((p, pi) => {
    const list = partSteps(p.id);
    let pct = pi < partIdx ? 100 : pi > partIdx ? 0 : ((list.indexOf(s) + 1) / list.length) * 100;
    return `<div title="${p.name}"><i style="transform:scaleX(${pct / 100})"></i></div>`;
  }).join('');
  const roleText = s.roles[role];
  return `
  <article class="step">
    ${follow ? '' : '<a class="back" href="#/missa">‹ Todas as partes</a>'}
    <div class="progress" aria-hidden="true">${progress}</div>
    <div class="step-top"><span>${ROMAN[partIdx]}. ${PARTS[partIdx].name}</span><span>${i + 1} de ${STEPS.length}</span></div>
    <h1>${esc(s.name)}</h1>
    <div class="facts ui">
      <div>${POSTURE_SVG[s.posture]}<span><small>Postura do povo</small><strong>${POSTURES[s.posture]}</strong></span></div>
      <div><span><small>Onde está o texto</small><strong>${s.where ? WHERE[s.where].label : 'Sem texto a ler'}</strong></span></div>
      <div class="wide"><span><small>No livro</small><strong style="font-weight:500">${esc(s.missal)}</strong></span></div>
    </div>
    <p class="what">${esc(s.what)} <span class="ref">IGMR ${s.igmr}</span></p>
    ${s.say.length ? `<p class="block-label">O que se diz</p><ul class="say-list">${s.say.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${s.do.length ? `<p class="block-label rubric">O que se faz</p><ul class="do-list">${s.do.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    ${role !== 'fiel' ? `<div class="role-note"><strong>Para o ${esc(ROLES.find((r) => r.id === role).name.toLowerCase())}</strong>${roleText ? esc(roleText) : '<span class="muted">Nesta parte não há tarefa específica para você: participe com a assembleia.</span>'}</div>` : ''}
    ${s.src === 'foto' ? '<p class="src-photo">Este trecho está nas páginas da IGMR que você fotografou.</p>' : ''}
    <nav class="pager ui" aria-label="Navegar entre as partes">
      ${prev ? `<a class="btn ghost" href="#/missa/${prev.id}${q}" aria-label="Anterior: ${esc(prev.name)}">‹ Anterior</a>` : '<button class="btn ghost" disabled>‹ Anterior</button>'}
      ${next ? `<a class="btn" href="#/missa/${next.id}${q}" aria-label="Próximo: ${esc(next.name)}">Próximo ›</a>` : '<a class="btn" href="#/missa">Concluir</a>'}
    </nav>
  </article>`;
}

function viewLivro(sub) {
  const sel = BOOK.find((b) => b.id === sub) || BOOK.find((b) => b.id === 'ordinario');
  return `
  <h1>Como o Missal é organizado</h1>
  <p class="lede" style="margin-top:12px">O Missal reúne as orações que o sacerdote diz na Missa. Ele não tem as leituras: essas ficam no Lecionário. Toque numa seção do livro para ver o que ela contém.</p>
  <div class="book-wrap">
    <div class="book" role="group" aria-label="Seções do Missal, da primeira à última página">
      ${BOOK.map((b) => `<button style="flex:${b.thick};background:${b.color}" data-book="${b.id}" aria-pressed="${b.id === sel.id}" aria-label="${esc(b.name)}"><span>${SPINE[b.id] || ''}</span></button>`).join('')}
    </div>
    <p class="book-caption">Da primeira à última página. A largura sugere o volume de cada parte.</p>
    <div class="book-detail" id="book-detail" aria-live="polite">${bookDetail(sel)}</div>
  </div>

  <section class="section" id="fitas">
    <h2>As fitas: prepare o Missal antes da Missa</h2>
    <p style="margin-top:8px" class="muted">No Missal atual todas as fitas são vermelhas. O que distingue uma da outra é a página onde você a coloca. Uma ordem que ajuda: da frente para o fundo do livro, uma fita para cada texto que será usado. Combine antes com o sacerdote o prefácio, a Oração Eucarística e a bênção.</p>
    <ul class="ribbons" style="list-style:none;padding:0">
      ${RIBBONS.map((r) => `<li><span class="rb"></span><div><h3>${r.name}</h3><p class="ui" style="color:var(--ink-2)">${r.place}</p><p>${r.why}</p></div></li>`).join('')}
    </ul>
  </section>

  <section class="section" id="achar">
    <h2>Como achar a Missa do dia</h2>
    <ol class="steps">${FIND_STEPS.map((s) => `<li><div><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('')}</ol>
    <p style="margin-top:16px"><a class="btn ghost" href="#/calendario">Ver o dia litúrgico de uma data</a></p>
  </section>

  <section class="section">
    <h2>Lendo um formulário</h2>
    <p style="margin-top:8px" class="muted">Cada Missa do Próprio é um “formulário”. A ordem dos textos acompanha a celebração:</p>
    <ol class="steps">
      <li><div><h3>Antífona de entrada</h3><p>Usada se não houver canto de entrada.</p></div></li>
      <li><div><h3>Coleta</h3><p>A oração do dia, depois do “Oremos”. Antes dela, uma rubrica pode dizer se há Glória.</p></div></li>
      <li><div><h3>Oração sobre as oferendas</h3><p>Depois do “Orai, irmãos e irmãs”.</p></div></li>
      <li><div><h3>Prefácio</h3><p>Só aparece quando é próprio ou indicado; senão, usa-se o do tempo.</p></div></li>
      <li><div><h3>Antífona de comunhão</h3><p>Usada se não houver canto de comunhão.</p></div></li>
      <li><div><h3>Oração depois da comunhão</h3><p>Encerra a Liturgia Eucarística.</p></div></li>
    </ol>
  </section>`;
}
const SPINE = { tempo: 'Próprio do Tempo', ordinario: 'Ordinário', santos: 'Próprio dos Santos', comuns: 'Comuns', rituais: 'Rituais', necessidades: 'Necessid.' };
function bookDetail(b) {
  return `<h3>${esc(b.name)}</h3>
    <dl>
      <div><dt>O que contém</dt><dd>${esc(b.what)}</dd></div>
      <div><dt>Quando se usa</dt><dd>${esc(b.when)}</dd></div>
      ${b.tip ? `<div><dt class="rubric">Dica</dt><dd>${esc(b.tip)}</dd></div>` : ''}
    </dl>`;
}

function viewCalendario() {
  const today = resolveDay();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return `
  <h1>Ano litúrgico e cores</h1>
  <p class="lede" style="margin-top:12px">O ano da Igreja começa no 1º domingo do Advento. Cada tempo tem sua cor, e o Missal segue essa ordem no Próprio do Tempo.</p>

  <section class="section">
    <h2>Consulta do dia</h2>
    <p class="muted" style="margin-top:6px">Escolha uma data para ver a celebração, a cor, o que marcar no Missal e as leituras.</p>
    <form class="date-form" id="date-form">
      <label for="dt">Data</label>
      <input type="date" id="dt" value="${iso(today.date)}">
    </form>
    <div id="day-out">${dayCard(today)}</div>
  </section>

  <section class="section">
    <h2>Diretório da Liturgia oficial</h2>
    <p style="margin-top:6px">A consulta acima aplica as regras do calendário. A palavra final é do <strong>Diretório da Liturgia e da Organização da Igreja no Brasil</strong>, publicado todo ano pela CNBB. Ele traz também as memórias facultativas, as celebrações da sua diocese e as orientações pastorais.</p>
    <ul class="links" style="margin-top:12px">
      ${OFFICIAL.map((o) => `<li><a href="${o.url}" target="_blank" rel="noopener"><h3>${o.name}</h3><p>${o.what}</p><span class="go" aria-hidden="true">↗</span></a></li>`).join('')}
    </ul>
  </section>

  <section class="section">
    <h2>Os tempos</h2>
    <div class="year" aria-hidden="true">
      ${[['roxo', 4], ['branco', 3], ['verde', 8], ['roxo', 6], ['branco', 7], ['verde', 24]].map(([c, w]) => `<i style="flex:${w};background:${colorOf(c).hex}"></i>`).join('')}
    </div>
    <p class="book-caption">Proporção aproximada das semanas, do Advento a Cristo Rei.</p>
    <ul class="season-list">
      ${SEASONS.map((s) => `<li class="${s.name.startsWith(today.t.season) ? 'now' : ''}"><span class="swatch" style="background:${colorOf(s.color).hex}"></span><div><h3>${s.name}</h3><p class="muted ui">${s.span}</p><p>${s.note}</p></div></li>`).join('')}
    </ul>
  </section>

  <section class="section">
    <h2>Cores litúrgicas</h2>
    <ul class="season-list">
      ${COLOR_RULES.map((r) => `<li><span class="swatch" style="background:${colorOf(r.color).hex}"></span><div><h3>${colorOf(r.color).name}</h3><p>${r.when} <span class="ref">IGMR ${r.igmr}</span></p></div></li>`).join('')}
    </ul>
    <p class="muted" style="font-size:1rem;margin-top:12px">Em dias mais solenes podem-se usar vestes mais nobres, mesmo que não sejam da cor do dia (IGMR 346g).</p>
  </section>

  <section class="section">
    <h2>Qual celebração vence?</h2>
    <p class="muted" style="margin-top:6px">Quando dois eventos caem no mesmo dia, vale o de grau mais alto. Do maior para o menor:</p>
    <table class="table">
      <thead><tr><th>Grau</th><th>Exemplos</th><th>No Missal</th></tr></thead>
      <tbody>${PRECEDENCE.map((p) => `<tr><td>${p.rank}</td><td>${p.example}</td><td>${p.missal}</td></tr>`).join('')}</tbody>
    </table>
    <p class="muted" style="font-size:1rem;margin-top:12px">Resumo simplificado da tabela das Normas Universais sobre o Ano Litúrgico (n. 59). Na prática, o Diretório Litúrgico já resolve cada dia.</p>
  </section>`;
}
function dayCard(r) {
  return `<div class="day-card" style="--c:${colorOf(r.color).hex}">
    <p class="ui muted">${esc(formatDate(r.date))}</p>
    <h3 style="font-size:1.4rem;margin-top:4px">${esc(r.cel.name)}</h3>
    ${liturgyBlock(r)}
  </div>
  ${ribbonsBlock(r, { id: 'fitas-data' })}`;
}

function viewGestos() {
  return `
  <a class="back" href="#/mais">‹ Mais</a>
  <h1>Gestos, posturas e silêncio</h1>
  <p class="lede" style="margin-top:12px">A posição comum do corpo é sinal da unidade da comunidade: exprime e estimula o que cada um pensa e sente (IGMR 42).</p>
  <div class="cards">${GESTURES.map((g) => `<article><h3>${g.name} <span class="ref">IGMR ${g.igmr}</span></h3><p>${g.text}</p></article>`).join('')}</div>
  <section class="section">
    <h2>O canto</h2>
    <p style="margin-top:8px">O canto é sinal de alegria do coração. Dê-se preferência às partes mais importantes, sobretudo aos diálogos entre sacerdote e povo. O canto gregoriano tem o primeiro lugar, sem excluir outros gêneros de música sacra (IGMR 39–41).</p>
  </section>`;
}

function viewFuncoes() {
  return `
  <a class="back" href="#/mais">‹ Mais</a>
  <h1>Funções na Missa</h1>
  <p class="lede" style="margin-top:12px">Cada um faz tudo e só aquilo que lhe compete (IGMR 91). Toque numa função para ver o resumo.</p>
  <div style="margin-top:16px">
    ${MINISTRIES.map((m) => `<details class="min" ${m.id === role ? 'open' : ''}><summary><h3>${m.name}</h3><span class="ref">IGMR ${m.igmr}</span></summary><ul>${m.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></details>`).join('')}
  </div>
  <p class="src-photo">Esses números estão nas páginas 54–67 que você fotografou.</p>`;
}

function viewMais() {
  return `
  <h1>Mais</h1>
  <ul class="links" style="margin-top:20px">
    ${[
      ['#/catecismo', 'Catecismo da Igreja Católica', 'A estrutura e o plano para ler o Catecismo em um ano'],
      ['#/livro', 'Como o Missal é organizado', 'As seções do livro, as fitas e como achar a Missa do dia'],
      ['#/calendario', 'Calendário e consulta do dia', 'Celebração, cor e fitas de qualquer data; tempos e cores litúrgicas'],
      ['#/gestos', 'Gestos, posturas e silêncio', 'IGMR 39–45'],
      ['#/funcoes', 'Funções na Missa', 'Diácono, acólito, leitor, concelebração'],
      ['#/glossario', 'Glossário', `${GLOSSARY.length} termos da liturgia`],
      ['#/teste', 'Teste', '10 perguntas'],
    ].map(([h, t, d]) => `<li><a href="${h}"><h3>${t}</h3><p>${d}</p><span class="go" aria-hidden="true">›</span></a></li>`).join('')}
  </ul>
  <section class="section">
    <h2>Aparência</h2>
    <p class="muted" style="margin-top:6px">Automático segue a configuração do seu aparelho.</p>
    <div class="seg ui" role="group" aria-label="Tema">
      <button data-theme-opt="auto" aria-pressed="false">Automático</button>
      <button data-theme-opt="light" aria-pressed="false">Claro</button>
      <button data-theme-opt="dark" aria-pressed="false">Escuro</button>
    </div>
  </section>

  <section class="section">
    <h2>Fontes</h2>
    <p style="margin-top:8px;font-size:1rem" class="muted">Instrução Geral sobre o Missal Romano, 3ª edição típica (2002, revista em 2008), tradução da CNBB. Missal Romano, tradução brasileira da 3ª edição típica, de uso obrigatório no Brasil desde o 1º domingo do Advento de 2023. Normas Universais sobre o Ano Litúrgico e o Calendário.</p>
  </section>`;
}

function viewGlossario() {
  return `
  <a class="back" href="#/mais">‹ Mais</a>
  <h1>Glossário</h1>
  <input class="search" id="gq" type="search" placeholder="Buscar um termo (ex.: corporal)" aria-label="Buscar no glossário" autocomplete="off">
  <dl class="gloss" id="gl">${glossList('')}</dl>`;
}
function glossList(q) {
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const items = GLOSSARY.filter(([t, d]) => norm(t + ' ' + d).includes(norm(q)));
  if (!items.length) return `<p class="empty">Nenhum termo com “${esc(q)}”. Tente outra palavra ou apague a busca.</p>`;
  return items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
}

let quiz = { i: 0, score: 0, answered: false };
function viewTeste() {
  if (quiz.i >= QUIZ.length) {
    return `<a class="back" href="#/mais">‹ Mais</a><h1>Resultado</h1>
      <p class="score" style="margin-top:20px">${quiz.score}/${QUIZ.length}</p>
      <p style="margin-top:12px">${quiz.score >= 8 ? 'Você já sabe se orientar no Missal' : 'Reveja as partes da Missa e a organização do livro e tente de novo.'}</p>
      <p style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-quiz="restart">Refazer o teste</button><a class="btn ghost" href="#/missa">Rever as partes da Missa</a></p>`;
  }
  const item = QUIZ[quiz.i];
  return `<a class="back" href="#/mais">‹ Mais</a>
    <p class="ui muted">Pergunta ${quiz.i + 1} de ${QUIZ.length}</p>
    <p class="quiz-q">${esc(item.q)}</p>
    <div class="options">${item.a.map((a, k) => `<button class="option" data-opt="${k}">${esc(a)}</button>`).join('')}</div>
    <div id="fb" aria-live="polite"></div>`;
}

function viewNotFound() {
  return `<h1>Página não encontrada</h1><p style="margin-top:12px">Este endereço não existe no guia.</p><p style="margin-top:16px"><a class="btn" href="#/">Voltar ao início</a></p>`;
}


// ---------- Liturgia Diária ----------
const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseIso = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const shiftDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const COR = { roxo: 'roxo', branco: 'branco', verde: 'verde', vermelho: 'vermelho', rosa: 'rosa', preto: 'preto' };

// Números de versículo colados ao texto viram sobrescritos
function verses(t) {
  return esc(t || '').replace(/(^|[\s“"″'‘(—–-])(\d{1,3})(?=[^\d\s,.;:)%ºª])/g, '$1<sup class="vs">$2</sup>');
}
function paragraphs(t) {
  return String(t || '').split(/\n+/).filter(Boolean).map((p) => `<p>${verses(p.trim())}</p>`).join('');
}
function psalm(s) {
  const strophes = String(s.texto || '').split(/\s*(?=–\s)/).map((x) => x.replace(/^–\s*/, '').trim()).filter(Boolean);
  return `<p class="refrao"><span class="rubric ui">℟.</span> ${esc(s.refrao || '')}</p>
    ${strophes.map((x) => `<p class="strofe">${verses(x)}</p>`).join('')}`;
}
function readingBlock(label, list, kind) {
  if (!list || !list.length) return '';
  const one = (r, i) => `
    <div class="lit-reading">
      ${list.length > 1 ? `<p class="ui muted lit-opt">${i === 0 ? 'Opção 1' : 'Ou (opção ' + (i + 1) + ')'}</p>` : ''}
      <p class="lit-ref ui">${esc(r.referencia || '')}</p>
      ${r.titulo ? `<p class="lit-title">${esc(r.titulo)}</p>` : ''}
      <div class="lit-text">${kind === 'salmo' ? psalm(r) : paragraphs(r.texto)}</div>
      ${kind === 'leitura' ? '<p class="lit-resp"><span class="rubric ui">Ao final:</span> Palavra do Senhor. — Graças a Deus.</p>' : ''}
      ${kind === 'evangelho' ? '<p class="lit-resp"><span class="rubric ui">Ao final:</span> Palavra da Salvação. — Glória a vós, Senhor.</p>' : ''}
    </div>`;
  return `<section class="lit-sec" id="lit-${kind}-${label.replace(/\W+/g, '')}"><h2>${label}</h2>${list.map(one).join('<hr class="lit-or">')}</section>`;
}
function prayerBlock(label, text, where) {
  if (!text) return '';
  return `<section class="lit-sec"><h2>${label}</h2>${where ? `<p class="lit-ref ui">${where}</p>` : ''}<div class="lit-text">${paragraphs(text)}</div></section>`;
}

function dateNav(date, id, path, home) {
  const today = isoDate(new Date()) === isoDate(date);
  return `
    <nav class="lit-nav ui" aria-label="Escolher o dia">
      <a class="btn ghost lit-arrow" href="${path}/${isoDate(shiftDays(date, -1))}" aria-label="Dia anterior">‹</a>
      <label class="lit-date"><span class="sr">Data</span><span class="lit-date-txt" aria-hidden="true">${date.getDate()} ${date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')} ${date.getFullYear()}</span><input type="date" id="${id}" data-date-path="${path}" value="${isoDate(date)}"></label>
      <a class="btn ghost lit-arrow" href="${path}/${isoDate(shiftDays(date, 1))}" aria-label="Dia seguinte">›</a>
      ${today ? '' : `<a class="btn ghost lit-today" href="${home}">Hoje</a>`}
    </nav>`;
}
function viewLiturgia(dateStr) {
  const date = parseIso(dateStr) || new Date();
  const size = store.get('litSize', 1);
  setTimeout(() => loadLiturgia(date), 0);
  return `
  <div class="lit" style="--lit-scale:${size}">
    ${dateNav(date, 'lit-dt', '#/liturgia', '#/liturgia')}
    <p class="date">${esc(formatDate(date))}</p>
    <div id="lit-body" aria-live="polite"><p class="empty">Carregando a liturgia do dia…</p></div>
  </div>`;
}

async function loadLiturgia(date) {
  const body = document.getElementById('lit-body');
  if (!body) return;
  const r = resolveDay(date);
  try {
    const d = await fetchLiturgia(date);
    if (!document.getElementById('lit-body') || document.getElementById('lit-dt').value !== isoDate(date)) return;
    const corKey = COR[(d.cor || '').toLowerCase()] || r.color;
    const c = colorOf(corKey);
    const L = d.leituras || {};
    const O = d.oracoes || {};
    const A = d.antifonas || {};
    const jump = [
      L.primeiraLeitura && L.primeiraLeitura.length && ['1ª leitura', 'lit-leitura-1leitura'],
      L.salmo && L.salmo.length && ['Salmo', 'lit-salmo-Salmoresponsorial'],
      L.segundaLeitura && L.segundaLeitura.length && ['2ª leitura', 'lit-leitura-2leitura'],
      L.evangelho && L.evangelho.length && ['Evangelho', 'lit-evangelho-Evangelho'],
    ].filter(Boolean);
    body.innerHTML = `
      <h1 class="lit-h1">${esc(d.liturgia)}</h1>
      <div class="meta ui">
        <span class="chip"><span class="swatch" style="background:${c.hex}"></span>${esc(d.cor || c.name)}</span>
        <span class="chip">${esc(r.t.season)}</span>
        <span class="chip">${r.t.isSunday ? 'Domingos: ano ' + r.t.cycle : 'Semana: ano ' + r.t.ferial}</span>
      </div>
      <div class="lit-tools ui">
        <div class="jump">${jump.map(([l, id]) => `<a href="#${id}" data-jump="${id}">${l}</a>`).join('')}</div>
        <div class="seg" role="group" aria-label="Tamanho do texto">
          <button data-lit-size="-1" aria-label="Diminuir o texto">A−</button>
          <button data-lit-size="1" aria-label="Aumentar o texto">A+</button>
        </div>
      </div>
      ${A.entrada ? prayerBlock('Antífona de entrada', A.entrada) : ''}
      ${prayerBlock('Oração do dia (coleta)', O.coleta)}
      ${readingBlock('1ª leitura', L.primeiraLeitura, 'leitura')}
      ${readingBlock('Salmo responsorial', L.salmo, 'salmo')}
      ${readingBlock('2ª leitura', L.segundaLeitura, 'leitura')}
      ${readingBlock('Evangelho', L.evangelho, 'evangelho')}
      ${prayerBlock('Oração sobre as oferendas', O.oferendas)}
      ${A.comunhao ? prayerBlock('Antífona da comunhão', A.comunhao) : ''}
      ${prayerBlock('Oração depois da comunhão', O.comunhao)}
      <details class="min lit-fitas"><summary><h3>Fitas e páginas do Missal para este dia</h3></summary>${ribbonsBlock(r, { id: 'fitas-lit' })}</details>
      <p class="foot">Textos carregados de uma fonte comunitária não oficial (liturgia.up.railway.app), que reproduz a liturgia diária publicada no Brasil. Em caso de dúvida, confira na <a href="https://www.cnbb.org.br/liturgia-diaria/" target="_blank" rel="noopener">Liturgia Diária da CNBB</a> e no Diretório da Liturgia.</p>`;
  } catch (e) {
    if (!document.getElementById('lit-body')) return;
    body.innerHTML = `
      <h1 class="lit-h1">${esc(r.cel.name)}</h1>
      <p class="empty" style="color:var(--ink)">Não foi possível carregar os textos deste dia. Verifique a conexão com a internet e tente de novo. Se continuar, a fonte dos textos pode estar fora do ar.</p>
      <p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-lit-retry>Tentar de novo</button><a class="btn ghost" href="https://www.cnbb.org.br/liturgia-diaria/" target="_blank" rel="noopener">Abrir na CNBB</a></p>
      ${r.readings.refs ? `<section class="lit-sec"><h2>Leituras do dia</h2><dl class="readings">${r.readings.refs.map(([k, v]) => `<dt class="ui muted">${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>` : ''}`;
  }
}

// ---------- Orações ----------
const prayerText = (t) => String(t || '').split('\n').map((l) => l.trim() ? `<p>${esc(l)}</p>` : '<p class="gap"></p>').join('');

function viewOracoes() {
  const today = new Date();
  const r = resolveDay(today);
  const md = mysteryOfDay(today);
  const pascal = r.t.season === 'Tempo Pascal';
  const hour = OFICIO.hours.find((h) => h.id === oficioHourNow(today));
  const saved = (t) => { const s = store.get('terco.' + t, null); return s && s.i > 0 && s.day === isoDate(today) ? s : null; };
  const card = (href, title, desc, extra = '') => `<li><a href="${href}"><h3>${title}</h3><p>${desc}</p>${extra}<span class="go" aria-hidden="true">›</span></a></li>`;
  return `
  <h1>Orações</h1>
  <p class="lede" style="margin-top:12px">Terço, Rosário, o Ofício de Nossa Senhora e as orações do dia a dia, para rezar com o celular na mão.</p>

  <section class="section">
    <h2>Terços</h2>
    <ul class="links" style="margin-top:12px">
      ${card('#/oracoes/terco/' + md, `Terço de hoje: ${MYSTERIES[md].name}`, `Para ${formatDate(today).split(',')[0].toLowerCase()}. Guiado conta por conta.`, saved(md) ? '<p class="resume ui">Continuar de onde parou</p>' : '')}
      ${card('#/oracoes/rosario', 'Rosário completo', 'Os 20 mistérios: Gozosos, Luminosos, Dolorosos e Gloriosos.', saved('rosario') ? '<p class="resume ui">Continuar de onde parou</p>' : '')}
      ${card('#/oracoes/terco/misericordia', 'Terço da Misericórdia', 'Rezado com o terço comum, tradicionalmente às 15h.', saved('misericordia') ? '<p class="resume ui">Continuar de onde parou</p>' : '')}
    </ul>
    <details class="min"><summary><h3>Rezar outros mistérios</h3></summary>
      <ul class="links">${Object.entries(MYSTERIES).map(([k, m]) => card('#/oracoes/terco/' + k, m.name, `Próprios de ${m.days}.`)).join('')}</ul>
    </details>
  </section>

  <section class="section">
    <h2>Ofícios</h2>
    <ul class="links" style="margin-top:12px">
      ${card('#/oracoes/oficio/' + hour.id, 'Ofício de Nossa Senhora', `Ofício da Imaculada Conceição. Agora: ${hour.name} (${hour.time}).`)}
      ${card('#/oracoes/lectio', 'Leitura orante', 'A Lectio Divina com o Evangelho do dia, em seis passos')}
      ${card('#/oracoes/horas', 'Liturgia das Horas', 'O Ofício Divino da Igreja: o que é, as horas e como usar os livros hoje.')}
      ${card('#/oracoes/horas/lembretes', 'Lembretes das horas', getRem().on ? 'Ligados. Toque para mudar os horários.' : 'Receba um aviso na hora de Laudes, Vésperas, Completas e outras.')}
    </ul>
  </section>

  <section class="section">
    <h2>Orações</h2>
    ${pascal ? '<p class="muted ui" style="margin-top:6px">Tempo Pascal: no lugar do Angelus, reza-se a Rainha do Céu.</p>' : ''}
    ${PRAYER_GROUPS.map((g) => `
      <h3 class="group-h ui">${g.name}</h3>
      ${g.ids.map((id) => `<details class="min prayer" id="pr-${id}"><summary><h3>${PRAYERS[id].name}</h3></summary><div class="prayer-text">${prayerText(PRAYERS[id].text)}${PRAYERS[id].note ? `<p class="muted ui" style="font-size:.95rem">${esc(PRAYERS[id].note)}</p>` : ''}</div></details>`).join('')}`).join('')}
  </section>`;
}

// Terço guiado
let chap = null;
function viewTerco(type) {
  const today = new Date();
  const c = buildChaplet(type, today);
  const key = 'terco.' + (type || mysteryOfDay(today));
  const s = store.get(key, null);
  const i = s && s.day === isoDate(today) && s.i < c.steps.length ? s.i : 0;
  chap = { c, key, i };
  setTimeout(renderTerco, 0);
  return `
  <a class="back" href="#/oracoes">‹ Orações</a>
  <div class="terco" style="--lit-scale:${store.get('litSize', 1)}">
    <div class="terco-head">
      <div><h1>${esc(c.name)}</h1><p class="muted ui" style="margin-top:6px">${esc(c.note)} Toque no texto da oração para avançar.</p></div>
    </div>
    <div id="rp" aria-live="polite"></div>
  </div>`;
}
function beadsSVG(step, c) {
  const N = 55, cx = 120, cy = 108, R = 92;
  const b = step.bead || {};
  const set = b.set || 0;
  const done = (kind, idx, s) => {
    if (b.kind === 'end') return true;
    if (kind === 'pend') return b.kind === 'loop' || (b.kind === 'pend' && idx < b.idx);
    if (kind === 'loop') return b.kind === 'loop' && (s < set || (s === set && idx < b.idx));
    return false;
  };
  let out = '';
  for (let k = 0; k < N; k++) {
    const a = Math.PI / 2 + ((k + 1) / (N + 1)) * Math.PI * 2;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    const big = k % 11 === 0;
    const cur = b.kind === 'loop' && b.idx === k;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big ? 6 : 4}" class="bd${big ? ' big' : ''}${done('loop', k, set) ? ' done' : ''}${cur ? ' cur' : ''}"/>`;
  }
  const pend = [{ y: 262, big: true }, { y: 248 }, { y: 237 }, { y: 226 }];
  pend.forEach((p, idx) => { const cur = b.kind === 'pend' && b.idx === idx; out += `<circle cx="120" cy="${p.y}" r="${p.big ? 6 : 4}" class="bd${p.big ? ' big' : ''}${done('pend', idx) ? ' done' : ''}${cur ? ' cur' : ''}"/>`; });
  const medalCur = b.kind === 'pend' && b.idx === 4;
  out += `<path d="M120 200 L120 220" class="chain"/><rect x="112" y="204" width="16" height="12" rx="5" class="bd medal${medalCur ? ' cur' : ''}${done('pend', 4) ? ' done' : ''}"/>`;
  out += `<path d="M120 270v22M112 278h16" class="cross${b.kind === 'cross' ? ' cur' : ''}"/>`;
  return `<svg class="beads" viewBox="0 0 240 300" role="img" aria-label="Contas do terço">${out}</svg>`;
}
function renderTerco() {
  const el = document.getElementById('rp');
  if (!el || !chap) return;
  const { c, i } = chap;
  const st = c.steps[i];
  const pct = Math.round((i / (c.steps.length - 1)) * 100);
  const setLabel = c.sets > 1 && st.bead && st.bead.kind === 'loop' ? `<p class="ui muted">Parte ${st.bead.set + 1} de ${c.sets}</p>` : '';
  const prayer = st.p ? PRAYERS[st.p] : null;
  el.innerHTML = `
    <div class="terco-grid">
      <div class="terco-beads">${beadsSVG(st, c)}${setLabel}</div>
      <div class="terco-main">
        <div class="progress-line" aria-label="Progresso: ${pct}%"><i style="transform:scaleX(${pct / 100})"></i></div>
        <p class="step-top ui"><span>${esc(st.title)}${st.count ? '' : ''}</span><span>${i + 1} de ${c.steps.length}</span></p>
        ${st.count ? `<p class="count" aria-label="Ave-Maria ${st.count} de 10"><b>${st.count}</b><span>/10</span></p>` : ''}
        ${st.mystery ? `<div class="mystery"><p class="ui rubric">${esc(st.title)}</p><h2>${esc(st.mystery.name)}</h2><p class="ui muted">${esc(st.mystery.ref)}</p><p>${esc(st.mystery.med)}</p><p class="muted ui" style="font-size:.95rem;margin-top:8px">Contemple este mistério durante a dezena.</p></div>` : ''}
        ${st.part ? `<div class="mystery"><h2>${esc(st.title)}</h2><p class="ui muted">${esc(st.sub || '')}</p></div>` : ''}
        ${prayer ? `<button class="prayer-card" data-terco="next" aria-label="${esc(prayer.name)}. Toque para seguir."><span class="ui muted pc-sub">${esc(st.sub || '')}</span><span class="pc-text">${prayerText(prayer.text)}</span></button>` : ''}
        <div class="terco-nav ui">
          <button class="btn ghost" data-terco="prev" ${i === 0 ? 'disabled' : ''}>‹ Voltar</button>
          ${i < c.steps.length - 1 ? '<button class="btn" data-terco="next">Próximo ›</button>' : '<button class="btn" data-terco="restart">Recomeçar</button>'}
        </div>
        ${i === c.steps.length - 1 ? '<p class="done-msg">Terço concluído. Que Nossa Senhora interceda por você.</p>' : ''}
      </div>
    </div>`;
}
function moveTerco(d) {
  if (!chap) return;
  const n = chap.c.steps.length;
  chap.i = d === 0 ? 0 : Math.min(n - 1, Math.max(0, chap.i + d));
  store.set(chap.key, { i: chap.i, day: isoDate(new Date()) });
  if (d > 0 && navigator.vibrate) { try { navigator.vibrate(8); } catch { /* sem vibração */ } }
  renderTerco();
  const top = document.querySelector('.terco-main');
  if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
}

// Ofício de Nossa Senhora
function viewOficio(id) {
  const h = OFICIO.hours.find((x) => x.id === id) || OFICIO.hours.find((x) => x.id === oficioHourNow());
  const idx = OFICIO.hours.indexOf(h);
  const prev = OFICIO.hours[idx - 1], next = OFICIO.hours[idx + 1];
  return `
  <a class="back" href="#/oracoes">‹ Orações</a>
  <h1>${OFICIO.name}</h1>
  <p class="lede" style="margin-top:10px">${OFICIO.about}</p>
  <nav class="hour-tabs ui" aria-label="Horas do Ofício">${OFICIO.hours.map((x) => `<a href="#/oracoes/oficio/${x.id}" ${x.id === h.id ? 'aria-current="page"' : ''}>${x.name}<small>${x.time}</small></a>`).join('')}</nav>
  <article class="oficio lit" style="--lit-scale:${store.get('litSize', 1)}">
    <h2 class="of-h">${h.name} <span class="muted ui">${h.time}</span></h2>
    <section class="lit-sec"><h2>Abertura</h2><div class="lit-text">${prayerText(h.opening)}</div></section>
    <section class="lit-sec"><h2>Glória</h2><div class="lit-text">${prayerText(OFICIO.gloria)}</div></section>
    <section class="lit-sec"><h2>Hino</h2><div class="lit-text hymn">${prayerText(h.hymn)}</div></section>
    <section class="lit-sec"><h2>Oração</h2><div class="lit-text">${prayerText(OFICIO.oracao)}</div></section>
    ${h.closing ? `<section class="lit-sec"><h2>${h.closing.name}</h2><div class="lit-text">${prayerText(h.closing.text)}</div></section>` : ''}
  </article>
  <nav class="pager ui" aria-label="Outras horas">
    ${prev ? `<a class="btn ghost" href="#/oracoes/oficio/${prev.id}">‹ ${prev.name}</a>` : '<button class="btn ghost" disabled>‹ Anterior</button>'}
    ${next ? `<a class="btn" href="#/oracoes/oficio/${next.id}">${next.name} ›</a>` : '<a class="btn" href="#/oracoes">Concluir</a>'}
  </nav>
  <p class="foot">${OFICIO.source} Há pequenas variações de redação entre devocionários.</p>`;
}

// Liturgia das Horas (guia)
function viewHoras(open) {
  const r = resolveDay(new Date());
  const info = hoursInfo(r.t, new Date());
  return `
  <a class="back" href="#/oracoes">‹ Orações</a>
  <h1>Liturgia das Horas</h1>
  <p class="lede" style="margin-top:12px">Também chamada Ofício Divino, é a oração oficial da Igreja, que santifica as horas do dia com salmos, cânticos, leituras e preces. Padres, diáconos e religiosos a rezam por obrigação; todos os fiéis são convidados a rezar, sobretudo Laudes e Vésperas.</p>

  <section class="section">
    <h2>Hoje</h2>
    <div class="day-card" style="--c:${colorOf(r.color).hex}">
      <h3>${esc(r.cel.name)}</h3>
      <dl>
        <dt>Livro</dt><dd>${esc(info.volume)}</dd>
        <dt>Saltério</dt><dd>${info.roman ? `Semana ${info.roman} do Saltério` : 'Conforme indicado no livro'}</dd>
        <dt>Próprio</dt><dd>${esc(r.cel.kind === 'saint' ? `Próprio dos Santos: ${r.cel.name}` : `Próprio do Tempo: ${r.t.season}`)}</dd>
      </dl>
      ${info.note ? `<p style="margin-top:10px;font-size:1rem">${esc(info.note)}</p>` : ''}
    </div>
    <p class="muted" style="font-size:1rem;margin-top:10px">Os salmos seguem um ciclo de quatro semanas (o Saltério). Antífonas, leituras e orações vêm do Próprio do Tempo ou dos Santos. Nas solenidades e festas, quase tudo é próprio.</p>
  </section>

  <section class="section">
    <h2>As horas</h2>
    ${HOURS.map((h) => `<details class="min" id="hora-${h.id}" ${open === h.id ? 'open' : ''}><summary><h3>${h.name}<small class="ui muted" style="display:block;font-weight:400">${h.when}</small></h3></summary><p style="margin-bottom:10px">${h.what}</p><ol class="hour-parts">${h.parts.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></details>`).join('')}
  </section>

  <section class="section">
    <h2>Partes fixas</h2>
    ${HOURS_FIXED.map((f) => `<div class="lit-text" style="margin-top:10px">${prayerText(f.text)}</div><p class="muted ui" style="font-size:.95rem;margin-top:8px">${esc(f.note)}</p>`).join('')}
  </section>

  <section class="section">
    <h2>Como rezar com o livro</h2>
    <ol class="steps">
      <li><div><h3>Escolha o volume</h3><p>A edição brasileira tem 4 volumes. Hoje: ${esc(info.volume)}.</p></div></li>
      <li><div><h3>Marque as fitas</h3><p>Uma no Saltério (semana ${info.roman || 'indicada'}, dia da semana), outra no Próprio do dia e outra no Ordinário, onde estão as partes fixas e os cânticos de Zacarias, de Maria e de Simeão.</p></div></li>
      <li><div><h3>Siga as rubricas</h3><p>Como no Missal, o vermelho indica o que fazer: se o texto vem do Próprio ou do Saltério, se há Te Deum, se o Aleluia é omitido.</p></div></li>
    </ol>
    <p class="muted" style="font-size:1rem;margin-top:12px">Os textos completos da Liturgia das Horas são da CNBB e não estão disponíveis abertamente para outros apps. Para rezar no celular com os textos oficiais, a CNBB tem uma edição digital em parceria com o app iLiturgia.</p>
  </section>

  ${remindersBlock()}

  <section class="section">
    <h2>E o Ofício de Nossa Senhora?</h2>
    <p style="margin-top:8px">O Ofício da Imaculada Conceição é uma devoção popular, feita no modelo da Liturgia das Horas, com as mesmas horas e textos fixos. Não substitui a oração oficial da Igreja, mas é uma ótima porta de entrada.</p>
    <p style="margin-top:14px"><a class="btn ghost" href="#/oracoes/oficio/${oficioHourNow()}">Rezar o Ofício de Nossa Senhora</a></p>
  </section>`;
}

// ---------- Lembretes das horas ----------
function alertInline(msg) { const sec = document.getElementById('lembretes'); if (!sec) return; let p = sec.querySelector('.rem-msg'); if (!p) { p = document.createElement('p'); p.className = 'rem-msg rubric ui'; p.setAttribute('role', 'status'); sec.querySelector('.rem-actions').prepend(p); } p.textContent = msg; }
function getRem() {
  const s = store.get('lembretes', null) || {};
  const hours = {};
  REMINDER_HOURS.forEach((h) => { const v = (s.hours || {})[h.id] || {}; hours[h.id] = { on: v.on ?? h.on, time: v.time || h.time }; });
  return { on: s.on ?? false, hours };
}
function setRem(r) { store.set('lembretes', r); }
const notifState = () => (typeof Notification === 'undefined' ? 'unsupported' : Notification.permission);

function remindersBlock() {
  const r = getRem();
  const ns = notifState();
  const nsText = { granted: 'Notificações do aparelho ativadas.', denied: 'O aparelho bloqueou as notificações deste site. Libere nas configurações do navegador.', default: 'O aparelho ainda não permitiu notificações.', unsupported: 'Este navegador não mostra notificações de sites. No iPhone, instale o app na tela inicial primeiro.' }[ns];
  return `
  <section class="section" id="lembretes">
    <h2>Lembretes</h2>
    <p class="muted" style="margin-top:6px">Na hora escolhida, o app mostra um aviso para rezar. Marque as horas que você reza.</p>
    <div class="seg ui" role="group" aria-label="Lembretes">
      <button data-rem-master="1" aria-pressed="${r.on}">Ligados</button>
      <button data-rem-master="0" aria-pressed="${!r.on}">Desligados</button>
    </div>
    <ul class="rem-list ui">
      ${REMINDER_HOURS.map((h) => `<li>
        <label class="rem-check"><input type="checkbox" id="rem-${h.id}" data-rem-on="${h.id}" ${r.hours[h.id].on ? 'checked' : ''}><span><b>${h.name}</b><small>${h.label}</small></span></label>
        <input type="time" id="rem-t-${h.id}" data-rem-time="${h.id}" value="${r.hours[h.id].time}" aria-label="Horário de ${h.name}">
      </li>`).join('')}
    </ul>
    <div class="rem-actions">
      <div>
        <h3>Avisos com o app fechado</h3>
        <p class="muted" style="font-size:1rem">Coloque os horários marcados como alarmes diários na agenda do celular. É o jeito mais garantido: o celular avisa mesmo com o app fechado.</p>
        <button class="btn" data-rem-ics>Adicionar ao calendário do celular</button>
        <p class="muted ui" style="font-size:.9rem;margin-top:6px">No iPhone, toque em “Adicionar tudo”. No Android, abra o arquivo baixado com o Google Agenda.</p>
      </div>
      <div>
        <h3>Notificações do aparelho</h3>
        <p class="muted" style="font-size:1rem">Funcionam enquanto o app estiver aberto, mesmo em segundo plano. ${esc(nsText)}</p>
        ${ns === 'default' ? '<button class="btn ghost" data-rem-perm>Permitir notificações</button>' : ''}
      </div>
      <p><button class="btn ghost" data-rem-test>Ver como fica o aviso</button></p>
    </div>
  </section>`;
}

function dueReminder(now = new Date()) {
  const r = getRem();
  if (!r.on) return null;
  const mins = now.getHours() * 60 + now.getMinutes();
  const seen = store.get('lembrete.visto', {});
  const today = isoDate(now);
  for (const h of REMINDER_HOURS) {
    const v = r.hours[h.id];
    if (!v.on) continue;
    const [hh, mm] = v.time.split(':').map(Number);
    const t = hh * 60 + mm;
    if (mins >= t && mins < t + 60 && !(seen[today] || []).includes(h.id)) return { ...h, time: v.time };
  }
  return null;
}
function markSeen(id) {
  const today = isoDate(new Date());
  const seen = store.get('lembrete.visto', {});
  store.set('lembrete.visto', { [today]: [...new Set([...(seen[today] || []), id])] });
}
function showReminder(h, test = false) {
  let el = document.getElementById('reminder');
  if (!el) { el = document.createElement('div'); el.id = 'reminder'; el.className = 'reminder'; el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-labelledby', 'rem-title'); document.body.appendChild(el); }
  el.innerHTML = `
    <div class="rem-card">
      <p class="ui rem-kicker">${h.time} · Liturgia das Horas</p>
      <h2 id="rem-title">Está na hora de rezar ${esc(h.name)}</h2>
      <p class="muted">${esc(h.label)}</p>
      <div class="rem-btns ui">
        <a class="btn" href="#/oracoes/horas/${h.guide}" data-rem-close="${h.id}">Rezar agora</a>
        <button class="btn ghost" data-rem-close="${h.id}">Dispensar</button>
      </div>
    </div>`;
  el.hidden = false;
  el.querySelector('.btn').focus({ preventScroll: true });
  if (!test) markSeen(h.id);
}
async function systemNotify(h) {
  if (notifState() !== 'granted') return;
  const body = `${h.label}. Toque para abrir o guia.`;
  const url = `./#/oracoes/horas/${h.guide}`;
  try {
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg) await reg.showNotification(`Hora de rezar ${h.name}`, { body, icon: 'icon.svg', tag: 'lh-' + h.id, data: { url } });
    else new Notification(`Hora de rezar ${h.name}`, { body, icon: 'icon.svg', tag: 'lh-' + h.id });
  } catch { /* o aviso dentro do app continua valendo */ }
}
function checkReminders() {
  const h = dueReminder();
  if (!h) return;
  if (document.hidden) systemNotify(h);
  showReminder(h);
}
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-rem-close]');
  if (c) { const el = document.getElementById('reminder'); if (el) el.hidden = true; return; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const el = document.getElementById('reminder'); if (el && !el.hidden) el.hidden = true; } });
setInterval(checkReminders, 30000);
// O Início abre sempre no dia atual: ao abrir o app e ao voltar a ele em outro dia ou depois de 30 minutos
const homeToToday = () => { if (/^#\/dia(\/|$)/.test(location.hash)) history.replaceState(null, '', '#/'); };
let shownDay = isoDate(new Date()), hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  const newDay = isoDate(new Date()) !== shownDay;
  const onDate = /^#\/dia\//.test(location.hash);
  if (newDay || (onDate && hiddenAt && Date.now() - hiddenAt > 30 * 60000)) {
    shownDay = isoDate(new Date());
    homeToToday();
    if (/^(#\/?|#\/liturgia)?$/.test(location.hash)) { route(); syncThemeUI(); }
  }
  checkReminders();
});
if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* sem service worker */ } }

// ---------- Novidades: aparece uma única vez em cada aparelho ----------
// Para anunciar outra atualização no futuro, troque o id e a lista.
const NEWS = {
  id: '2026-12',
  items: [
    ['Próximas Missas', 'No Início, use as setas ou toque na data para ver outro dia.'],
    ['Bíblia completa', 'Com busca e versículos marcados.'],
    ['Palavra e Santo do dia', 'Logo abaixo da celebração, no Início.'],
    ['Mais orações', 'Novas orações e a Leitura orante, em Orações.'],
    ['Catecismo em um ano', 'Um plano de leitura diária, em Mais.'],
  ],
};
// O iPhone demora alguns segundos para salvar o localStorage; se o app for fechado antes, a marca se perde.
// Por isso ela vai também para o IndexedDB, que salva na hora.
function newsDb(mode, fn) {
  return new Promise((ok) => {
    try {
      const o = indexedDB.open('missal-avisos', 1);
      o.onupgradeneeded = () => o.result.createObjectStore('vistos');
      o.onerror = () => ok(undefined);
      o.onsuccess = () => {
        const t = o.result.transaction('vistos', mode, { durability: 'strict' });
        const q = fn(t.objectStore('vistos'));
        t.oncomplete = () => { o.result.close(); ok(q.result); };
        t.onerror = t.onabort = () => ok(undefined);
      };
    } catch { ok(undefined); }
  });
}
async function showNews() {
  if (store.get('novidades', '') === NEWS.id) return;
  if (await newsDb('readonly', (v) => v.get('novidades')) === NEWS.id) { store.set('novidades', NEWS.id); return; }
  const d = document.createElement('dialog');
  if (!d.showModal) return;
  d.className = 'news';
  d.setAttribute('aria-labelledby', 'news-title');
  d.innerHTML = `
    <div class="news-in">
      <h2 id="news-title" tabindex="-1" autofocus>Novidades no Guia do Missal</h2>
      <ul>${NEWS.items.map(([t, x]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}</p></li>`).join('')}</ul>
      <form method="dialog"><button class="btn">Entendi</button></form>
    </div>`;
  // gestos e teclas da janela não passam as páginas que estão atrás
  ['keydown', 'touchstart', 'touchend'].forEach((t) => d.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => d.remove());
  document.body.appendChild(d);
  d.showModal();
  store.set('novidades', NEWS.id);
  newsDb('readwrite', (v) => v.put(NEWS.id, 'novidades'));
}

// ---------- Bíblia ----------
const marksGet = () => store.get('marcas', {});
const markKey = (id, c, v) => `${id} ${c} ${v}`;
function bibCredit() { return `<p class="foot">${esc(BIB.CREDIT)} Numeração dos Salmos da Vulgata (ex.: Sl 22 = “O Senhor é meu pastor”).</p>`; }

function viewBiblia(parts, query) {
  const sub = parts[1];
  if (sub === 'busca') return viewBibliaBusca(new URLSearchParams(query || '').get('q') || '');
  if (sub === 'marcadores') return viewMarcadores();
  if (sub && parts[2]) return viewCapitulo(sub, +parts[2], new URLSearchParams(query || '').get('v'));
  if (sub) return viewLivroBiblia(sub);
  const last = store.get('ultimaLeitura', null);
  setTimeout(async () => {
    const B = await BIB.books();
    const box = document.getElementById('bib-books');
    if (box) box.innerHTML = BIB.GROUPS.map((g, gi) => `${g.nt && !BIB.GROUPS[gi - 1].nt ? '<h2 style="margin-top:40px">Novo Testamento</h2>' : ''}<h3 class="group-h ui">${g.name}</h3><div class="book-grid">${g.ids.map((id) => `<a href="#/biblia/${id}"><b>${esc(B[id].nome)}</b><small class="ui">${BIB.ABBR[id]}, ${B[id].capitulos} cap.</small></a>`).join('')}</div>`).join('');
    const vd = BIB.dailyRef(); const v = await BIB.verse(vd.id, vd.cap, vd.v);
    const el = document.getElementById('bib-vd');
    if (el && v) el.innerHTML = `<p class="kick-ui ui">Versículo do dia</p><blockquote>${esc(v.texto)}</blockquote><a class="ref-link ui" href="#/biblia/${vd.id}/${vd.cap}?v=${vd.v}">${BIB.ABBR[vd.id]} ${vd.cap},${vd.v}</a>`;
  }, 0);
  return `
  <h1>Bíblia</h1>
  <p class="lede" style="margin-top:12px">Os 73 livros da Bíblia católica, na tradução do Pe. António Pereira de Figueiredo.</p>
  <form class="bib-search ui" id="bib-form" role="search"><input class="search" id="bib-q" type="search" placeholder="Buscar uma palavra ou ir para Jo 3,16" aria-label="Buscar na Bíblia" autocomplete="off"><button class="btn" type="submit">Buscar</button></form>
  <div class="bib-top">
    ${last ? `<a class="continue" href="#/biblia/${last.id}/${last.cap}"><small class="ui muted">Continuar lendo</small><b>${esc(last.nome)} ${last.cap}</b></a>` : ''}
    <a class="continue" href="#/biblia/marcadores"><small class="ui muted">Meus marcadores</small><b>${Object.keys(marksGet()).length} versículos</b></a>
  </div>
  <div class="vd" id="bib-vd"></div>
  <section class="section"><h2>Antigo Testamento</h2><div id="bib-books"><p class="empty">Carregando os livros…</p></div></section>
  ${bibCredit()}`;
}

function viewLivroBiblia(id) {
  setTimeout(async () => {
    const B = await BIB.books(); const b = B[id]; const el = document.getElementById('bib-ch');
    if (!b) { el.innerHTML = '<p class="empty">Livro não encontrado.</p>'; return; }
    document.getElementById('bib-name').textContent = b.nome; document.title = b.nome + ' · Guia do Missal Romano';
    el.innerHTML = `<div class="ch-grid">${Array.from({ length: b.capitulos }, (_, i) => `<a href="#/biblia/${id}/${i + 1}">${i + 1}</a>`).join('')}</div>`;
  }, 0);
  return `<a class="back" href="#/biblia">‹ Bíblia</a><h1 id="bib-name">${esc(BIB.ABBR[id] || id)}</h1><p class="muted ui" style="margin-top:8px">Escolha o capítulo</p><div id="bib-ch"></div>`;
}

function viewCapitulo(id, cap, vSel) {
  const size = store.get('litSize', 1);
  setTimeout(async () => {
    const el = document.getElementById('bib-text');
    try {
      const [B, d] = await Promise.all([BIB.books(), BIB.book(id)]);
      const c = d.capitulos.find((x) => x.cap === cap);
      if (!c) { el.innerHTML = '<p class="empty">Capítulo não encontrado.</p>'; return; }
      store.set('ultimaLeitura', { id, cap, nome: d.nome });
      document.getElementById('bib-title').textContent = `${d.nome} ${cap}`;
      document.title = `${d.nome} ${cap} · Guia do Missal Romano`;
      const M = marksGet();
      el.innerHTML = c.versiculos.map((v) => `<span class="vv${M[markKey(id, cap, v.v)] ? ' marked' : ''}" id="v${v.v}" data-v="${v.v}" tabindex="0"><sup class="vs">${v.v}</sup>${esc(v.texto)} </span>`).join('');
      const max = B[id].capitulos;
      document.getElementById('bib-pager').innerHTML = `${cap > 1 ? `<a class="btn ghost" href="#/biblia/${id}/${cap - 1}">‹ Capítulo ${cap - 1}</a>` : '<span></span>'}${cap < max ? `<a class="btn" href="#/biblia/${id}/${cap + 1}">Capítulo ${cap + 1} ›</a>` : '<a class="btn" href="#/biblia">Bíblia</a>'}`;
      if (vSel) { const [a, b2] = String(vSel).split('-').map(Number); for (let i = a; i <= (b2 || a); i++) { const s = document.getElementById('v' + i); if (s) s.classList.add('focus'); } const s = document.getElementById('v' + a); if (s) setTimeout(() => s.scrollIntoView({ block: 'center' }), 50); }
    } catch { el.innerHTML = '<p class="empty">Não foi possível abrir este capítulo. Verifique a conexão e tente de novo.</p>'; }
  }, 0);
  return `
  <div class="lit" style="--lit-scale:${size}">
    <a class="back" href="#/biblia/${id}">‹ Capítulos</a>
    <div class="lit-tools ui" style="margin-top:0;border:0;padding:0">
      <h1 id="bib-title">${esc(BIB.ABBR[id] || id)} ${cap}</h1>
      <div class="seg" role="group" aria-label="Tamanho do texto"><button data-lit-size="-1" aria-label="Diminuir o texto">A−</button><button data-lit-size="1" aria-label="Aumentar o texto">A+</button></div>
    </div>
    <p class="muted ui" style="margin-top:8px;font-size:.95rem">Toque num versículo para marcar ou copiar</p>
    <div class="bib-text lit-text" id="bib-text"><p class="empty">Carregando…</p></div>
    <nav class="pager ui" id="bib-pager" aria-label="Capítulos"></nav>
    <div class="vbar ui" id="vbar" hidden><span id="vbar-ref"></span><button class="btn ghost" data-vact="mark">Marcar</button><button class="btn" data-vact="copy">Copiar</button></div>
  </div>
  ${bibCredit()}`;
}

function viewMarcadores() {
  const M = marksGet();
  const keys = Object.keys(M).sort((a, b) => M[b].t - M[a].t);
  return `<a class="back" href="#/biblia">‹ Bíblia</a><h1>Meus marcadores</h1>
  ${keys.length ? `<ul class="links" style="margin-top:20px">${keys.map((k) => { const m = M[k]; const [id, c, v] = k.split(' '); return `<li><a href="#/biblia/${id}/${c}?v=${v}"><h3>${esc(m.nome || id)} ${c},${v}</h3><p>${esc(m.texto || '')}</p><span class="go" aria-hidden="true">›</span></a></li>`; }).join('')}</ul>` : '<p class="empty">Nenhum versículo marcado ainda. Abra um capítulo e toque num versículo para marcar.</p>'}`;
}

function viewBibliaBusca(q) {
  setTimeout(async () => {
    const out = document.getElementById('bib-res');
    if (!q) { out.innerHTML = '<p class="empty">Digite uma palavra (ex.: misericórdia) ou uma citação (ex.: Jo 3,16).</p>'; return; }
    const ref = await BIB.parseRef(q);
    if (ref) { location.replace(`#/biblia/${ref.id}/${ref.cap}${ref.v1 ? `?v=${ref.v1}${ref.v2 ? '-' + ref.v2 : ''}` : ''}`); return; }
    const res = await BIB.search(q, (i, n) => { const p = document.getElementById('bib-prog'); if (p) p.textContent = `Procurando… ${Math.round((i / n) * 100)}%`; });
    if (!document.getElementById('bib-res')) return;
    const words = BIB.norm(q).split(/\s+/).filter((w) => w.length > 1);
    const hl = (t) => { let h = esc(t); for (const w of words) { const re = new RegExp(`(${w.split('').map((ch) => ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\u0300-\\u036f]?').join('')})`, 'gi'); h = h.normalize('NFD').replace(re, '<mark>$1</mark>').normalize('NFC'); } return h; };
    out.innerHTML = res.length ? `<p class="muted ui">${res.length >= 300 ? 'Mais de 300' : res.length} versículos</p><ul class="links res">${res.map((r) => `<li><a href="#/biblia/${r.id}/${r.cap}?v=${r.v}"><h3>${esc(r.nome)} ${r.cap},${r.v}</h3><p>${hl(r.texto)}</p></a></li>`).join('')}</ul>` : `<p class="empty">Nenhum versículo com “${esc(q)}”. Tente outra palavra.</p>`;
  }, 0);
  return `<a class="back" href="#/biblia">‹ Bíblia</a><h1>Buscar na Bíblia</h1>
  <form class="bib-search ui" id="bib-form" role="search"><input class="search" id="bib-q" type="search" value="${esc(q)}" placeholder="Palavra ou citação" aria-label="Buscar na Bíblia" autocomplete="off"><button class="btn" type="submit">Buscar</button></form>
  <p class="muted ui" id="bib-prog" style="margin-top:12px"></p><div id="bib-res"></div>`;
}

// ---------- Catecismo ----------
const CIC = [
  { n: 'Prólogo', t: 'A vida do homem: conhecer e amar a Deus', r: [1, 25] },
  { n: 'Primeira parte', t: 'A profissão da fé', r: [26, 1065], s: [['Eu creio, nós cremos', 26, 184], ['A profissão da fé cristã (o Credo)', 185, 1065]] },
  { n: 'Segunda parte', t: 'A celebração do mistério cristão', r: [1066, 1690], s: [['A economia sacramental', 1076, 1209], ['Os sete sacramentos da Igreja', 1210, 1690]] },
  { n: 'Terceira parte', t: 'A vida em Cristo', r: [1691, 2557], s: [['A vocação do homem: a vida no Espírito', 1699, 2051], ['Os dez mandamentos', 2052, 2557]] },
  { n: 'Quarta parte', t: 'A oração cristã', r: [2558, 2865], s: [['A oração na vida cristã', 2558, 2758], ['A oração do Senhor: o Pai-Nosso', 2759, 2865]] },
];
const CIC_URL = 'https://www.vatican.va/archive/cathechism_po/index_new/prima-pagina-cic_po.html';
function viewCatecismo() {
  const d = new Date(); const day = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
  const per = Math.ceil(2865 / 365); const a = Math.min(2865, (day - 1) * per + 1); const b = Math.min(2865, a + per - 1);
  const part = CIC.find((p) => a >= p.r[0] && a <= p.r[1]);
  return `<a class="back" href="#/mais">‹ Mais</a>
  <h1>Catecismo da Igreja Católica</h1>
  <p class="lede" style="margin-top:12px">O resumo da fé católica, em 2.865 parágrafos numerados, organizado em quatro partes.</p>
  <div class="vd" style="margin-top:24px"><p class="kick-ui ui">Catecismo em um ano</p><blockquote>Hoje: parágrafos ${a} a ${b}</blockquote><p class="muted ui" style="font-size:.95rem">${esc(part ? `${part.n}: ${part.t}` : '')}. Cerca de ${per} parágrafos por dia, do 1 ao 2.865 até 31 de dezembro</p><p style="margin-top:12px"><a class="btn" href="${CIC_URL}" target="_blank" rel="noopener">Ler no site do Vaticano</a></p></div>
  <section class="section"><h2>Estrutura</h2>
  ${CIC.map((p) => `<details class="min" ${p === part ? 'open' : ''}><summary><h3>${p.n}: ${p.t}<small class="ui muted" style="display:block;font-weight:400">§ ${p.r[0]}–${p.r[1]}</small></h3></summary>${p.s ? `<ul>${p.s.map(([t, x, y]) => `<li>${esc(t)} <span class="ref">§ ${x}–${y}</span></li>`).join('')}</ul>` : ''}</details>`).join('')}
  </section>
  <p class="foot">O texto oficial em português está no site do Vaticano e tem direitos autorais da Libreria Editrice Vaticana, por isso o app mostra a estrutura e o plano de leitura e abre o texto lá.</p>`;
}

// ---------- Leitura orante ----------
function viewLectio() {
  setTimeout(async () => {
    const el = document.getElementById('lectio-ev');
    try {
      const d = await fetchLiturgia(new Date());
      const ev = (d.leituras && d.leituras.evangelho && d.leituras.evangelho[0]) || null;
      if (!el) return;
      el.innerHTML = ev ? `<p class="lit-ref ui">${esc(ev.referencia)}</p><div class="lit-text">${paragraphs(ev.texto)}</div>` : '<p class="empty">Sem Evangelho para hoje nesta fonte.</p>';
    } catch { if (el) el.innerHTML = '<p class="empty">Não foi possível carregar o Evangelho de hoje. Verifique a conexão ou escolha um trecho na Bíblia.</p>'; }
  }, 0);
  const steps = [
    ['Preparação', 'Faça silêncio, faça o sinal da cruz e peça a luz do Espírito Santo.', PRAYERS.espirito.text],
    ['Leitura (Lectio)', 'O que o texto diz? Leia devagar, duas ou três vezes. Note uma palavra ou frase que chamou sua atenção.', null],
    ['Meditação (Meditatio)', 'O que o texto me diz? Pergunte: o que Deus quer me mostrar hoje com esta palavra? Onde ela toca a minha vida?', null],
    ['Oração (Oratio)', 'O que eu digo a Deus? Responda com suas palavras: agradeça, peça perdão, interceda.', null],
    ['Contemplação (Contemplatio)', 'Fique alguns minutos em silêncio diante de Deus, repetindo a palavra que ficou.', null],
    ['Compromisso (Actio)', 'Escolha um gesto concreto para hoje que nasça desta palavra.', null],
  ];
  return `<a class="back" href="#/oracoes">‹ Orações</a>
  <h1>Leitura orante</h1>
  <p class="lede" style="margin-top:12px">A Lectio Divina com o Evangelho do dia, em seis passos.</p>
  <ol class="steps">${steps.map(([t, d], i) => `<li><div><h3>${t}</h3><p>${d}</p>${i === 0 ? `<div class="prayer-text" style="margin-top:8px">${prayerText(PRAYERS.espirito.text)}</div>` : ''}${i === 1 ? '<div id="lectio-ev" class="lectio-ev"><p class="empty">Carregando o Evangelho de hoje…</p></div>' : ''}</div></li>`).join('')}</ol>`;
}

// ---------- Palavra e Santo do dia (início) ----------
function dayWordBlock(r) {
  setTimeout(async () => {
    const el = document.getElementById('word-day');
    if (!el) return;
    try {
      const d = await fetchLiturgia(r.date);
      const ev = d.leituras && d.leituras.evangelho && d.leituras.evangelho[0];
      if (!ev) throw new Error('sem evangelho');
      const txt = String(ev.texto).replace(/(^|\s)\d{1,3}(?=\S)/g, '$1').replace(/\s+/g, ' ').trim();
      const sentences = txt.match(/[^.!?]+[.!?]+/g) || [txt];
      const pick = sentences.find((s) => s.length > 50 && s.length < 200) || sentences[0];
      el.innerHTML = `<p class="kick-ui ui">Palavra do dia</p><blockquote>${esc(pick.trim())}</blockquote><a class="ref-link ui" href="#/liturgia/${isoDate(r.date)}">${esc(ev.referencia)}: ler o Evangelho do dia</a>`;
    } catch {
      const vd = BIB.dailyRef(r.date); const v = await BIB.verse(vd.id, vd.cap, vd.v).catch(() => null);
      el.innerHTML = v ? `<p class="kick-ui ui">Versículo do dia</p><blockquote>${esc(v.texto)}</blockquote><a class="ref-link ui" href="#/biblia/${vd.id}/${vd.cap}?v=${vd.v}">${BIB.ABBR[vd.id]} ${vd.cap},${vd.v}</a>` : '';
    }
  }, 0);
  const fx = SANCTORAL_OF(r.date);
  const saint = r.cel.kind === 'saint' ? `<p class="saint ui"><span class="muted">Santo do dia</span> <b>${esc(r.cel.name)}</b>, ${esc(r.cel.rank.toLowerCase())}</p>` : fx ? `<p class="saint ui"><span class="muted">Santo do dia</span> <b>${esc(fx[0])}</b>, não celebrado na Missa deste dia</p>` : '';
  return `<section class="word-day" aria-label="Palavra do dia"><div id="word-day" class="vd"><p class="empty">Carregando a Palavra do dia…</p></div>${saint}</section>`;
}

// ---------- Tema ----------
const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');
function themePref() { return store.get('theme', 'auto'); }
function isDark() { const p = themePref(); return p === 'dark' || (p === 'auto' && darkMQ.matches); }
function applyTheme(pref) {
  store.set('theme', pref);
  if (pref === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = pref;
  syncThemeUI();
}
function syncThemeUI() {
  const btn = document.getElementById('theme-btn'), dark = isDark();
  btn.classList.toggle('is-dark', dark);
  btn.setAttribute('aria-label', dark ? 'Mudar para o modo claro' : 'Mudar para o modo escuro');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#1A1816' : '#A8232B');
  document.querySelectorAll('[data-theme-opt]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeOpt === themePref()));
}
document.getElementById('theme-btn').addEventListener('click', () => applyTheme(isDark() ? 'light' : 'dark'));
darkMQ.addEventListener('change', syncThemeUI);

// ---------- Router ----------
function route() {
  const [path, query] = location.hash.replace(/^#/, '').split('?');
  const parts = (path || '/').split('/').filter(Boolean);
  const follow = /acompanhar=1/.test(query || '');
  let html, nav = parts[0] || 'inicio';
  switch (parts[0]) {
    case undefined: html = viewHome(); break;
    case 'dia': html = viewHome(parts[1]); nav = 'inicio'; break;
    case 'missa': html = parts[1] ? viewStep(parts[1], follow) : viewMissa(); break;
    case 'livro': html = viewLivro(parts[1]); break;
    case 'calendario': html = viewCalendario(); break;
    case 'liturgia': html = viewLiturgia(parts[1]); break;
    case 'biblia': html = viewBiblia(parts, query); break;
    case 'catecismo': html = viewCatecismo(); nav = 'mais'; break;
    case 'oracoes':
      if (parts[1] === 'terco') html = viewTerco(parts[2]);
      else if (parts[1] === 'rosario') html = viewTerco('rosario');
      else if (parts[1] === 'oficio') html = viewOficio(parts[2]);
      else if (parts[1] === 'horas') html = viewHoras(parts[2]);
      else if (parts[1] === 'lectio') html = viewLectio();
      else html = viewOracoes();
      break;
    case 'gestos': html = viewGestos(); nav = 'mais'; break;
    case 'funcoes': html = viewFuncoes(); nav = 'mais'; break;
    case 'glossario': html = viewGlossario(); nav = 'mais'; break;
    case 'teste': html = viewTeste(); nav = 'mais'; break;
    case 'mais': html = viewMais(); break;
    default: html = viewNotFound();
  }
  $main.innerHTML = html;
  document.querySelectorAll('[data-nav]').forEach((a) => { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  const h1 = $main.querySelector('h1');
  document.title = (h1 && parts[0] ? h1.textContent + ' · ' : '') + 'Guia do Missal Romano';
  // Âncoras dentro do Livro (#/livro/achar, #/livro/fitas)
  const anchor = parts[0] === 'livro' && parts[1] && document.getElementById(parts[1]);
  if (anchor) anchor.scrollIntoView(); else window.scrollTo(0, 0);
  if (parts[0]) $main.focus({ preventScroll: true });
  const openHour = parts[0] === 'oracoes' && parts[1] === 'horas' && parts[2] && (document.getElementById('hora-' + parts[2]) || document.getElementById(parts[2]));
  if (openHour) setTimeout(() => openHour.scrollIntoView({ block: "start" }), 60);
  const curHour = $main.querySelector('.hour-tabs [aria-current]');
  if (curHour) curHour.parentElement.scrollLeft = curHour.offsetLeft - 16;
}

// ---------- Interações ----------
$main.addEventListener('submit', (e) => {
  if (e.target.id === 'bib-form') { e.preventDefault(); const q = document.getElementById('bib-q').value.trim(); if (q) location.hash = '#/biblia/busca?q=' + encodeURIComponent(q); }
});
let vSel = null;
$main.addEventListener('click', async (e) => {
  const vv = e.target.closest('.vv');
  if (vv) {
    document.querySelectorAll('.vv.sel').forEach((x) => x.classList.remove('sel'));
    vv.classList.add('sel'); vSel = +vv.dataset.v;
    const [, , id, cap] = location.hash.split('?')[0].split('/');
    const bar = document.getElementById('vbar'); bar.hidden = false;
    document.getElementById('vbar-ref').textContent = `${BIB.ABBR[id]} ${cap},${vSel}`;
    bar.querySelector('[data-vact="mark"]').textContent = marksGet()[markKey(id, +cap, vSel)] ? 'Desmarcar' : 'Marcar';
    return;
  }
  const va = e.target.closest('[data-vact]');
  if (va && vSel) {
    const [, , id, cap] = location.hash.split('?')[0].split('/');
    const span = document.getElementById('v' + vSel); const texto = span.textContent.replace(/^\d+/, '').trim();
    const nome = document.getElementById('bib-title').textContent.replace(/\s\d+$/, '');
    if (va.dataset.vact === 'mark') {
      const M = marksGet(); const k = markKey(id, +cap, vSel);
      if (M[k]) { delete M[k]; span.classList.remove('marked'); va.textContent = 'Marcar'; } else { M[k] = { t: Date.now(), nome, texto }; span.classList.add('marked'); va.textContent = 'Desmarcar'; }
      store.set('marcas', M);
    } else {
      const t = `“${texto}” (${BIB.ABBR[id]} ${cap},${vSel})`;
      try { await navigator.clipboard.writeText(t); va.textContent = 'Copiado'; } catch { va.textContent = 'Não foi possível copiar'; }
      setTimeout(() => { va.textContent = 'Copiar'; }, 1500);
    }
    return;
  }
  const rm = e.target.closest('[data-rem-master]');
  if (rm) { const r = getRem(); r.on = rm.dataset.remMaster === '1'; setRem(r); document.querySelectorAll('[data-rem-master]').forEach((b) => b.setAttribute('aria-pressed', b === rm)); if (r.on) checkReminders(); return; }
  if (e.target.closest('[data-rem-test]')) { const h = REMINDER_HOURS.find((x) => x.id === 'vesperas'); showReminder({ ...h, time: getRem().hours.vesperas.time }, true); return; }
  if (e.target.closest('[data-rem-perm]')) { try { await Notification.requestPermission(); } catch { /* recusado */ } route(); return; }
  if (e.target.closest('[data-rem-ics]')) {
    const r = getRem(); const sel = REMINDER_HOURS.filter((h) => r.hours[h.id].on).map((h) => ({ ...h, time: r.hours[h.id].time }));
    if (!sel.length) { alertInline('Marque pelo menos uma hora antes de adicionar ao calendário.'); return; }
    const url = URL.createObjectURL(new Blob([remindersICS(sel)], { type: 'text/calendar' }));
    const a = document.createElement('a'); a.href = url; a.download = 'liturgia-das-horas.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000); return;
  }
  const tc = e.target.closest('[data-terco]');
  if (tc) { const a = tc.dataset.terco; moveTerco(a === 'next' ? 1 : a === 'prev' ? -1 : 0); return; }
  const ls = e.target.closest('[data-lit-size]');
  if (ls) { const v = Math.min(1.5, Math.max(0.85, +(store.get('litSize', 1) + 0.15 * +ls.dataset.litSize).toFixed(2))); store.set('litSize', v); document.querySelector('.lit').style.setProperty('--lit-scale', v); return; }
  if (e.target.closest('[data-lit-retry]')) { const v = document.getElementById('lit-dt').value; loadLiturgia(parseIso(v)); return; }
  const jp = e.target.closest('[data-jump]');
  if (jp) { e.preventDefault(); const el = document.getElementById(jp.dataset.jump); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
  const th = e.target.closest('[data-theme-opt]');
  if (th) { applyTheme(th.dataset.themeOpt); return; }
  const r = e.target.closest('[data-role]');
  if (r) {
    role = r.dataset.role; store.set('role', role);
    document.querySelectorAll('[data-role]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.role === role));
    document.getElementById('role-desc').textContent = ROLES.find((x) => x.id === role).desc + ' Em cada parte da Missa você verá o que cabe a você.';
    return;
  }
  const b = e.target.closest('[data-book]');
  if (b) {
    document.querySelectorAll('[data-book]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.getElementById('book-detail').innerHTML = bookDetail(BOOK.find((x) => x.id === b.dataset.book));
    return;
  }
  const o = e.target.closest('[data-opt]');
  if (o && !quiz.answered) {
    quiz.answered = true;
    const item = QUIZ[quiz.i], k = +o.dataset.opt, ok = k === item.c;
    if (ok) quiz.score++;
    document.querySelectorAll('[data-opt]').forEach((x) => { x.disabled = true; if (+x.dataset.opt === item.c) x.classList.add('right'); });
    if (!ok) o.classList.add('wrong');
    document.getElementById('fb').innerHTML = `<div class="feedback"><strong class="ui">${ok ? 'Certo.' : 'Não é essa.'}</strong> ${esc(item.why)}</div><p style="margin-top:14px"><button class="btn" data-quiz="next">${quiz.i + 1 < QUIZ.length ? 'Próxima pergunta' : 'Ver resultado'}</button></p>`;
    document.querySelector('[data-quiz="next"]').focus();
    return;
  }
  const qz = e.target.closest('[data-quiz]');
  if (qz) {
    if (qz.dataset.quiz === 'restart') quiz = { i: 0, score: 0, answered: false };
    else { quiz.i++; quiz.answered = false; }
    $main.innerHTML = viewTeste();
  }
});
$main.addEventListener('change', (e) => {
  const on = e.target.dataset.remOn, tm = e.target.dataset.remTime;
  if (on || tm) { const r = getRem(); if (on) r.hours[on].on = e.target.checked; if (tm && e.target.value) r.hours[tm].time = e.target.value; setRem(r); }
});
$main.addEventListener('input', (e) => {
  // ignora anos incompletos enquanto a pessoa digita a data no teclado
  if (e.target.dataset.datePath) { if (/^20\d\d-/.test(e.target.value)) location.hash = e.target.dataset.datePath + '/' + e.target.value; return; }
  if (e.target.dataset.page) { const k = e.target.dataset.page, v = e.target.value.replace(/\D/g, ''); e.target.value = v; store.set('pg.' + k, v); document.querySelectorAll(`[data-page="${CSS.escape(k)}"]`).forEach((x) => { if (x !== e.target) x.value = v; }); return; }
  if (e.target.id === 'gq') document.getElementById('gl').innerHTML = glossList(e.target.value.trim());
  if (e.target.id === 'dt' && e.target.value) {
    const [y, m, d] = e.target.value.split('-').map(Number);
    document.getElementById('day-out').innerHTML = dayCard(resolveDay(new Date(y, m - 1, d)));
  }
});
// Setas do teclado no modo passo a passo
document.addEventListener('keydown', (e) => {
  if (e.target.matches && e.target.matches('input, textarea')) return;
  if (/^#\/oracoes\/(terco|rosario)/.test(location.hash)) {
    if (e.key === 'ArrowRight' || e.key === ' ') { if (e.key === ' ' && e.target.closest && e.target.closest('button')) return; e.preventDefault(); moveTerco(1); }
    if (e.key === 'ArrowLeft') moveTerco(-1);
    return;
  }
  if (!location.hash.startsWith('#/missa/')) return;
  const pager = $main.querySelector('.pager');
  if (!pager) return;
  const links = pager.querySelectorAll('a');
  if (e.key === 'ArrowRight') { const n = [...links].find((a) => /Próximo|Concluir/.test(a.textContent)); if (n) location.hash = n.getAttribute('href'); }
  if (e.key === 'ArrowLeft') { const p = [...links].find((a) => /Anterior/.test(a.textContent)); if (p) location.hash = p.getAttribute('href'); }
});
// Deslizar no celular
let tx = null;
$main.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
$main.addEventListener('touchend', (e) => {
  if (tx === null || !/^#\/(missa\/|oracoes\/(terco|rosario))/.test(location.hash)) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) < 70) return;
  document.dispatchEvent(new KeyboardEvent('keydown', { key: dx < 0 ? 'ArrowRight' : 'ArrowLeft' }));
});

window.addEventListener('hashchange', () => { route(); syncThemeUI(); });
homeToToday();
route();
syncThemeUI();
checkReminders();
showNews();
