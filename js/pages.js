// Páginas do Missal Romano — Edições CNBB, tradução brasileira da 3ª edição típica (2023).
// Fonte: índices do próprio livro (Índice geral, Índice dos prefácios, Índice alfabético das celebrações),
// fotografados na pasta "Índice".
//
// O índice geral só dá o início de cada tempo do Próprio do Tempo. Para os dias sem página própria
// no índice (ex.: dias de semana do Advento), o app mostra o início do tempo e marca como "início do tempo".

export const SEASON_START = {
  'Advento': 95, 'Natal': 125, 'Quaresma': 161, 'Semana Santa': 216, 'Tríduo Pascal': 244,
  'Tempo Pascal': 273, 'Tempo Comum': 381, 'Solenidades do Senhor': 417,
};

export const ORDINARIO = {
  ritosIniciais: 430, palavra: 443, eucaristica: 446, prefacios: 451, comunhao: 569, ritosFinais: 575,
  bencaos: 578, umSoMinistro: 594,
};

export const OE = {
  'Oração Eucarística I': 523, 'Oração Eucarística II': 536, 'Oração Eucarística III': 545,
  'Oração Eucarística IV': 554, 'Oração Eucarística V': 564,
  'Reconciliação I': 602, 'Reconciliação II': 608,
  'Diversas Circunstâncias I': 614, 'Diversas Circunstâncias II': 620, 'Diversas Circunstâncias III': 626, 'Diversas Circunstâncias IV': 632,
  'Missas com crianças I': 639, 'Missas com crianças II': 645, 'Missas com crianças III': 651,
};

// Formulários do Próprio do Tempo com página no índice
export const TEMPO = {
  'Natal do Senhor': 126, 'Sagrada Família de Jesus, Maria e José': 134, 'Santa Maria, Mãe de Deus': 138,
  'Epifania do Senhor': 141, 'Batismo do Senhor': 158, 'Domingo de Ramos da Paixão do Senhor': 216,
  'Domingo da Páscoa da Ressurreição do Senhor': 274, 'Ascensão do Senhor (no Brasil, transferida para o domingo)': 355,
  'Santíssima Trindade': 417, 'Santíssimo Corpo e Sangue de Cristo': 420, 'Sagrado Coração de Jesus': 422,
  'Nosso Senhor Jesus Cristo, Rei do Universo': 425,
};

// Próprio dos Santos e celebrações móveis (Índice alfabético das celebrações)
export const SANTOS = {
  '01-02': 659, '01-17': 662, '01-21': 664, '01-24': 665, '01-25': 666, '01-26': 667, '01-28': 668, '01-31': 669,
  '02-02': 670, '02-05': 676, '02-06': 676, '02-10': 678, '02-14': 679, '02-22': 682, '02-23': 683,
  '03-07': 684, '03-19': 688, '03-25': 692,
  '04-07': 697, '04-11': 698, '04-25': 701, '04-29': 703,
  '05-02': 708, '05-03': 709, '05-14': 712, '05-26': 717, '05-31': 719,
  '06-01': 724, '06-03': 725, '06-05': 726, '06-09': 728, '06-11': 729, '06-13': 730, '06-21': 731, '06-24': 733, '06-28': 736, '06-29': 738,
  '07-03': 743, '07-09': 746, '07-11': 747, '07-15': 750, '07-22': 754, '07-25': 757, '07-26': 758, '07-29': 759, '07-31': 761,
  '08-01': 763, '08-04': 765, '08-06': 767, '08-08': 771, '08-10': 772, '08-11': 774, '08-13': 775, '08-14': 776, '08-15': 778,
  '08-20': 783, '08-21': 784, '08-22': 785, '08-24': 788, '08-27': 790, '08-28': 791, '08-29': 792,
  '09-03': 795, '09-08': 796, '09-13': 799, '09-14': 800, '09-15': 802, '09-16': 803, '09-20': 806, '09-21': 807, '09-23': 808,
  '09-27': 810, '09-29': 812, '09-30': 814,
  '10-01': 816, '10-02': 817, '10-03': 819, '10-04': 820, '10-07': 823, '10-12': 826, '10-15': 830, '10-17': 832, '10-18': 833,
  '10-25': 838, '10-28': 839,
  '11-01': 841, '11-02': 845, '11-04': 849, '11-09': 850, '11-10': 853, '11-11': 854, '11-12': 855, '11-17': 858, '11-21': 861,
  '11-22': 861, '11-24': 863, '11-30': 865,
  '12-03': 867, '12-07': 869, '12-08': 871, '12-12': 875, '12-13': 877, '12-14': 877, '12-26': 879, '12-27': 881, '12-28': 882,
  'mae-igreja': 720, 'imaculado-coracao': 722, 'corpus': 420, 'sagrado-coracao': 422, 'sagrada-familia': 134,
};

// Prefácios (Índice dos prefácios). Formato: nome → página
export const PREFACIOS = {
  'Advento I': 451, 'Advento I/A': 452, 'Advento II': 453, 'Advento II/A': 454,
  'Natal I': 455, 'Natal II': 456, 'Natal III': 457, 'Epifania': 458,
  'Quaresma I': 459, 'Quaresma II': 460, 'Quaresma III': 461, 'Quaresma IV': 462, 'Quaresma V': 463,
  'Quaresma VI (1º domingo)': 170, 'Quaresma VII (2º domingo)': 178, 'Quaresma VIII (3º domingo)': 187, 'Quaresma IX (4º domingo)': 196, 'Quaresma X (5º domingo)': 204,
  'Paixão do Senhor I': 464, 'Paixão do Senhor II': 465, 'Paixão do Senhor III (Ramos)': 225,
  'Páscoa I': 466, 'Páscoa II': 467, 'Páscoa III': 468, 'Páscoa IV': 469, 'Páscoa V': 470,
  'Ascensão I': 471, 'Ascensão II': 472, 'Ascensão III': 473, 'Pentecostes': 379,
  'Domingos do Tempo Comum I': 474, 'Domingos do Tempo Comum X': 483,
  'Comum I': 509, 'Comum VI': 514,
  'Santíssima Trindade': 418, 'Anunciação': 694, 'Batismo do Senhor': 159, 'Sagrado Coração': 423, 'Exaltação da Santa Cruz': 801,
  'Santíssima Eucaristia I': 486, 'Santíssima Eucaristia II': 487, 'Apresentação do Senhor': 674, 'Cristo Rei': 426, 'Transfiguração': 768,
  'Dedicação I': 1046, 'Dedicação II': 1047,
  'Nossa Senhora I': 493, 'Nossa Senhora II': 494, 'Nossa Senhora III': 495, 'Nossa Senhora VI (Assunção)': 781,
  'Nossa Senhora VII (Aparecida)': 828, 'Nossa Senhora VII (Imaculada)': 873,
  'Anjos (29/9)': 813, 'Anjos (2/10)': 818, 'São João Batista (24/6)': 735, 'São João Batista (29/8)': 793,
  'São José (19/3)': 690, 'São Pedro e São Paulo': 741, 'Santa Maria Madalena': 754,
  'Apóstolos I': 498, 'Apóstolos II': 499, 'Santos I': 500, 'Santos II': 501, 'Todos os Santos': 843,
  'Mártires I': 502, 'Mártires II': 503, 'Pastores I': 504, 'Pastores II': 505, 'Doutores I': 506, 'Doutores II': 507, 'Virgens e Religiosos': 508,
  'Defuntos I': 518,
};

export const COMUNS = {
  'dedicação': 887, 'Nossa Senhora': 892, 'mártires': 904, 'pastores': 921, 'doutores': 936, 'virgens': 938, 'santos': 943, 'santas': 943,
};

export const DEFUNTOS = { exequias: 1166, aniversario: 1174, diversas: 1178 };
export const APENDICES = { aspersao: 1224, oracoesUniversais: 1232 };

// Advento e Natal, dia a dia (fotos das pp. 95–140 do Missal)
const ADVENTO = {
  '1º Domingo do Advento': 96,
  'Segunda-feira da 1ª Semana do Advento': 97, 'Terça-feira da 1ª Semana do Advento': 98, 'Quarta-feira da 1ª Semana do Advento': 99,
  'Quinta-feira da 1ª Semana do Advento': 100, 'Sexta-feira da 1ª Semana do Advento': 101, 'Sábado da 1ª Semana do Advento': 102,
  '2º Domingo do Advento': 103,
  'Segunda-feira da 2ª Semana do Advento': 104, 'Terça-feira da 2ª Semana do Advento': 105, 'Quarta-feira da 2ª Semana do Advento': 106,
  'Quinta-feira da 2ª Semana do Advento': 107, 'Sexta-feira da 2ª Semana do Advento': 108, 'Sábado da 2ª Semana do Advento': 109,
  '3º Domingo do Advento': 110,
  'Segunda-feira da 3ª Semana do Advento': 111, 'Terça-feira da 3ª Semana do Advento': 112, 'Quarta-feira da 3ª Semana do Advento': 113,
  'Quinta-feira da 3ª Semana do Advento': 114, 'Sexta-feira da 3ª Semana do Advento': 115,
  '4º Domingo do Advento': 116,
};

// Página do formulário do Próprio do Tempo para o dia, quando conhecida
export function tempoPage(t, date) {
  const m = date.getMonth(), d = date.getDate();
  if (t.season === 'Advento') {
    if (m === 11 && d >= 17 && d <= 24 && !t.isSunday) return { p: 117 + (d - 17), note: d === 24 ? 'Missa da manhã. À tarde, Missa da Vigília do Natal, p. 126.' : `Formulário de ${d} de dezembro (dias 17 a 24 têm textos próprios).` };
    if (ADVENTO[t.title]) return { p: ADVENTO[t.title] };
  }
  if (m === 11 && d === 25) return { p: 132, note: 'Missa do Dia. Vigília, p. 126; Missa da Noite, p. 128; Missa da Aurora, p. 130.' };
  if (m === 11 && d >= 29 && d <= 31) return { p: 135 + (d - 29) };
  if (m === 0 && d === 1) return { p: 138 };
  if (t.season === 'Natal' && m === 0 && !t.isSunday && !/Epifania|Batismo/.test(t.title)) return { p: 146, approx: true, note: 'Dias de semana do Tempo do Natal: pp. 146–157, procure pelo dia.' };
  if (TEMPO[t.title]) return { p: TEMPO[t.title] };
  return null;
}
