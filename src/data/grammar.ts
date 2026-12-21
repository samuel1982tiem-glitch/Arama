import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'escrita-matres',
    order: 1,
    title: 'Escrita Quadrada e Matres Lectionis',
    summary: 'Como o aramaico do século I era escrito da direita para a esquerda sem sinais vocálicos.',
    dialectScope: 'Judaico Palestinense (séc. I) · Qumran',
    paragraphs: [
      'No tempo de Jesus, o aramaico falado e escrito pelos judeus na Galileia e na Judeia utilizava a chamada escrita quadrada (ou herodiana), o mesmo conjunto de 22 letras consonantais que hoje conhecemos como alfabeto hebraico. A escrita siríaca (Estrangelo) só se desenvolveria mais tarde na região de Edessa.',
      'A leitura e a escrita acontecem sempre da direita para a esquerda (RTL). Não havia pontos vocálicos (niqqud), inventados pelos massoretas de Tiberíades apenas entre os séculos VII e X d.C. Em vez disso, algumas consoantes funcionavam como "mães de leitura" (matres lectionis) para sugerir vogais longas: א (ā), ה (ā / ē), ו (ō / ū) e י (ē / ī).',
      'Cinco letras assumem forma diferente quando aparecem no final de uma palavra: כ → ך (kaf), מ → ם (mem), נ → ן (nun), פ → ף (pe) e צ → ץ (tsade).',
    ],
    table: {
      headers: ['Consoante', 'Uso como mater lectionis', 'Exemplo', 'Leitura'],
      aramaicColIndices: [0, 2],
      rows: [
        ['א', 'Vogal final -ā (estado enfático)', 'מַלְכָּא', 'malkā (o rei)'],
        ['ה', 'Vogal final -āh / -ē', 'אֲנָה', 'ʾănāh (eu)'],
        ['ו', 'Vogais longas ō ou ū', 'יוֹמָא', 'yōmā (o dia)'],
        ['י', 'Vogais longas ī ou ē', 'כֵּיפָא', 'kēpā (rocha)'],
      ],
    },
    examples: [
      {
        aramaicPointed: 'שְׁלָם',
        aramaicUnpointed: 'שלם',
        transliteration: 'šlām',
        translationPt: 'paz',
        note: 'Sem vogais: apenas três consoantes (ש-ל-ם). No modo de estudo você pode alternar os sinais pedagógicos.',
      },
    ],
    caution: 'Os pontos vocálicos exibidos neste aplicativo são um auxílio pedagógico tardio, não faziam parte dos manuscritos do século I.',
  },
  {
    id: 'estados-substantivo',
    order: 2,
    title: 'Os Três Estados do Substantivo',
    summary: 'O traço morfológico mais marcante do aramaico: o sufixo enfático -ā.',
    dialectScope: 'Aramaico Médio e Judaico Palestinense',
    paragraphs: [
      'Enquanto o hebraico bíblico coloca um artigo definido antes do nome (ha-melekh, "o rei"), o aramaico marca a determinação no final da palavra com o chamado estado enfático (terminado em -ā, grafado א-): malkā ("o rei").',
      'No aramaico do século I e no Judaico Palestinense Tardio (JPA), o estado enfático começou gradualmente a perder sua força estritamente definida e passou a ser usado também como forma padrão do substantivo (como ocorre em ʾabbā, "pai", e laḥmā, "pão").',
      'Há três estados: absoluto (forma indefinida básica), construto (usado antes de outro substantivo para posse: "filho de") e enfático (forma determinada ou padrão em -ā).',
    ],
    table: {
      headers: ['Categoria', 'Absoluto', 'Construto', 'Enfático'],
      aramaicColIndices: [1, 2, 3],
      rows: [
        ['Masc. singular (rei)', 'מְלַךְ (məlak)', 'מְלַךְ (məlak)', 'מַלְכָּא (malkā)'],
        ['Masc. plural (reis)', 'מַלְכִין (malkīn)', 'מַלְכֵי (malkē)', 'מַלְכַיָּא (malkayyā)'],
        ['Fem. singular (palavra)', 'מִלָּה (millāh)', 'מִלַּת (millat)', 'מִלְּתָא (millətā)'],
        ['Fem. plural (palavras)', 'מִלִּין (millīn)', 'מִלֵּי (millē)', 'מִלַּיָּא (millayyā)'],
      ],
    },
    examples: [
      {
        aramaicPointed: 'בַּר מַלְכָּא',
        aramaicUnpointed: 'בר מלכא',
        transliteration: 'bar malkā',
        translationPt: 'o filho do rei',
        note: 'בַּר está em estado construto; מַלְכָּא está em estado enfático.',
      },
    ],
  },
  {
    id: 'pronomes-particula-d',
    order: 3,
    title: 'Pronomes Pessoais e a Partícula דִּי / דְּ-',
    summary: 'Como dizer "eu", "tu", "ele" e expressar posse ou orações relativas.',
    dialectScope: 'Qumran · Judaico Palestinense (séc. I–V)',
    paragraphs: [
      'Os pronomes pessoais independentes funcionam como sujeitos em frases nominais (sem verbo "ser/estar" no presente): ʾănāh ṭāb significa literalmente "eu bom", isto é, "eu estou/sou bom".',
      'A partícula דִּי (dī) — que na fala e em textos do séc. I–IV aparece frequentemente abreviada como prefixo דְּ- (də-) — equivale tanto à preposição "de" (posse) quanto ao pronome relativo "que / o qual".',
    ],
    table: {
      headers: ['Pessoa', 'Aramaico', 'Transliteração', 'Tradução'],
      aramaicColIndices: [1],
      rows: [
        ['1ª sing.', 'אֲנָה', 'ʾănāh', 'eu'],
        ['2ª sing. (m./f.)', 'אַנְתְּ (tardio: אַתְּ)', 'ʾant (ʾat)', 'tu / você'],
        ['3ª masc. sing.', 'הוּא', 'hūʾ', 'ele'],
        ['3ª fem. sing.', 'הִיא', 'hīʾ', 'ela'],
        ['1ª plural', 'אֲנַחְנָה', 'ʾănaḥnāh', 'nós'],
        ['2ª masc. plural', 'אַנְתּוּן', 'ʾantūn', 'vós'],
        ['3ª masc. plural', 'אִנּוּן', 'ʾinnūn', 'eles'],
      ],
    },
    examples: [
      {
        aramaicPointed: 'מַלְכוּתָא דִּי שְׁמַיָּא',
        aramaicUnpointed: 'מלכותא די שמיא',
        transliteration: 'malkūtā dī šəmayyā',
        translationPt: 'o reino dos céus',
        note: 'Literalmente: "o reino que [é] dos céus".',
      },
      {
        aramaicPointed: 'סִפְרָא דְּאַבָּא',
        aramaicUnpointed: 'ספרא דאבא',
        transliteration: 'siprā də-ʾabbā',
        translationPt: 'o livro do pai',
      },
    ],
  },
  {
    id: 'verbos-peal',
    order: 4,
    title: 'O Verbo Básico (Conjugação Peal)',
    summary: 'Introdução ao perfeito (passado), particípio (presente) e imperativo.',
    dialectScope: 'Aramaico Médio · JPA',
    paragraphs: [
      'A maioria dos verbos aramaicos baseia-se em uma raiz de três consoantes (ex.: כ-ת-ב, escrever; ש-מ-ע, ouvir; א-מ-ר, dizer). O tronco simples é chamado Peal (equivalente ao Qal hebraico).',
      'No aramaico do século I, o perfeito expressa uma ação concluída (passado: "escreveu, disse, viu"), enquanto o particípio assume o papel principal de presente contínuo ou habitual ("diz, está vindo, vê"), frequentemente acompanhado de pronome pessoal.',
    ],
    table: {
      headers: ['Pessoa (Perfeito)', 'Forma com כְּתַב', 'Transliteração', 'Tradução'],
      aramaicColIndices: [1],
      rows: [
        ['3ª masc. sing.', 'כְּתַב', 'kətab', 'ele escreveu'],
        ['3ª fem. sing.', 'כְּתַבַת', 'kətabat', 'ela escreveu'],
        ['2ª masc. sing.', 'כְּתַבְתְּ', 'kətabt', 'tu escreveste'],
        ['1ª sing.', 'כְּתַבֵית / כְּתַבְתְּ', 'kətābēt / kətabt', 'eu escrevi'],
        ['3ª masc. plural', 'כְּתַבוּ', 'kətabū', 'eles escreveram'],
        ['1ª plural', 'כְּתַבְנָא', 'kətabnā', 'nós escrevemos'],
      ],
    },
    examples: [
      {
        aramaicPointed: 'שְׁבַקְתָּנִי',
        aramaicUnpointed: 'שבקתני',
        transliteration: 'šəbaqtānī',
        translationPt: 'tu me abandonaste',
        note: 'Raiz שבק (deixar/abandonar) + sufixo de 2ª pessoa -ת- (-tā-) + objeto 1ª pessoa -נִי (-nī).',
      },
    ],
  },
  {
    id: 'negacao-existencial',
    order: 5,
    title: 'Negação e Existenciais (אִית / לֵית)',
    summary: 'Como negar verbos e expressar "há / não há" e "ter / não ter".',
    dialectScope: 'Judaico Palestinense (séc. I–V)',
    paragraphs: [
      'A negação geral mais comum em aramaico é לָא (lā), colocada imediatamente antes do verbo ou da palavra negada.',
      'Para expressar existência ("há, existe") usa-se a partícula אִית (ʾīt; em aramaico imperial: אִיתַי, ʾītay). Seu negativo contraído é לֵית (lēt < לָא + אִית, "não há").',
      'O aramaico não possui um verbo "ter" dedicado: usa-se "há para mim" (אִית לִי, ʾīt lī) para posse afirmativa e "não há para mim" (לֵית לִי, lēt lī) para posse negativa.',
    ],
    examples: [
      {
        aramaicPointed: 'אִית לִי לַחְמָא',
        aramaicUnpointed: 'אית לי לחמא',
        transliteration: 'ʾīt lī laḥmā',
        translationPt: 'Eu tenho pão.',
      },
      {
        aramaicPointed: 'לֵית לַן מַיָּא',
        aramaicUnpointed: 'לית לן מיא',
        transliteration: 'lēt lan mayyā',
        translationPt: 'Nós não temos água.',
      },
      {
        aramaicPointed: 'לָא יָדַע אֲנָה',
        aramaicUnpointed: 'לא ידע אנה',
        transliteration: 'lā yādaʿ ʾănāh',
        translationPt: 'Eu não sei.',
      },
    ],
  },
  {
    id: 'peculiaridades-galileu',
    order: 6,
    title: 'Peculiaridades do Aramaico Galileu',
    summary: 'Evidências históricas e cautelas ao estudar o sotaque da Galileia do século I.',
    dialectScope: 'Judaico Palestinense (séc. I–V)',
    paragraphs: [
      'O Evangelho de Mateus (26:73) menciona que o modo de falar de Pedro denunciava sua origem galileia. Mais tarde, passagens rabínicas no Talmude Babilônico (b. Erubin 53b) observam que galileus frequentemente enfraqueciam ou trocavam consoantes guturais (א, ה, ח, ע) na fala cotidiana.',
      'Por exemplo, três palavras distintas — אֲמַר ("cordeiro"), חֲמַר ("vinho") e עֲמַר ("lã") — poderiam soar quase iguais quando as guturais se perdiam na pronúncia rápida.',
      'No entanto, para o século I dispomos de poucos textos galileus diretos (a maioria dos manuscritos galileus rabínicos data dos séculos III–V). Por isso, combinamos com cautela as evidências de Qumran, documentos do Deserto da Judeia, transliterações do Novo Testamento e JPA.',
    ],
    examples: [
      {
        aramaicPointed: 'אֲמַר · חֲמַר · עֲמַר',
        aramaicUnpointed: 'אמר · חמר · עמר',
        transliteration: 'ʾamar · ḥămar · ʿămar',
        translationPt: 'cordeiro · vinho · lã (além de ʾamar, "disse")',
        note: 'Clássico exemplo rabínico da sensibilidade às guturais na Galileia.',
      },
    ],
    caution: 'Sempre desconfie de materiais que afirmem possuir a "gravação exata" ou "reconstrução 100% certa" do sotaque de Jesus. A linguística histórica trabalha com faixas de probabilidade e evidências documentais.',
  },
  {
    id: 'comparacao-dialetos',
    order: 7,
    title: 'Comparando Dialetos Aramaicos Históricos',
    summary: 'Não confunda Galileu/JPA com Aramaico Bíblico, Siríaco ou Neo-Aramaico.',
    dialectScope: 'História do Aramaico (séc. V a.C. – atualidade)',
    paragraphs: [
      'O aramaico não é uma língua única e imutável: ele se estende por quase 3.000 anos e inúmeras regiões. Uma prática essencial deste curso é separar claramente o aramaico palestinense do século I de variedades vizinhas ou posteriores.',
      'O Aramaico Bíblico (Daniel e Esdras) representa um estágio anterior (Aramaico Imperial). O Siríaco (usado na Peshitta) é um ramo oriental posterior, com escrita, vogais e prefixo verbal distintos (prefixo n- na 3ª masc. imperfeito em vez de y-).',
    ],
    table: {
      headers: ['Conceito', 'Galileu / JPA (séc. I–IV)', 'Bíblico (Daniel)', 'Siríaco (Edessa)'],
      aramaicColIndices: [1, 2, 3],
      rows: [
        ['Paz', 'שְׁלָם (šlām)', 'שְׁלָם (šəlām)', 'ܫܠܡܐ (šlāmā)'],
        ['Partícula "de / que"', 'דְּ- / דִּי (də- / dī)', 'דִּי (dī)', 'ܕ- (d-)'],
        ['Ele escreverá (prefixo)', 'יִכְתּוֹב (y-)', 'יִכְתֻּב (y-)', 'ܢܟܬܘܒ (n-)'],
        ['Não há', 'לֵית (lēt)', 'לָא אִיתַי (lā ʾītay)', 'ܠܝܬ (layt)'],
        ['Escrita histórica', 'Quadrada (herodiana)', 'Quadrada / imperial', 'Estrangelo / Serto'],
      ],
    },
    examples: [
      {
        aramaicPointed: 'שְׁלָמָא',
        aramaicUnpointed: 'שלמא',
        transliteration: 'šlāmā',
        translationPt: 'a paz (aramaico ocidental palestinense)',
        note: 'No siríaco oriental clássico, a mesma palavra se pronuncia šlāmō ou šlāmā conforme a tradição (Ocidental/Oriental).',
      },
    ],
  },
];
