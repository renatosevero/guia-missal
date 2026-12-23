// Orações tradicionais (textos de uso comum no Brasil), terços e Liturgia das Horas.

export const PRAYERS = {
  sinal: { name: 'Sinal da Cruz', text: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
  painosso: { name: 'Pai-Nosso', text: 'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.' },
  avemaria: { name: 'Ave-Maria', text: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.' },
  gloria: { name: 'Glória', text: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' },
  fatima: { name: 'Ó meu Jesus', text: 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.' },
  creio: { name: 'Creio (Símbolo dos Apóstolos)', text: 'Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.' },
  salverainha: { name: 'Salve-Rainha', text: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n— Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo. Amém.' },
  oferecimento: { name: 'Oferecimento do terço', text: 'Divino Jesus, nós vos oferecemos este terço que vamos rezar, meditando nos mistérios da nossa redenção. Concedei-nos, por intercessão da Virgem Maria, Mãe de Deus e nossa Mãe, as virtudes que nos são necessárias para bem rezá-lo e a graça de ganharmos as indulgências desta santa devoção.' },
  agradecimento: { name: 'Agradecimento', text: 'Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo do vosso poderoso amparo e, para mais vos obrigar, vos saudamos com uma Salve-Rainha.' },
  angelus: { name: 'Angelus (O Anjo do Senhor)', text: '— O Anjo do Senhor anunciou a Maria.\n— E ela concebeu do Espírito Santo.\nAve Maria…\n— Eis aqui a serva do Senhor.\n— Faça-se em mim segundo a vossa palavra.\nAve Maria…\n— E o Verbo se fez carne.\n— E habitou entre nós.\nAve Maria…\n— Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo.\nOremos: Infundi, Senhor, vos pedimos, a vossa graça em nossas almas, para que nós, que pela anunciação do Anjo viemos ao conhecimento da encarnação de Cristo, vosso Filho, por sua paixão e morte na cruz sejamos conduzidos à glória da ressurreição. Pelo mesmo Cristo, Senhor nosso. Amém.', note: 'Tradicionalmente às 6h, ao meio-dia e às 18h. No Tempo Pascal reza-se a Rainha do Céu.' },
  reginacaeli: { name: 'Rainha do Céu (Regina Caeli)', text: 'Rainha do céu, alegrai-vos, aleluia!\nPorque aquele que merecestes trazer em vosso seio, aleluia!\nRessuscitou como disse, aleluia!\nRogai a Deus por nós, aleluia!\n— Exultai e alegrai-vos, ó Virgem Maria, aleluia!\n— Porque o Senhor ressuscitou verdadeiramente, aleluia!\nOremos: Ó Deus, que vos dignastes alegrar o mundo com a ressurreição do vosso Filho, nosso Senhor Jesus Cristo, concedei-nos, vos suplicamos, que, por sua Mãe, a Virgem Maria, alcancemos as alegrias da vida eterna. Por Cristo, nosso Senhor. Amém.', note: 'Substitui o Angelus da Páscoa até Pentecostes.' },
  espirito: { name: 'Vinde, Espírito Santo', text: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.\n— Enviai o vosso Espírito e tudo será criado.\n— E renovareis a face da terra.\nOremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos que no mesmo Espírito saibamos o que é reto e gozemos sempre da sua consolação. Por Cristo, nosso Senhor. Amém.' },
  anjo: { name: 'Santo Anjo', text: 'Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém.' },
  contricao: { name: 'Ato de contrição', text: 'Meu Deus, eu me arrependo de todo o coração de vos ter ofendido, porque sois tão bom e amável. Prometo, com a vossa graça, esforçar-me para ser bom. Meu Jesus, misericórdia!' },
  lembraivos: { name: 'Lembrai-vos', text: 'Lembrai-vos, ó piíssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção, implorado a vossa assistência e reclamado o vosso socorro, fosse por vós desamparado. Animado eu, pois, com igual confiança, a vós, ó Virgem entre todas singular, como a Mãe recorro, de vós me valho e, gemendo sob o peso dos meus pecados, me prostro aos vossos pés. Não desprezeis as minhas súplicas, ó Mãe do Verbo de Deus humanado, mas dignai-vos de as ouvir propícia e de me alcançar o que vos rogo. Amém.' },
  saomiguel: { name: 'São Miguel Arcanjo', text: 'São Miguel Arcanjo, defendei-nos no combate; sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos; e vós, príncipe da milícia celeste, pela virtude divina, precipitai no inferno a Satanás e aos outros espíritos malignos, que andam pelo mundo para perder as almas. Amém.' },
  defuntos: { name: 'Pelos falecidos', text: 'Dai-lhes, Senhor, o eterno descanso, entre os esplendores da luz perpétua. Descansem em paz. Amém.' },
  refeicao: { name: 'Antes das refeições', text: 'Abençoai, Senhor, a nós e a estes alimentos que vamos tomar, e dai pão a quem tem fome. Por Cristo, nosso Senhor. Amém.' },
  // Terço da Misericórdia
  eternopai: { name: 'Eterno Pai', text: 'Eterno Pai, eu vos ofereço o Corpo e Sangue, Alma e Divindade de vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.' },
  dolorosa: { name: 'Pela sua dolorosa Paixão', text: 'Pela sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.' },
  deussanto: { name: 'Deus Santo', text: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.' },
};

export const PRAYER_GROUPS = [
  { name: 'Orações do cristão', ids: ['sinal', 'painosso', 'avemaria', 'gloria', 'creio', 'contricao', 'anjo', 'refeicao'] },
  { name: 'Marianas', ids: ['salverainha', 'angelus', 'reginacaeli', 'lembraivos'] },
  { name: 'Outras', ids: ['espirito', 'saomiguel', 'defuntos'] },
];

// Mistérios do Rosário (São João Paulo II, Rosarium Virginis Mariae, 2002)
export const MYSTERIES = {
  gozosos: { name: 'Mistérios Gozosos', days: 'segunda-feira e sábado', items: [
    ['A Anunciação do Anjo a Maria', 'Lc 1,26-38', 'Maria acolhe a palavra de Deus e diz: “Faça-se em mim”.'],
    ['A Visitação de Maria a Isabel', 'Lc 1,39-56', 'Maria leva Jesus à casa de Isabel e canta o Magnificat.'],
    ['O Nascimento de Jesus em Belém', 'Lc 2,1-20', 'O Filho de Deus nasce pobre e é adorado pelos pastores.'],
    ['A Apresentação do Menino Jesus no Templo', 'Lc 2,22-38', 'Simeão e Ana reconhecem no Menino a luz das nações.'],
    ['A Perda e o Encontro de Jesus no Templo', 'Lc 2,41-52', 'Jesus fica na casa do Pai; Maria guarda tudo no coração.'],
  ] },
  luminosos: { name: 'Mistérios Luminosos', days: 'quinta-feira', items: [
    ['O Batismo de Jesus no Jordão', 'Mt 3,13-17', 'O Pai proclama: “Este é o meu Filho amado”.'],
    ['A Autorrevelação de Jesus nas Bodas de Caná', 'Jo 2,1-12', '“Fazei tudo o que ele vos disser”: o primeiro sinal de Jesus.'],
    ['O Anúncio do Reino de Deus e o convite à conversão', 'Mc 1,14-15', '“Convertei-vos e crede no Evangelho.”'],
    ['A Transfiguração de Jesus', 'Lc 9,28-36', 'No monte, a glória de Deus brilha no rosto de Cristo.'],
    ['A Instituição da Eucaristia', 'Lc 22,14-20', '“Isto é o meu corpo, entregue por vós.”'],
  ] },
  dolorosos: { name: 'Mistérios Dolorosos', days: 'terça-feira e sexta-feira', items: [
    ['A Agonia de Jesus no Horto', 'Lc 22,39-46', '“Pai, não se faça a minha vontade, mas a tua.”'],
    ['A Flagelação de Jesus', 'Mc 15,15', 'Jesus é açoitado e carrega em si as nossas dores.'],
    ['A Coroação de espinhos', 'Mt 27,27-31', 'O Rei do universo é escarnecido com um manto e uma coroa de espinhos.'],
    ['Jesus carrega a cruz para o Calvário', 'Jo 19,17', 'Jesus abraça a cruz e caminha por nós.'],
    ['A Crucifixão e morte de Jesus', 'Lc 23,33-46', '“Pai, em tuas mãos entrego o meu espírito.”'],
  ] },
  gloriosos: { name: 'Mistérios Gloriosos', days: 'quarta-feira e domingo', items: [
    ['A Ressurreição de Jesus', 'Mc 16,1-7', 'O sepulcro está vazio: Cristo venceu a morte.'],
    ['A Ascensão de Jesus ao Céu', 'At 1,6-11', 'Jesus sobe ao Pai e envia os discípulos a todo o mundo.'],
    ['A Vinda do Espírito Santo', 'At 2,1-4', 'O Espírito desce sobre Maria e os Apóstolos reunidos.'],
    ['A Assunção de Maria ao Céu', 'Ap 12,1', 'Maria é elevada em corpo e alma à glória.'],
    ['A Coroação de Maria, Rainha do céu e da terra', 'Ap 12,1', 'Maria participa da realeza de seu Filho.'],
  ] },
};
const BY_WEEKDAY = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'];
export const mysteryOfDay = (date = new Date()) => BY_WEEKDAY[date.getDay()];

// Cada passo: { p: id da oração, title, sub, bead: {kind, set, idx} }
function intro(withOffer) {
  const s = [{ p: 'sinal', title: 'Sinal da Cruz', bead: { kind: 'cross' } }];
  if (withOffer) s.push({ p: 'oferecimento', title: 'Oferecimento', bead: { kind: 'cross' } });
  s.push({ p: 'creio', title: 'Creio', sub: 'No crucifixo', bead: { kind: 'cross' } });
  s.push({ p: 'painosso', title: 'Pai-Nosso', sub: 'Primeira conta grande', bead: { kind: 'pend', idx: 0 } });
  ['pela fé', 'pela esperança', 'pela caridade'].forEach((v, i) => s.push({ p: 'avemaria', title: 'Ave-Maria', sub: `${i + 1} de 3, ${v}`, bead: { kind: 'pend', idx: i + 1 } }));
  s.push({ p: 'gloria', title: 'Glória', bead: { kind: 'pend', idx: 4 } });
  return s;
}
function decade(set, d, myst) {
  const [name, ref, med] = myst;
  const s = [{ p: null, title: `${d + 1}º mistério`, sub: name, mystery: { name, ref, med }, bead: { kind: 'loop', set, idx: d * 11 } }];
  s.push({ p: 'painosso', title: 'Pai-Nosso', sub: name, bead: { kind: 'loop', set, idx: d * 11 } });
  for (let i = 0; i < 10; i++) s.push({ p: 'avemaria', title: 'Ave-Maria', sub: `${d + 1}º mistério: ${name}`, count: i + 1, bead: { kind: 'loop', set, idx: d * 11 + 1 + i } });
  s.push({ p: 'gloria', title: 'Glória', sub: name, bead: { kind: 'loop', set, idx: d * 11 + 10 } });
  s.push({ p: 'fatima', title: 'Ó meu Jesus', sub: name, bead: { kind: 'loop', set, idx: d * 11 + 10 } });
  return s;
}
function ending() {
  return [
    { p: 'agradecimento', title: 'Agradecimento', bead: { kind: 'end' } },
    { p: 'salverainha', title: 'Salve-Rainha', bead: { kind: 'end' } },
    { p: 'sinal', title: 'Sinal da Cruz', bead: { kind: 'end' } },
  ];
}

export function buildChaplet(type, date = new Date()) {
  if (type === 'misericordia') {
    const s = [{ p: 'sinal', title: 'Sinal da Cruz', bead: { kind: 'cross' } },
      { p: 'painosso', title: 'Pai-Nosso', bead: { kind: 'pend', idx: 0 } },
      { p: 'avemaria', title: 'Ave-Maria', bead: { kind: 'pend', idx: 1 } },
      { p: 'creio', title: 'Creio', bead: { kind: 'pend', idx: 2 } }];
    for (let d = 0; d < 5; d++) {
      s.push({ p: 'eternopai', title: 'Eterno Pai', sub: `${d + 1}ª dezena, conta grande`, bead: { kind: 'loop', set: 0, idx: d * 11 } });
      for (let i = 0; i < 10; i++) s.push({ p: 'dolorosa', title: 'Pela sua dolorosa Paixão', sub: `${d + 1}ª dezena, ${i + 1} de 10`, count: i + 1, bead: { kind: 'loop', set: 0, idx: d * 11 + 1 + i } });
    }
    for (let i = 0; i < 3; i++) s.push({ p: 'deussanto', title: 'Deus Santo', sub: `${i + 1} de 3`, bead: { kind: 'end' } });
    s.push({ p: 'sinal', title: 'Sinal da Cruz', bead: { kind: 'end' } });
    return { name: 'Terço da Misericórdia', sets: 1, steps: s, note: 'Devoção ensinada por Santa Faustina Kowalska. Tradicionalmente rezado às 15h, a hora da misericórdia.' };
  }
  if (type === 'rosario') {
    const order = ['gozosos', 'luminosos', 'dolorosos', 'gloriosos'];
    let s = intro(true);
    order.forEach((m, set) => {
      s.push({ p: null, title: MYSTERIES[m].name, sub: `Parte ${set + 1} de 4 do Rosário`, part: true, bead: { kind: 'loop', set, idx: 0 } });
      MYSTERIES[m].items.forEach((it, d) => { s = s.concat(decade(set, d, it)); });
    });
    return { name: 'Rosário completo', sets: 4, steps: s.concat(ending()), note: 'Os 20 mistérios: Gozosos, Luminosos, Dolorosos e Gloriosos.' };
  }
  const key = MYSTERIES[type] ? type : mysteryOfDay(date);
  let s = intro(true);
  MYSTERIES[key].items.forEach((it, d) => { s = s.concat(decade(0, d, it)); });
  return { name: `Terço: ${MYSTERIES[key].name}`, sets: 1, steps: s.concat(ending()), mysteries: key, note: `Os ${MYSTERIES[key].name.toLowerCase()} são rezados na ${MYSTERIES[key].days}.` };
}

// ---------- Liturgia das Horas ----------
export const HOURS = [
  { id: 'leituras', name: 'Ofício das Leituras', when: 'Em qualquer hora do dia', what: 'Oração de meditação da Palavra: três salmos, uma longa leitura bíblica e uma leitura dos Padres ou de um santo.',
    parts: ['Abertura (ou Invitatório, se for a primeira oração do dia)', 'Hino', 'Salmodia: três salmos ou partes de salmo, com antífonas', 'Versículo', 'Primeira leitura (bíblica) e responsório', 'Segunda leitura (Padres da Igreja, santos, documentos) e responsório', 'Te Deum (domingos, solenidades e festas)', 'Oração conclusiva'] },
  { id: 'laudes', name: 'Laudes (Oração da manhã)', when: 'Ao amanhecer', what: 'Uma das duas horas principais. Consagra a manhã e lembra a Ressurreição de Cristo.',
    parts: ['Invitatório (se for a primeira oração do dia) ou abertura', 'Hino', 'Salmodia: salmo da manhã, cântico do Antigo Testamento e salmo de louvor', 'Leitura breve e responsório breve', 'Cântico de Zacarias (Benedictus, Lc 1,68-79), com antífona', 'Preces', 'Pai-Nosso', 'Oração conclusiva', 'Bênção ou despedida'] },
  { id: 'media', name: 'Hora Média (Terça, Sexta ou Noa)', when: 'Meio da manhã (9h), meio-dia (12h) ou meio da tarde (15h)', what: 'Breve pausa no trabalho. Quem reza só uma delas escolhe a mais próxima do horário.',
    parts: ['Abertura', 'Hino', 'Salmodia: três salmos ou partes de salmo', 'Leitura breve e versículo', 'Oração conclusiva', '“Bendigamos ao Senhor. — Graças a Deus.”'] },
  { id: 'vesperas', name: 'Vésperas (Oração da tarde)', when: 'Ao entardecer', what: 'A outra hora principal. Agradece o dia e lembra a oferta de Cristo na cruz.',
    parts: ['Abertura', 'Hino', 'Salmodia: dois salmos e um cântico do Novo Testamento', 'Leitura breve e responsório breve', 'Cântico de Maria (Magnificat, Lc 1,46-55), com antífona', 'Preces (intercessões)', 'Pai-Nosso', 'Oração conclusiva', 'Bênção ou despedida'] },
  { id: 'completas', name: 'Completas (Oração da noite)', when: 'Antes de dormir', what: 'Última oração do dia. Começa com o exame de consciência e termina com uma antífona a Nossa Senhora.',
    parts: ['Abertura', 'Exame de consciência e ato penitencial', 'Hino', 'Salmodia (um ou dois salmos, fixos para cada dia da semana)', 'Leitura breve e responsório “Em vossas mãos, Senhor”', 'Cântico de Simeão (Nunc dimittis, Lc 2,29-32), com antífona', 'Oração conclusiva', '“O Senhor todo-poderoso nos conceda uma noite tranquila e, no fim da vida, uma morte santa. Amém.”', 'Antífona final a Nossa Senhora (ex.: Salve-Rainha)'] },
];

export const HOURS_FIXED = [
  { name: 'Abertura de cada hora', text: '— Vinde, ó Deus, em meu auxílio.\n— Socorrei-me sem demora.\nGlória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém. Aleluia.', note: 'Na Quaresma omite-se o Aleluia. No Invitatório, a abertura é: “Abri os meus lábios, ó Senhor. — E minha boca anunciará vosso louvor.”' },
];

// Semana do Saltério (ciclo de 4 semanas) e volume da edição brasileira
export function hoursInfo(t, date) {
  const w = Number((t.title.match(/(\d+)[ºª]/) || [])[1]) || 0;
  let week = null, note = '';
  switch (t.season) {
    case 'Advento': week = ((w - 1) % 4) + 1; break;
    case 'Quaresma': week = /Cinzas/.test(t.title) ? 4 : (w ? ((w - 1) % 4) + 1 : 4); if (/Semana Santa|Ramos/.test(t.title)) week = 2; break;
    case 'Tempo Pascal': week = w ? ((w - 1) % 4) + 1 : 1; if (/Oitava|Ressurreição/.test(t.title)) note = 'Na oitava da Páscoa, os salmos são os do domingo da semana I, com textos próprios.'; break;
    case 'Tempo Comum': week = w ? ((w - 1) % 4) + 1 : null; break;
    case 'Natal': note = 'No Tempo do Natal, siga as indicações do volume I para cada dia.'; break;
    case 'Tríduo Pascal': note = 'O Tríduo tem ofício próprio no volume II.'; break;
  }
  let volume;
  if (t.season === 'Advento' || t.season === 'Natal') volume = 'Volume I (Advento e Natal)';
  else if (['Quaresma', 'Tríduo Pascal', 'Tempo Pascal'].includes(t.season)) volume = 'Volume II (Quaresma e Páscoa)';
  else volume = w && w <= 17 ? 'Volume III (Tempo Comum, semanas 1 a 17)' : 'Volume IV (Tempo Comum, semanas 18 a 34)';
  return { week, roman: week ? ['I', 'II', 'III', 'IV'][week - 1] : null, volume, note };
}

// ---------- Ofício da Imaculada Conceição (Ofício de Nossa Senhora) ----------
// Texto tradicional (origem medieval, versão portuguesa popular no Brasil), conforme publicado pela Canção Nova.
const OF_GLORIA = 'Glória seja ao Pai, ao Filho e ao Amor também, que é um só Deus em três Pessoas, agora e para sempre, e sem fim. Amém.';
const OF_SEDE = 'Sede em meu favor, Virgem soberana, livrai-me do inimigo com o vosso valor.';
const OF_ORACAO = 'Santa Maria, Rainha dos céus, Mãe de Nosso Senhor Jesus Cristo, Senhora do mundo, que a nenhum pecador desamparais nem desprezais; ponde, Senhora, em mim os olhos de vossa piedade e alcançai-me de vosso amado Filho o perdão de todos os meus pecados, para que eu, que agora venero com devoção a vossa santa e Imaculada Conceição, mereça na outra vida alcançar o prêmio da bem-aventurança, por mercê do vosso benditíssimo Filho, Jesus Cristo, Nosso Senhor, que, com o Pai e o Espírito Santo, vive e reina para sempre. Amém.';
export const OFICIO = {
  name: 'Ofício da Imaculada Conceição',
  about: 'Também chamado Ofício de Nossa Senhora. De origem medieval, é uma das devoções marianas mais rezadas e cantadas no Brasil. Segue as horas do dia, como a Liturgia das Horas: cada hora tem a abertura, um hino próprio e a mesma oração final.',
  source: 'Texto tradicional, conforme publicado pela Canção Nova (formacao.cancaonova.com).',
  hours: [
    { id: 'matinas', name: 'Matinas e Laudes', time: 'Madrugada e manhã', from: 0, opening: 'Deus vos salve, Virgem, Filha de Deus Pai!\nDeus vos salve, Virgem, Mãe de Deus Filho!\nDeus vos salve, Virgem, Esposa do Divino Espírito Santo!\nDeus vos salve, Virgem, Templo e Sacrário da Santíssima Trindade!\n\nAgora, lábios meus, dizei e anunciai os grandes louvores da Virgem Mãe de Deus.\n' + OF_SEDE,
      hymn: 'Deus vos salve, Virgem, Senhora do mundo, Rainha dos céus e das virgens Virgem.\nEstrela da manhã, Deus vos salve, cheia de graça divina, formosa e louçã.\nDai pressa, Senhora, em favor do mundo, pois vos reconhece como defensora.\nDeus vos nomeou já desde toda a eternidade, para a Mãe do Verbo, com o qual criou terra, mar e céus.\nE vos escolheu, quando Adão pecou, por esposa de Deus.\nDeus vos escolheu, e já muito dantes em seu tabernáculo morada lhe deu.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'prima', name: 'Prima', time: '6h', from: 6, opening: OF_SEDE,
      hymn: 'Deus vos salve, mesa para Deus ornada, coluna sagrada de grande firmeza; casa dedicada a Deus sempiterno, sempre preservada, Virgem, do pecado.\nAntes que nascida, fostes, Virgem santa, no ventre ditoso de Ana concebida.\nSois Mãe criadora dos mortais viventes. Sois dos santos porta; dos anjos, Senhora.\nSois forte esquadrão contra o inimigo, estrela de Jacó, refúgio do cristão.\nA Virgem, a criou Deus no Espírito Santo, e todas as suas obras com ela as ornou.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'terca', name: 'Terça', time: '9h', from: 9, opening: OF_SEDE,
      hymn: 'Deus vos salve, trono do grão Salomão, arca do concerto, velo de Gedeão;\níris do céu clara, sarça de visão, favo de Sansão, florescente vara;\na qual escolheu para ser Mãe sua, e de vós nasceu o Filho de Deus.\nAssim vos livrou da culpa original; nenhum pecado há em vós sinal.\nVós, que habitais lá nessas alturas, e tendes vosso trono sobre as nuvens puras,\nouvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'sexta', name: 'Sexta', time: '12h', from: 12, opening: OF_SEDE,
      hymn: 'Deus vos salve, Virgem, da Trindade templo, alegria dos anjos, da pureza exemplo;\nque alegrais os tristes com vossa clemência, horto de deleite, palma da paciência.\nSois terra bendita e sacerdotal. Sois de castidade símbolo real.\nCidade do Altíssimo, porta oriental; sois a mesma graça, Virgem singular.\nQual lírio cheiroso entre espinhas duras, tal sois vós, Senhora, entre as criaturas.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'nona', name: 'Nona', time: '15h', from: 15, opening: OF_SEDE,
      hymn: 'Deus vos salve, cidade de torres guarnecida, de Davi, com armas bem fortalecida.\nDe suma caridade sempre abrasada, do dragão a força foi por vós prostrada.\nÓ mulher tão forte! Ó invicta Judite! Que vós alentastes o sumo Davi.\nDo Egito o curador de Raquel nasceu; do mundo o Salvador Maria no-lo deu.\nToda é formosa minha companheira; nela não há mácula da culpa primeira.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'vesperas', name: 'Vésperas', time: '18h', from: 18, opening: OF_SEDE,
      hymn: 'Deus vos salve, relógio, que, andando atrasado, serviu de sinal ao Verbo Encarnado.\nPara que o homem suba às sumas alturas, desce Deus dos céus para as criaturas.\nCom os raios claros do Sol da Justiça, resplandece a Virgem, dando ao sol cobiça.\nSois lírio formoso que cheiro respira entre os espinhos. Da serpente a ira vós a quebrantais com o vosso poder.\nOs cegos errados vós alumiais. Fizestes nascer Sol tão fecundo, e como com nuvens cobristes o mundo.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.' },
    { id: 'completas', name: 'Completas', time: '21h', from: 21, opening: 'Rogai a Deus, vós, Virgem, nos converta, que a sua ira aparte de nós.\n' + OF_SEDE,
      hymn: 'Deus vos salve, Virgem Imaculada, Rainha de clemência, de estrelas coroada.\nVós sobre os anjos sois purificada; de Deus à mão direita estais de ouro ornada.\nPor vós, Mãe de graça, mereçamos ver a Deus nas alturas, com todo prazer.\nPois sois esperança dos pobres errantes, e seguro porto dos navegantes.\nEstrela do mar e saúde certa, e porta que estais para o céu aberta.\nÉ óleo derramado, Virgem, vosso nome, e os vossos servos vos hão sempre amado.\nOuvi, Mãe de Deus, minha oração. Toquem vosso peito os clamores meus.',
      closing: { name: 'Oferecimento', text: 'Humildes, oferecemos a vós, Virgem pia, estas orações, porque, em nossa guia, vades vós adiante. E na agonia vós nos animeis, ó doce Virgem Maria. Amém.' } },
  ],
  gloria: OF_GLORIA,
  oracao: OF_ORACAO,
};
export function oficioHourNow(date = new Date()) {
  const h = date.getHours();
  let cur = OFICIO.hours[0];
  for (const x of OFICIO.hours) if (h >= x.from) cur = x;
  return cur.id;
}

// ---------- Lembretes das horas ----------
export const REMINDER_HOURS = [
  { id: 'laudes', name: 'Laudes', label: 'Oração da manhã', time: '06:00', on: true, guide: 'laudes' },
  { id: 'terca', name: 'Terça', label: 'Hora Média, meio da manhã', time: '09:00', on: false, guide: 'media' },
  { id: 'sexta', name: 'Sexta', label: 'Hora Média, meio-dia', time: '12:00', on: false, guide: 'media' },
  { id: 'noa', name: 'Noa', label: 'Hora Média, meio da tarde', time: '15:00', on: false, guide: 'media' },
  { id: 'vesperas', name: 'Vésperas', label: 'Oração da tarde', time: '18:00', on: true, guide: 'vesperas' },
  { id: 'completas', name: 'Completas', label: 'Oração da noite', time: '21:00', on: true, guide: 'completas' },
];

// Arquivo de calendário (.ics) com um alarme diário para cada hora escolhida
export function remindersICS(hours, today = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const ic = (t) => String(t).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1');
  const d = `${today.getFullYear()}${pad(today.getMonth() + 1)}${pad(today.getDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = hours.map((h) => {
    const [hh, mm] = h.time.split(':');
    const endM = (+hh * 60 + +mm + 15);
    const end = `${pad(Math.floor(endM / 60) % 24)}${pad(endM % 60)}00`;
    return ['BEGIN:VEVENT', `UID:guia-missal-${h.id}@renatosevero.github.io`, `DTSTAMP:${stamp}`,
      `DTSTART:${d}T${hh}${mm}00`, `DTEND:${d}T${end}`, 'RRULE:FREQ=DAILY',
      `SUMMARY:${ic(h.name)} — Liturgia das Horas`, `DESCRIPTION:${ic(h.label)}. Abra o Guia do Missal: https://renatosevero.github.io/guia-missal/#/oracoes/horas`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:Hora de rezar ${h.name}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n');
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Guia do Missal//Lembretes//PT', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Liturgia das Horas', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n';
}

// ---------- Devocionário ampliado ----------
Object.assign(PRAYERS, {
  ladainha: { name: 'Ladainha de Nossa Senhora', text: 'Senhor, tende piedade de nós.\nCristo, tende piedade de nós.\nSenhor, tende piedade de nós.\nCristo, ouvi-nos.\nCristo, atendei-nos.\nDeus Pai do céu, tende piedade de nós.\nDeus Filho, Redentor do mundo, tende piedade de nós.\nDeus Espírito Santo, tende piedade de nós.\nSantíssima Trindade, que sois um só Deus, tende piedade de nós.\n\nA cada invocação: rogai por nós.\nSanta Maria,\nSanta Mãe de Deus,\nSanta Virgem das virgens,\nMãe de Cristo,\nMãe da Igreja,\nMãe da misericórdia,\nMãe da divina graça,\nMãe da esperança,\nMãe puríssima,\nMãe castíssima,\nMãe imaculada,\nMãe intacta,\nMãe amável,\nMãe admirável,\nMãe do bom conselho,\nMãe do Criador,\nMãe do Salvador,\nVirgem prudentíssima,\nVirgem venerável,\nVirgem louvável,\nVirgem poderosa,\nVirgem clemente,\nVirgem fiel,\nEspelho de justiça,\nSede da sabedoria,\nCausa da nossa alegria,\nVaso espiritual,\nVaso honorífico,\nVaso insigne de devoção,\nRosa mística,\nTorre de Davi,\nTorre de marfim,\nCasa de ouro,\nArca da aliança,\nPorta do céu,\nEstrela da manhã,\nSaúde dos enfermos,\nRefúgio dos pecadores,\nConforto dos migrantes,\nConsoladora dos aflitos,\nAuxílio dos cristãos,\nRainha dos anjos,\nRainha dos patriarcas,\nRainha dos profetas,\nRainha dos apóstolos,\nRainha dos mártires,\nRainha dos confessores,\nRainha das virgens,\nRainha de todos os santos,\nRainha concebida sem pecado original,\nRainha assunta ao céu,\nRainha do santo Rosário,\nRainha da família,\nRainha da paz.\n\nCordeiro de Deus, que tirais o pecado do mundo, perdoai-nos, Senhor.\nCordeiro de Deus, que tirais o pecado do mundo, ouvi-nos, Senhor.\nCordeiro de Deus, que tirais o pecado do mundo, tende piedade de nós.\n— Rogai por nós, santa Mãe de Deus.\n— Para que sejamos dignos das promessas de Cristo.\nOremos: Senhor Deus, nós vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo, nosso Senhor. Amém.', note: 'Ladainha Lauretana, com as invocações acrescentadas pelos papas, até “Conforto dos migrantes” (2020).' },
  abandono: { name: 'Oração do Abandono', text: 'Meu Pai, a vós me abandono: fazei de mim o que quiserdes. O que de mim fizerdes, eu vos agradeço. Estou pronto para tudo, aceito tudo, contanto que a vossa vontade se faça em mim e em todas as vossas criaturas. Não desejo outra coisa, meu Deus. Entrego a minha alma em vossas mãos; eu vo-la dou, meu Deus, com todo o amor do meu coração, porque vos amo, e é para mim uma necessidade de amor dar-me, entregar-me em vossas mãos sem medida, com infinita confiança, porque sois meu Pai.', note: 'São Charles de Foucauld (1858-1916).' },
  saojose: { name: 'Oração a São José', text: 'A vós, São José, recorremos em nossa tribulação e, depois de ter implorado o auxílio de vossa santíssima esposa, cheios de confiança solicitamos também o vosso patrocínio. Por esse laço sagrado de caridade que vos uniu à Virgem Imaculada, Mãe de Deus, e pelo amor paternal que tivestes ao Menino Jesus, ardentemente vos suplicamos que lanceis um olhar benigno sobre a herança que Jesus Cristo conquistou com o seu sangue, e nos socorrais em nossas necessidades com o vosso auxílio e poder. Protegei, ó guarda providente da divina Família, a raça eleita de Jesus Cristo. Afastai para longe de nós, ó pai amantíssimo, a peste do erro e do vício. Assisti-nos do alto do céu, ó nosso fortíssimo sustentáculo, na luta contra o poder das trevas; e assim como outrora salvastes da morte a vida ameaçada do Menino Jesus, assim também defendei agora a santa Igreja de Deus das ciladas de seus inimigos e de toda a adversidade. Amparai a cada um de nós com o vosso constante patrocínio, a fim de que, a vosso exemplo e sustentados com o vosso auxílio, possamos viver virtuosamente, piedosamente morrer e obter no céu a eterna bem-aventurança. Amém.', note: 'Papa Leão XIII, encíclica Quamquam pluries (1889).' },
  almacristo: { name: 'Alma de Cristo', text: 'Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro de vossas chagas, escondei-me.\nNão permitais que me separe de vós.\nDo espírito maligno, defendei-me.\nNa hora da morte, chamai-me\ne mandai-me ir para vós,\npara que com os vossos santos vos louve\npor todos os séculos dos séculos. Amém.', note: 'Oração tradicional, muito rezada depois da Comunhão.' },
  atofe: { name: 'Ato de fé', text: 'Meu Deus, creio firmemente em tudo o que a santa Igreja Católica crê e ensina, porque fostes vós, verdade infalível, que o revelastes. Nesta fé quero viver e morrer. Amém.' },
  atoesperanca: { name: 'Ato de esperança', text: 'Meu Deus, espero, com firme confiança, que pelos merecimentos de Jesus Cristo me dareis a graça neste mundo e a glória eterna no outro, porque assim o prometestes, vós que sois fiel às vossas promessas. Amém.' },
  atocaridade: { name: 'Ato de caridade', text: 'Meu Deus, amo-vos de todo o meu coração e sobre todas as coisas, porque sois infinitamente bom e digno de ser amado; e por amor de vós amo o meu próximo como a mim mesmo. Amém.' },
  magnificat: { name: 'Magnificat (Cântico de Maria)', text: 'A minha alma glorifica o Senhor.\nE o meu espírito se alegrou por extremo em Deus, meu Salvador.\nPor ele ter posto os olhos na baixeza da sua escrava:\nporque eis aí de hoje em diante me chamarão bem-aventurada todas as gerações.\nPorque me fez grandes coisas o que é Poderoso:\ne Santo o seu nome.\nE a sua misericórdia se estende de geração a geração sobre os que o temem.\nEle manifestou o poder do seu braço:\ndissipou os que no fundo do seu coração formavam altivos pensamentos.\nDepôs do trono os poderosos, e elevou os humildes.\nEncheu de bens os que tinham fome:\ne despediu vazios os que eram ricos.\nTomou debaixo da sua proteção a Israel, seu servo, lembrado da sua misericórdia.\nAssim como o tinha prometido a nossos pais, a Abraão, e à sua posteridade para sempre.', note: 'Lc 1,46-55, Bíblia Figueiredo (edição Toma e Lê, CC BY 4.0). Cântico das Vésperas.' },
  benedictus: { name: 'Benedictus (Cântico de Zacarias)', text: 'Bendito seja o Senhor Deus de Israel, porque visitou e fez a redenção do seu povo:\ne porque nos suscitou um salvador poderoso na casa de seu servo Davi,\nsegundo o que ele tinha prometido por boca dos seus santos profetas, que viveram nos séculos passados:\nque nos havia de livrar de nossos inimigos, e das mãos de todos os que nos tivessem ódio:\npara exercitar a sua misericórdia a favor de nossos pais, e lembrar-se do seu santo pacto,\nsegundo o juramento que ele fez a nosso pai Abraão, de que ele nos faria esta graça:\npara que, livres das mãos de nossos inimigos, o sirvamos sem temor,\nem santidade e justiça diante dele, por todos os dias da nossa vida.\nE tu, ó menino, tu serás chamado o profeta do Altíssimo:\nporque irás ante a face do Senhor a preparar os seus caminhos,\npara se dar ao seu povo o conhecimento da salvação,\na fim de que ele receba o perdão dos seus pecados,\npelas entranhas de misericórdia do nosso Deus, com que lá do alto nos visitou este sol no Oriente,\npara alumiar os que vivem de assento nas trevas e na sombra da morte,\npara dirigir os nossos pés no caminho da paz.', note: 'Lc 1,68-79, Bíblia Figueiredo (edição Toma e Lê, CC BY 4.0). Cântico das Laudes.' },
  nunc: { name: 'Nunc dimittis (Cântico de Simeão)', text: 'Agora é, Senhor, que tu despedes ao teu servo em paz, segundo a tua palavra:\nporque já os meus olhos viram o Salvador que tu nos deste,\no qual aparelhaste ante a face de todos os povos:\ncomo lume para ser revelado aos gentios, e para glória do teu povo de Israel.', note: 'Lc 2,29-32, Bíblia Figueiredo (edição Toma e Lê, CC BY 4.0). Cântico das Completas.' },
});
PRAYER_GROUPS[0].ids.push('atofe', 'atoesperanca', 'atocaridade');
PRAYER_GROUPS[1].ids.push('ladainha');
PRAYER_GROUPS[2].ids.push('saojose', 'abandono', 'almacristo');
PRAYER_GROUPS.push({ name: 'Cânticos do Evangelho', ids: ['benedictus', 'magnificat', 'nunc'] });
