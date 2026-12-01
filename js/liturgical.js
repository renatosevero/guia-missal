// Cálculo do tempo litúrgico (Rito Romano, calendário do Brasil: Epifania no domingo entre 2 e 8 de janeiro)
const DAY = 86400000;
const d0 = (y, m, d) => new Date(y, m, d);
export const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const diffDays = (a, b) => Math.round((stripTime(a) - stripTime(b)) / DAY);
export function stripTime(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
    f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return d0(y, month - 1, day);
}
export function adventStart(y) { // 4º domingo antes do Natal
  const xmas = d0(y, 11, 25);
  const dow = xmas.getDay();
  const lastSundayBefore = addDays(xmas, dow === 0 ? -7 : -dow);
  return addDays(lastSundayBefore, -21);
}
export function epiphanyBR(y) { // domingo entre 2 e 8 de janeiro
  for (let d = 2; d <= 8; d++) { const dt = d0(y, 0, d); if (dt.getDay() === 0) return dt; }
}
export function baptism(y) {
  const ep = epiphanyBR(y);
  return ep.getDate() >= 7 ? addDays(ep, 1) : addDays(ep, 7);
}
const ORD = ['', '1º', '2º', '3º', '4º', '5º', '6º', '7º', '8º', '9º', '10º', '11º', '12º', '13º', '14º', '15º', '16º', '17º', '18º', '19º', '20º', '21º', '22º', '23º', '24º', '25º', '26º', '27º', '28º', '29º', '30º', '31º', '32º', '33º', '34º'];
const WEEKDAY = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];

export const COLORS = {
  roxo: { name: 'Roxo', hex: '#5E2E7E', ink: '#fff' },
  branco: { name: 'Branco', hex: '#F3EFE6', ink: '#1F1D1B' },
  verde: { name: 'Verde', hex: '#2E6B45', ink: '#fff' },
  vermelho: { name: 'Vermelho', hex: '#A8232B', ink: '#fff' },
  rosa: { name: 'Rosa', hex: '#D98AA5', ink: '#1F1D1B' },
  preto: { name: 'Preto', hex: '#222', ink: '#fff' },
};

export function liturgicalDay(date = new Date()) {
  date = stripTime(date);
  const y = date.getFullYear();
  const adv = adventStart(y);
  const litYearEnd = date >= adv ? y + 1 : y; // ano civil em que o ano litúrgico termina
  const cycle = ['C', 'A', 'B'][litYearEnd % 3];
  const ferial = litYearEnd % 2 === 1 ? 'I' : 'II';
  const E = easter(y);
  const ash = addDays(E, -46), palm = addDays(E, -7), holyThu = addDays(E, -3), pent = addDays(E, 49);
  const bap = baptism(y);
  const dow = date.getDay();
  const wd = WEEKDAY[dow];
  let season, title, color, note = '';
  const sundayOf = (dt) => addDays(dt, -dt.getDay());

  if (date >= adv) {
    if (date < d0(y, 11, 25)) {
      season = 'Advento';
      const w = Math.floor(diffDays(date, adv) / 7) + 1;
      title = dow === 0 ? `${ORD[w]} Domingo do Advento` : `${wd} da ${ORD[w].replace('º', 'ª')} Semana do Advento`;
      color = w === 3 && dow === 0 ? 'rosa' : 'roxo';
      if (date >= d0(y, 11, 17)) { note = 'De 17 a 24 de dezembro o Missal traz formulários próprios para cada dia (féria privilegiada).'; if (dow !== 0) title = `${wd}, ${date.getDate()} de dezembro`; }
      if (w === 3 && dow === 0) note = 'Domingo Gaudete: pode-se usar o rosa (IGMR 346f).';
    } else {
      season = 'Natal'; color = 'branco';
      title = date.getDate() === 25 ? 'Natal do Senhor' : `${wd} do Tempo do Natal`;
      if (date.getDate() <= 31 && date.getDate() >= 25 && date.getDate() !== 25) title = `${wd} da Oitava do Natal`;
    }
  } else if (date < bap || (date.getMonth() === 0 && diffDays(date, bap) === 0)) {
    season = 'Natal'; color = 'branco';
    if (+date === +epiphanyBR(y)) title = 'Epifania do Senhor';
    else if (+date === +bap) title = 'Batismo do Senhor';
    else if (date.getMonth() === 0 && date.getDate() === 1) title = 'Santa Maria, Mãe de Deus';
    else title = `${wd} do Tempo do Natal`;
  } else if (date < ash) {
    season = 'Tempo Comum'; color = 'verde';
    const w = Math.floor(diffDays(sundayOf(date), sundayOf(bap)) / 7) + 1;
    title = dow === 0 ? `${ORD[w]} Domingo do Tempo Comum` : `${wd} da ${ORD[w].replace('º', 'ª')} Semana do Tempo Comum`;
  } else if (date < holyThu) {
    season = 'Quaresma'; color = 'roxo';
    if (+date === +ash) title = 'Quarta-feira de Cinzas';
    else if (date < addDays(ash, 4)) title = `${wd} depois das Cinzas`;
    else if (date >= palm) { title = dow === 0 ? 'Domingo de Ramos da Paixão do Senhor' : `${wd} da Semana Santa`; if (dow === 0) color = 'vermelho'; }
    else {
      const w = Math.floor(diffDays(date, addDays(ash, 4)) / 7) + 1;
      title = dow === 0 ? `${ORD[w]} Domingo da Quaresma` : `${wd} da ${ORD[w].replace('º', 'ª')} Semana da Quaresma`;
      if (w === 4 && dow === 0) { color = 'rosa'; note = 'Domingo Laetare: pode-se usar o rosa (IGMR 346f).'; }
    }
  } else if (date < E) {
    season = 'Tríduo Pascal';
    const map = { 4: ['Quinta-feira Santa — Ceia do Senhor', 'branco'], 5: ['Sexta-feira da Paixão do Senhor', 'vermelho'], 6: ['Sábado Santo — Vigília Pascal à noite', 'branco'] };
    [title, color] = map[dow];
    if (dow === 5) note = 'Neste dia não se celebra a Missa: há a Celebração da Paixão do Senhor.';
  } else if (date <= pent) {
    season = 'Tempo Pascal'; color = 'branco';
    const w = Math.floor(diffDays(date, E) / 7) + 1;
    if (+date === +E) title = 'Domingo da Páscoa da Ressurreição do Senhor';
    else if (+date === +pent) { title = 'Domingo de Pentecostes'; color = 'vermelho'; }
    else if (w === 1) title = `${wd} da Oitava da Páscoa`;
    else title = dow === 0 ? `${ORD[w]} Domingo da Páscoa` : `${wd} da ${ORD[w].replace('º', 'ª')} Semana da Páscoa`;
    if (+date === +addDays(E, 42)) title = 'Ascensão do Senhor (no Brasil, transferida para o domingo)';
  } else {
    season = 'Tempo Comum'; color = 'verde';
    const christKing = addDays(adv, -7);
    const w = 34 - Math.floor(diffDays(christKing, sundayOf(date)) / 7);
    if (+date === +christKing) { title = 'Nosso Senhor Jesus Cristo, Rei do Universo'; color = 'branco'; }
    else if (+date === +addDays(pent, 7)) { title = 'Santíssima Trindade'; color = 'branco'; }
    else title = dow === 0 ? `${ORD[w]} Domingo do Tempo Comum` : `${wd} da ${ORD[w].replace('º', 'ª')} Semana do Tempo Comum`;
  }
  const isSunday = dow === 0;
  return {
    date, season, title, color, note, cycle, ferial, isSunday,
    lectionary: isSunday ? `Lecionário Dominical — Ano ${cycle}` : `Lecionário Semanal — ano ${ferial} (${ferial === 'I' ? 'ímpar' : 'par'}) para a 1ª leitura; o Evangelho é o mesmo todo ano`,
    missalPart: 'Próprio do Tempo — ' + season,
  };
}

export function formatDate(d) {
  const s = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
