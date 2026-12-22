import {
  DictionaryEntry,
  DictionaryCategory,
  WordClass,
  DialectTag,
  AttestationLevel,
  ConfidenceLevel,
} from './types';

function entry(
  id: string,
  aramaicPointed: string,
  aramaicUnpointed: string,
  transliteration: string,
  meaningPt: string,
  wordClass: WordClass,
  category: DictionaryCategory,
  ipa: string,
  portugueseGuide: string,
  opts?: {
    root?: string;
    gender?: 'masculino' | 'feminino' | 'comum' | 'invariável';
    dialect?: DialectTag;
    period?: string;
    source?: string;
    attestation?: AttestationLevel;
    confidence?: ConfidenceLevel;
    basis?: string;
    note?: string;
    forms?: {
      label: string;
      aramaicPointed: string;
      aramaicUnpointed: string;
      transliteration: string;
    }[];
  }
): DictionaryEntry {
  const dialect = opts?.dialect ?? 'Judaico Palestinense (séc. I)';
  const period = opts?.period ?? 'Séc. I a.C.–V d.C.';
  const confidence = opts?.confidence ?? 'alta';
  const source = opts?.source ?? 'CAL · Qumran / Sokoloff DJPA';
  const basis = opts?.basis ?? source;

  return {
    id,
    aramaicPointed,
    aramaicUnpointed,
    root: opts?.root,
    transliteration,
    meaningPt,
    wordClass,
    gender: opts?.gender,
    forms: opts?.forms,
    category,
    examples: [],
    audio: {
      bundledAudioUrl: null,
      dialect,
      historicalPeriod: period,
      pronunciationBasis: basis,
      confidenceLevel: confidence,
      ipa,
      portugueseGuide,
    },
    dialect,
    historicalPeriod: period,
    sourceAttribution: source,
    attestation: opts?.attestation ?? 'atestado_em_qumran',
    scholarlyNote: opts?.note,
  };
}

export const DICTIONARY_EXTRA_ENTRIES_2: DictionaryEntry[] = [
  // === SAUDAÇÕES E INTERJEIÇÕES ===
  entry('hoshana', 'הוֹשַׁע־נָא', 'הושענא', 'hōšaʿ-nā', 'salva agora! (exclamação litúrgica)', 'expressão', 'Saudações', '/hoːʃaʕ naː/', 'hô-shá-ná', {
    root: 'ישע', gender: 'invariável', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 11:9 · Sl 118:25 (substrato hebraico-aramaico)',
    note: 'Atestada no grego ὡσαννά; originalmente súplica hebraica integrada às celebrações judaicas em língua aramaica e hebraica.',
  }),
  entry('way-woe', 'וַי', 'וי', 'way', 'ai! (interjeição de lamento ou alerta)', 'partícula', 'Saudações', '/waj/', 'uái', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (wy) · Sokoloff DJPA · Targum',
  }),
  entry('halleluya', 'הַלְלוּיָהּ', 'הללויה', 'haləlūyāh', 'louvai a Deus! (aclamação litúrgica)', 'expressão', 'Saudações', '/haləluːjaːh/', 'ha-le-lú-iá', {
    root: 'הלל', gender: 'invariável', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', source: 'Sl 113–118 · Ap 19:1 (liturgia judaica)',
    note: 'Atestada no grego ἁλληλουιά; expressão hebraica adotada sem tradução no culto judaico da Judeia e Galileia.',
  }),
  entry('shibha', 'שְׁבָחָא', 'שבחא', 'šəbāḥā', 'louvor; glória; honra', 'substantivo', 'Saudações', '/ʃəvaːħaː/', 'she-va-rrá', {
    root: 'שבח', gender: 'masculino', source: 'CAL (šbḥ) · Dn 2:23 · Sokoloff DJPA',
    forms: [{ label: 'Absoluto', aramaicPointed: 'שְׁבָח', aramaicUnpointed: 'שבח', transliteration: 'šəbāḥ' }],
  }),

  // === FAMÍLIA, PESSOAS, SOCIEDADE E OFÍCIOS ===
  entry('ham', 'חֲמָא', 'חמא', 'ḥămā', 'sogro', 'substantivo', 'Família e Pessoas', '/ħamaː/', 'rra-má', {
    root: 'חמו', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥmw) · Sokoloff DJPA',
  }),
  entry('hamta', 'חֲמָתָא', 'חמתא', 'ḥămātā', 'sogra', 'substantivo', 'Família e Pessoas', '/ħamaːtaː/', 'rra-ma-tá', {
    root: 'חמו', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥmt) · Sokoloff DJPA',
  }),
  entry('kalla', 'כַּלְּתָא', 'כלתא', 'kallətā', 'noiva; nora', 'substantivo', 'Família e Pessoas', '/kallətaː/', 'kal-le-tá', {
    root: 'כלל', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (klh) · Sokoloff DJPA',
  }),
  entry('hatna', 'חַתְנָא', 'חתנא', 'ḥatnā', 'noivo; genro', 'substantivo', 'Família e Pessoas', '/ħatnaː/', 'rrat-ná', {
    root: 'חתן', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥtn) · Sokoloff DJPA',
  }),
  entry('zara-seed', 'זַרְעָא', 'זרעא', 'zarʿā', 'descendência; semente', 'substantivo', 'Família e Pessoas', '/zarʕaː/', 'zar-á', {
    root: 'זרע', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (zrʿ) · Dn 2:43 · Qumran',
  }),
  entry('rabba', 'רַבָּא', 'רבא', 'rabbā', 'mestre; chefe; grande homem', 'substantivo', 'Família e Pessoas', '/rabbaː/', 'rab-bá', {
    root: 'רבב', gender: 'masculino', source: 'CAL (rb) · Dn 2:10 · Qumran',
    note: 'Raiz de rabi e rabôni; em contexto honorífico refere-se a autoridade ou mestre.',
  }),
  entry('parasha', 'פָּרָשָׁא', 'פרשא', 'pārāšā', 'cavaleiro', 'substantivo', 'Família e Pessoas', '/paːraːʃaː/', 'pa-ra-shá', {
    root: 'פרש', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (prš) · Targum · Sokoloff DJPA',
  }),
  entry('raaya', 'רָעְיָא', 'רעיא', 'rāʿyā', 'pastor (de rebanho)', 'substantivo', 'Família e Pessoas', '/raːʕjaː/', 'ra-iá', {
    root: 'רעי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rʿy) · Sokoloff DJPA',
  }),
  entry('tsayyada', 'צַיָּדָא', 'צידא', 'ṣayyādā', 'pescador; caçador', 'substantivo', 'Família e Pessoas', '/sˤajjaːdaː/', 'tsa-ia-dá', {
    root: 'ציד', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣyd) · Sokoloff DJPA',
  }),
  entry('naggara', 'נַגָּרָא', 'נגרא', 'naggārā', 'carpinteiro; artesão da madeira', 'substantivo', 'Família e Pessoas', '/naggaːraː/', 'nag-ga-rá', {
    root: 'נגר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ngr) · Sokoloff DJPA',
    note: 'Correspondente aramaico do grego τέκτων (Mc 6:3), abrangendo carpinteiro e construtor.',
  }),
  entry('taliya', 'טַלְיָא', 'טליא', 'ṭalyā', 'menino; jovem; servo', 'substantivo', 'Família e Pessoas', '/tˤaljaː/', 'tal-iá', {
    root: 'טלי', gender: 'masculino', source: 'CAL (ṭly) · Sokoloff DJPA',
    note: 'Forma masculina correspondente a טַלְיְתָא (talitha, Mc 5:41).',
  }),
  entry('yaldta', 'יַלְדְּתָא', 'ילדתא', 'yaldətā', 'menina; filha pequena', 'substantivo', 'Família e Pessoas', '/jaldətaː/', 'ial-de-tá', {
    root: 'ילד', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (yld) · Sokoloff DJPA',
  }),
  entry('shokna', 'שָׁכֵנָא', 'שכנא', 'šākēnā', 'vizinho; habitante', 'substantivo', 'Família e Pessoas', '/ʃaːxeːnaː/', 'sha-khê-ná', {
    root: 'שכן', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (škn) · Sokoloff DJPA',
  }),
  entry('ashira', 'עֲשִׁירָא', 'עשירא', 'ʿăšīrā', 'homem rico; abastado', 'substantivo', 'Família e Pessoas', '/ʕaʃiːraː/', 'a-shi-rá', {
    root: 'עשר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿšr) · Sokoloff DJPA',
  }),
  entry('hayyala', 'חַיָּלָא', 'חילא', 'ḥayyālā', 'soldado; tropa; força armada', 'substantivo', 'Família e Pessoas', '/ħajjaːlaː/', 'rrai-ia-lá', {
    root: 'חיל', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥyl) · Dn 3:20 · Qumran',
  }),
  entry('asya', 'אָסְיָא', 'אסיא', 'ʾāsyā', 'médico; curandeiro', 'substantivo', 'Família e Pessoas', '/ʔaːsjaː/', 'a-siá', {
    root: 'אסי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾsy) · Sokoloff DJPA',
  }),
  entry('gannaba', 'גַּנָּבָא', 'גנבא', 'gannābā', 'ladrão', 'substantivo', 'Família e Pessoas', '/gannaːvaː/', 'gan-na-vá', {
    root: 'גנב', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gnb) · Sokoloff DJPA',
  }),
  entry('karoza', 'כָּרוֹזָא', 'כרוזא', 'kārōzā', 'arauto; proclamador oficial', 'substantivo', 'Família e Pessoas', '/kaːroːzaː/', 'ka-rô-zá', {
    root: 'כרז', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (krz) · Dn 3:4',
    note: 'Atestado em Daniel 3:4; termo associado ao empréstimo grego κῆρυξ na administração imperial.',
  }),
  entry('malka-queen', 'מַלְכְּתָא', 'מלכתא', 'malkətā', 'rainha', 'substantivo', 'Família e Pessoas', '/malkətaː/', 'mal-ke-tá', {
    root: 'מלך', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mlk) · Dn 5:10',
  }),
  entry('shilton', 'שַׁלִּיטָא', 'שליטא', 'šallīṭā', 'governador; autoridade; poderoso', 'substantivo', 'Família e Pessoas', '/ʃalliːtˤaː/', 'shal-li-tá', {
    root: 'שלט', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šlṭ) · Dn 2:15 · Qumran',
  }),
  entry('peha', 'פֶּחָא', 'פחא', 'peḥā', 'governador provincial', 'substantivo', 'Família e Pessoas', '/peħaː/', 'pe-rrá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (pḥh) · Ed 5:3 · Dn 3:2',
    note: 'Título administrativo persa/imperial muito presente em Esdras e Daniel.',
  }),
  entry('gizbara', 'גִּזְבְּרָא', 'גזברא', 'gizbərā', 'tesoureiro', 'substantivo', 'Família e Pessoas', '/gizbəraː/', 'giz-be-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gzbr) · Ed 7:21 · Dn 3:2',
    note: 'Empréstimo iraniano (persa antigo) incorporado ao aramaico oficial.',
  }),
  entry('kashir', 'כָּשִׁיר', 'כשיר', 'kāšīr', 'apto; reto; idôneo; adequado', 'adjetivo', 'Família e Pessoas', '/kaːʃiːr/', 'ka-shír', {
    root: 'כשר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kšr) · Sokoloff DJPA',
  }),
  entry('hayyab', 'חַיָּבָא', 'חיבא', 'ḥayyābā', 'devedor; culpado; obrigado', 'substantivo', 'Família e Pessoas', '/ħajjaːvaː/', 'rrai-ia-vá', {
    root: 'חוב', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥyb) · Sokoloff DJPA',
  }),
  entry('zakka', 'זַכָּאָה', 'זכאה', 'zakkāʾā', 'inocente; justo; absolvido', 'substantivo', 'Família e Pessoas', '/zakkaːʔaː/', 'zak-ka-á', {
    root: 'זכי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zky) · Sokoloff DJPA',
  }),
  entry('rashi', 'רַשִּׁיעָא', 'רשיעא', 'raššīʿā', 'ímpio; injusto; transgressor', 'substantivo', 'Família e Pessoas', '/raʃʃiːʕaː/', 'rash-shi-á', {
    root: 'רשע', gender: 'masculino', source: 'CAL (ršʿ) · Qumran · Sokoloff DJPA',
  }),
  entry('tsadoka', 'צְדוֹקָא', 'צדוקא', 'ṣədōqā', 'saduceu', 'substantivo', 'Família e Pessoas', '/sˤədoːqaː/', 'tse-dô-ká', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣdwq) · Literatura rabínica / JPA',
  }),
  entry('perisha', 'פְּרִישָׁא', 'פרישא', 'pərīšā', 'fariseu; separado', 'substantivo', 'Família e Pessoas', '/pəriːʃaː/', 'pe-ri-shá', {
    root: 'פרש', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (prš) · Sokoloff DJPA',
    note: 'Literalmente "separado"; nome do grupo judaico helenístico-romano atestado em fontes rabínicas e nos Evangelhos.',
  }),
  entry('umma', 'אֻמְּתָא', 'אמתא', 'ʾummətā', 'nação; povo', 'substantivo', 'Família e Pessoas', '/ʔummətaː/', 'um-me-tá', {
    root: 'אמם', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾmh) · Dn 3:4 · Qumran',
  }),
  entry('goy-am', 'גּוֹי', 'גוי', 'gōy', 'nação; povo estrangeiro', 'substantivo', 'Família e Pessoas', '/goːj/', 'gôi', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gwy) · Sokoloff DJPA',
  }),
  entry('shibta', 'שִׁבְטָא', 'שבטא', 'šibṭā', 'tribo; vara; cetro', 'substantivo', 'Família e Pessoas', '/ʃivtaː/', 'shiv-tá', {
    root: 'שבט', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šbṭ) · Ed 6:17 · Qumran',
  }),
  entry('kafira', 'כַּפִּירָא', 'כפירא', 'kappīrā', 'aldeão; morador de vila', 'substantivo', 'Família e Pessoas', '/kappiːraː/', 'kap-pi-rá', {
    root: 'כפר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kpr) · Sokoloff DJPA',
  }),
  entry('meks', 'מָכְסָא', 'מכסא', 'māksā', 'cobrador de impostos; imposto', 'substantivo', 'Família e Pessoas', '/maːxsaː/', 'makh-sá', {
    root: 'מכס', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mks) · Sokoloff DJPA',
  }),
  entry('shulhaya', 'שֻׁלְחָנִי', 'שלחני', 'šulḥānī', 'cambista; banqueiro de mesa', 'substantivo', 'Família e Pessoas', '/ʃulħaːniː/', 'shul-rra-ní', {
    root: 'שלחן', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šlḥn) · Sokoloff DJPA',
  }),
  entry('gibbara', 'גִּבָּרָא', 'גברא', 'gibbārā', 'herói; guerreiro; homem valente', 'substantivo', 'Família e Pessoas', '/gibbaːraː/', 'gib-ba-rá', {
    root: 'גבר', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gbr) · Dn 3:20 · Qumran',
  }),
  entry('saba-grandpa', 'סָבָא', 'סבא', 'sābā', 'avô; ancião', 'substantivo', 'Família e Pessoas', '/saːvaː/', 'sa-vá', {
    root: 'סיב', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (sby) · Ed 5:5 · Sokoloff DJPA',
  }),
  entry('sabta', 'סָבְתָא', 'סבתא', 'sābtā', 'avó; anciã', 'substantivo', 'Família e Pessoas', '/saːvtaː/', 'sav-tá', {
    root: 'סיב', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (sbt) · Sokoloff DJPA',
  }),
  entry('karya', 'קַרְיָא', 'קריא', 'qaryā', 'leitor; proclamador', 'substantivo', 'Família e Pessoas', '/qarjaː/', 'kar-iá', {
    root: 'קרי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qry) · Sokoloff DJPA',
  }),

  // === NÚMEROS E MEDIDAS ===
  entry('hadsar', 'חַדְסַר', 'חדסר', 'ḥadsar', 'onze (masc.)', 'numeral', 'Números', '/ħadsar/', 'rrad-sár', {
    gender: 'masculino', source: 'CAL · Qumran · Sokoloff DJPA',
  }),
  entry('treysar', 'תְּרֵיסַר', 'תריסר', 'tərēsar', 'doze (masc.)', 'numeral', 'Números', '/təreːsar/', 'te-rê-sár', {
    gender: 'masculino', source: 'CAL · Ed 6:17 · Qumran',
  }),
  entry('telatsar', 'תְּלָתְסַר', 'תלתסר', 'təlātsar', 'treze', 'numeral', 'Números', '/təlaːtsar/', 'te-lat-sár', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL · Sokoloff DJPA',
  }),
  entry('arbatsar', 'אַרְבַּעְסַר', 'ארבעסר', 'ʾarbaʿsar', 'quatorze', 'numeral', 'Números', '/ʔarbaʕsar/', 'ar-ba-sár', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL · Sokoloff DJPA',
  }),
  entry('shittin', 'שִׁתִּין', 'שתין', 'šittīn', 'sessenta', 'numeral', 'Números', '/ʃittiːn/', 'shit-tín', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (št) · Dn 3:1 · Ed 6:3',
  }),
  entry('shabin', 'שַׁבְעִין', 'שבעין', 'šabʿīn', 'setenta', 'numeral', 'Números', '/ʃavʕiːn/', 'shav-ín', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šbʿ) · Qumran · Sokoloff DJPA',
  }),
  entry('temanin', 'תְּמָנִין', 'תמנין', 'təmānīn', 'oitenta', 'numeral', 'Números', '/təmaːniːn/', 'te-ma-nín', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tmn) · Sokoloff DJPA',
  }),
  entry('tishin', 'תִּשְׁעִין', 'תשעין', 'tišʿīn', 'noventa', 'numeral', 'Números', '/tiʃʕiːn/', 'tish-ín', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tšʿ) · Sokoloff DJPA',
  }),
  entry('ribbo', 'רִבּוֹ', 'רבו', 'ribbō', 'miríade; dez mil', 'numeral', 'Números', '/ribboː/', 'rib-bô', {
    root: 'רבב', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rbw) · Dn 7:10 · Qumran',
  }),
  entry('palga', 'פַּלְגָּא', 'פלגא', 'palgā', 'metade; parte', 'substantivo', 'Números', '/palgaː/', 'pal-gá', {
    root: 'פלג', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (plg) · Dn 7:25 · Qumran',
  }),
  entry('rebia', 'רְבִיעַי', 'רביעי', 'rəbīʿay', 'quarto (ordinal)', 'numeral', 'Números', '/rəviːʕaj/', 're-vi-ái', {
    root: 'רבע', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rbʿ) · Dn 2:40',
  }),
  entry('zog', 'זוּגָא', 'זוגא', 'zūgā', 'par; dupla; canga', 'substantivo', 'Números', '/zuːgaː/', 'zu-gá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zwg) · Sokoloff DJPA',
    note: 'Empréstimo do grego ζεῦγος amplamente integrado ao judaico palestinense.',
  }),
  entry('sheqel', 'שִׁקְלָא', 'שקלא', 'šiqlā', 'siclo (moeda/peso)', 'substantivo', 'Números', '/ʃiqlaː/', 'shik-lá', {
    root: 'תקל', gender: 'masculino', source: 'CAL (tql/šql) · Qumran · Papiros Elefantina',
    note: 'A forma estritamente aramaica é תִּקְלָא (təqēl em Dn 5:25).',
  }),
  entry('teqel', 'תְּקֵל', 'תקל', 'təqēl', 'tequel; siclo pesado (unidade de peso)', 'substantivo', 'Números', '/təqeːl/', 'te-kêl', {
    root: 'תקל', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (tql) · Dn 5:25–27',
  }),
  entry('mina', 'מְנֵא', 'מנא', 'mənē', 'mina (peso/moeda); contado', 'substantivo', 'Números', '/məneː/', 'me-nê', {
    root: 'מני', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mnh) · Dn 5:25–26',
  }),
  entry('ammah', 'אַמְּתָא', 'אמתא', 'ʾammətā', 'côvado (medida de comprimento)', 'substantivo', 'Números', '/ʔammətaː/', 'am-me-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾmh) · Dn 3:1 · Ed 6:3',
  }),
  entry('kura', 'כּוֹרָא', 'כורא', 'kōrā', 'coro (medida de grãos)', 'substantivo', 'Números', '/koːraː/', 'kô-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (kwr) · Ed 7:22 · Sokoloff DJPA',
  }),

  // === COTIDIANO, OBJETOS, CORPO, ALIMENTOS, ARQUITETURA, LEI ===
  entry('birkah', 'בִּרְכָּא', 'ברכא', 'birkā', 'joelho', 'substantivo', 'Cotidiano e Objetos', '/birkaː/', 'bir-ká', {
    root: 'ברך', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (brk) · Dn 6:11',
  }),
  entry('etzba', 'אֶצְבְּעָא', 'אצבעא', 'ʾeṣbəʿā', 'dedo', 'substantivo', 'Cotidiano e Objetos', '/ʔesˤbəʕaː/', 'ets-be-á', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾṣbʿ) · Dn 2:41 · 5:5',
  }),
  entry('shinna', 'שִׁנָּא', 'שנא', 'šinnā', 'dente', 'substantivo', 'Cotidiano e Objetos', '/ʃinnaː/', 'shin-ná', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šn) · Dn 7:5, 7',
  }),
  entry('seara', 'שַׂעְרָא', 'שערא', 'saʿrā', 'cabelo; pelo', 'substantivo', 'Cotidiano e Objetos', '/saʕraː/', 'sa-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (śʿr) · Dn 3:27 · 7:9',
  }),
  entry('garma', 'גַּרְמָא', 'גרמא', 'garmā', 'osso', 'substantivo', 'Cotidiano e Objetos', '/garmaː/', 'gar-má', {
    root: 'גרם', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (grm) · Dn 6:25 · Sokoloff DJPA',
  }),
  entry('dera', 'דְּרָעָא', 'דרעא', 'dərāʿā', 'braço', 'substantivo', 'Cotidiano e Objetos', '/dəraːʕaː/', 'de-ra-á', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (drʿ) · Dn 2:32',
  }),
  entry('hadi', 'חֲדְיָא', 'חדיא', 'ḥadyā', 'peito; tórax', 'substantivo', 'Cotidiano e Objetos', '/ħadjaː/', 'rrad-iá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥdy) · Dn 2:32',
  }),
  entry('meay', 'מְעַיָּא', 'מעיא', 'məʿayyā', 'ventre; entranhas; interior', 'substantivo', 'Cotidiano e Objetos', '/məʕajjaː/', 'me-ai-iá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mʿh) · Dn 2:32',
  }),
  entry('tsawar', 'צַוָּרָא', 'צורא', 'ṣawwārā', 'pescoço', 'substantivo', 'Cotidiano e Objetos', '/sˤawwaːraː/', 'tsau-ua-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṣwr) · Dn 5:7, 16, 29',
  }),
  entry('katpa', 'כַּתְפָּא', 'כתפא', 'katpā', 'ombro', 'substantivo', 'Cotidiano e Objetos', '/katpaː/', 'kat-pá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ktp) · Sokoloff DJPA',
  }),
  entry('gappa', 'גַּפָּא', 'גפא', 'gappā', 'asa; ponta', 'substantivo', 'Cotidiano e Objetos', '/gappaː/', 'gap-pá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gp) · Dn 7:4, 6',
  }),
  entry('qarna', 'קַרְנָא', 'קרנא', 'qarnā', 'chifre; trombeta de chifre', 'substantivo', 'Cotidiano e Objetos', '/qarnaː/', 'kar-ná', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (qrn) · Dn 7:7–8',
  }),
  entry('sipa', 'שִׂפְתָא', 'שפתא', 'siptā', 'lábio; margem; língua', 'substantivo', 'Cotidiano e Objetos', '/siptaː/', 'sif-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (śph) · Sokoloff DJPA',
  }),
  entry('dema-tear', 'דִּמְעֲתָא', 'דמעתא', 'dimʿătā', 'lágrima', 'substantivo', 'Cotidiano e Objetos', '/dimʕataː/', 'dim-a-tá', {
    root: 'דמע', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dmʿ) · Sokoloff DJPA',
  }),
  entry('kapa-palm', 'כַּפָּא', 'כפא', 'kappā', 'palma da mão; ramo curvo', 'substantivo', 'Cotidiano e Objetos', '/kappaː/', 'kap-pá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kp) · Qumran · Sokoloff DJPA',
  }),
  entry('zayin-weapon', 'זֵינָא', 'זינא', 'zēnā', 'arma; armadura', 'substantivo', 'Cotidiano e Objetos', '/zeːnaː/', 'zê-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zyn) · Targum · Sokoloff DJPA',
  }),
  entry('turs', 'תְּרִיסָא', 'תריסא', 'tərīsā', 'escudo', 'substantivo', 'Cotidiano e Objetos', '/təriːsaː/', 'te-ri-sá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (trys) · Sokoloff DJPA',
    note: 'Possível empréstimo grego (θυρεός) corrente no aramaico palestinense.',
  }),
  entry('tina-clay', 'טִינָא', 'טינא', 'ṭīnā', 'barro; argila', 'substantivo', 'Cotidiano e Objetos', '/tˤiːnaː/', 'ti-ná', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṭyn) · Dn 2:41, 43',
  }),
  entry('qisa', 'קֵיסָא', 'קיסא', 'qēsā', 'madeira; lenha; árvore cortada', 'substantivo', 'Cotidiano e Objetos', '/qeːsaː/', 'kê-sá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (qys) · Ed 5:8 · Dn 5:4',
    note: 'Em aramaico bíblico ocorre também na grafia אָע (ʾāʿ).',
  }),
  entry('hala-vinegar', 'חַלָּא', 'חלא', 'ḥallā', 'vinagre', 'substantivo', 'Cotidiano e Objetos', '/ħallaː/', 'rral-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥl) · Sokoloff DJPA',
  }),
  entry('halba', 'חַלְבָּא', 'חלבא', 'ḥalbā', 'leite', 'substantivo', 'Cotidiano e Objetos', '/ħalvaː/', 'rral-vá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥlb) · Qumran · Sokoloff DJPA',
  }),
  entry('gubna', 'גֻּבְנְתָא', 'גבנתא', 'gubnətā', 'queijo', 'substantivo', 'Cotidiano e Objetos', '/guvnətaː/', 'guv-ne-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gbnh) · Sokoloff DJPA',
  }),
  entry('qimha', 'קִמְחָא', 'קמחא', 'qimḥā', 'farinha', 'substantivo', 'Cotidiano e Objetos', '/qimħaː/', 'kim-rrá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qmḥ) · Sokoloff DJPA',
  }),
  entry('baya-egg', 'בֵּיעֲתָא', 'ביעתא', 'bēʿătā', 'ovo', 'substantivo', 'Cotidiano e Objetos', '/beːʕataː/', 'bê-a-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (byʿh) · Sokoloff DJPA',
  }),
  entry('hitta', 'חִטְּתָא', 'חטתא', 'ḥiṭṭətā', 'trigo (pl. חִטִּין)', 'substantivo', 'Cotidiano e Objetos', '/ħitˤtˤətaː/', 'rrít-te-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥṭh) · Ed 6:9 · 7:22',
    forms: [{ label: 'Plural', aramaicPointed: 'חִטִּין', aramaicUnpointed: 'חטין', transliteration: 'ḥiṭṭīn' }],
  }),
  entry('searta', 'שְׂעַרְתָא', 'שערתא', 'səʿartā', 'cevada', 'substantivo', 'Cotidiano e Objetos', '/səʕartaː/', 'se-ar-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (śʿrh) · Qumran · Sokoloff DJPA',
  }),
  entry('shum', 'שׁוּמָא', 'שומא', 'šūmā', 'alho', 'substantivo', 'Cotidiano e Objetos', '/ʃuːmaː/', 'shu-má', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šwm) · Sokoloff DJPA',
  }),
  entry('kammun', 'כַּמּוֹנָא', 'כמונא', 'kammōnā', 'cominho', 'substantivo', 'Cotidiano e Objetos', '/kammoːnaː/', 'kam-mô-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kmwn) · Sokoloff DJPA',
  }),
  entry('mana-vessel', 'מָנָא', 'מנא', 'mānā', 'vasilha; utensílio; roupa', 'substantivo', 'Cotidiano e Objetos', '/maːnaː/', 'ma-ná', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mʾn) · Ed 5:14 · Dn 5:2',
  }),
  entry('qaddara', 'קְדֵרָא', 'קדרא', 'qədērā', 'panela; caldeirão', 'substantivo', 'Cotidiano e Objetos', '/qədeːraː/', 'ke-dê-rá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qdrh) · Sokoloff DJPA',
  }),
  entry('tannura', 'תַּנּוּרָא', 'תנורא', 'tannūrā', 'forno', 'substantivo', 'Cotidiano e Objetos', '/tannuːraː/', 'tan-nu-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tnwr) · Sokoloff DJPA',
  }),
  entry('arsi', 'עַרְסָא', 'ערסא', 'ʿarsā', 'cama; leito; maca', 'substantivo', 'Cotidiano e Objetos', '/ʕarsaː/', 'ar-sá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿrs) · Qumran · Sokoloff DJPA',
  }),
  entry('kippah', 'כִּפְּתָא', 'כפתא', 'kippətā', 'abóbada; arco; banco de pedra', 'substantivo', 'Cotidiano e Objetos', '/kippətaː/', 'kip-pe-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kph) · Sokoloff DJPA',
  }),
  entry('shura', 'שׁוּרָא', 'שורא', 'šūrā', 'muralha; muro', 'substantivo', 'Cotidiano e Objetos', '/ʃuːraː/', 'shu-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šwr) · Ed 4:12 · Qumran',
  }),
  entry('kothal', 'כָּתְלָא', 'כתלא', 'kātlā', 'parede; muro interno', 'substantivo', 'Cotidiano e Objetos', '/kaːtlaː/', 'kat-lá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ktl) · Ed 5:8 · Dn 5:5',
  }),
  entry('ammud', 'עַמּוּדָא', 'עמודא', 'ʿammūdā', 'coluna; pilar', 'substantivo', 'Cotidiano e Objetos', '/ʕammuːdaː/', 'am-mu-dá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿmwd) · Qumran · Sokoloff DJPA',
  }),
  entry('iggara', 'אִגָּרָא', 'אגרא', 'ʾiggārā', 'telhado; terraço', 'substantivo', 'Cotidiano e Objetos', '/ʔiggaːraː/', 'ig-ga-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾgr) · Sokoloff DJPA',
  }),
  entry('bira', 'בִּירְתָא', 'בירתא', 'bīrtā', 'fortaleza; palácio fortificado', 'substantivo', 'Cotidiano e Objetos', '/biːrtaː/', 'bir-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (byrh) · Ed 6:2 · Qumran',
  }),
  entry('migdala', 'מִגְדְּלָא', 'מגדלא', 'migdəlā', 'torre', 'substantivo', 'Cotidiano e Objetos', '/migdəlaː/', 'mig-de-lá', {
    root: 'גדל', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mgdl) · Sokoloff DJPA',
    note: 'Mesma raiz do topônimo Magdala (מִגְדָּל).',
  }),
  entry('geshra', 'גִּשְׁרָא', 'גשרא', 'gišrā', 'ponte', 'substantivo', 'Cotidiano e Objetos', '/giʃraː/', 'gish-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gšr) · Sokoloff DJPA',
  }),
  entry('bema', 'בֵּימָא', 'בימא', 'bēmā', 'tribunal; estrado; púlpito', 'substantivo', 'Cotidiano e Objetos', '/beːmaː/', 'bê-má', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (bymh) · Sokoloff DJPA',
    note: 'Empréstimo grego (βῆμα) amplamente usado nos tribunais e sinagogas.',
  }),
  entry('guba', 'גֻּבָּא', 'גבא', 'gubbā', 'cova; cisterna; poço', 'substantivo', 'Cotidiano e Objetos', '/gubbaː/', 'gub-bá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gb) · Dn 6:8, 17 · Qumran',
  }),
  entry('bira-well', 'בֵּירָא', 'בירא', 'bērā', 'poço de água; fonte', 'substantivo', 'Cotidiano e Objetos', '/beːraː/', 'bê-rá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (bʾr) · Qumran · Sokoloff DJPA',
  }),
  entry('maiyan', 'מַעְיְנָא', 'מעינא', 'maʿyənā', 'nascente; manancial', 'substantivo', 'Cotidiano e Objetos', '/maʕjənaː/', 'ma-ie-ná', {
    root: 'עין', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mʿyn) · Sokoloff DJPA',
  }),
  entry('tsalema', 'צַלְמָא', 'צלמא', 'ṣalmā', 'estátua; imagem', 'substantivo', 'Cotidiano e Objetos', '/sˤalmaː/', 'tsal-má', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṣlm) · Dn 2:31 · 3:1',
  }),
  entry('medbah', 'מַדְבְּחָא', 'מדבחא', 'madbəḥā', 'altar', 'substantivo', 'Cotidiano e Objetos', '/madbəħaː/', 'mad-be-rrá', {
    root: 'דבח', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mdbḥ) · Ed 7:17 · Qumran',
  }),
  entry('debah', 'דִּבְחָא', 'דבחא', 'dibḥā', 'sacrifício; oferta', 'substantivo', 'Cotidiano e Objetos', '/divħaː/', 'div-rrá', {
    root: 'דבח', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (dbḥ) · Ed 6:3 · Qumran',
  }),
  entry('aron', 'אֲרוֹנָא', 'ארונא', 'ʾărōnā', 'arca; caixão; baú', 'substantivo', 'Cotidiano e Objetos', '/ʔaroːnaː/', 'a-rô-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾrwn) · Sokoloff DJPA',
  }),
  entry('qetora', 'קְטֹרְתָא', 'קטרתא', 'qəṭōrtā', 'incenso', 'substantivo', 'Cotidiano e Objetos', '/qətˤoːrtaː/', 'ke-tôr-tá', {
    root: 'קטר', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qṭrh) · Sokoloff DJPA',
  }),
  entry('sanda', 'סַנְדְּלָא', 'סנדלא', 'sandəlā', 'sandália', 'substantivo', 'Cotidiano e Objetos', '/sandəlaː/', 'san-de-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (sndl) · Sokoloff DJPA',
    note: 'Empréstimo grego (σάνδαλον) amplamente documentado no séc. I.',
  }),
  entry('tallit', 'טַלִּיתָא', 'טליתא', 'ṭallītā', 'manto; capa externa', 'substantivo', 'Cotidiano e Objetos', '/tˤalliːtaː/', 'tal-li-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭlyt) · Sokoloff DJPA',
  }),
  entry('kuttina', 'כֻּתּוֹנָא', 'כתונא', 'kuttōnā', 'túnica', 'substantivo', 'Cotidiano e Objetos', '/kuttoːnaː/', 'kut-tô-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ktwn) · Sokoloff DJPA',
  }),
  entry('hamnika', 'הַמְנִיכָא', 'המניכא', 'hamnīkā', 'colar; corrente de ouro', 'substantivo', 'Cotidiano e Objetos', '/hamniːxaː/', 'ham-ni-khá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (hmnyk) · Dn 5:7, 16, 29',
  }),
  entry('isqah', 'עִזְקְתָא', 'עזקתא', 'ʿizqətā', 'anel de sinete', 'substantivo', 'Cotidiano e Objetos', '/ʕizqətaː/', 'iz-ke-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿzqh) · Dn 6:18',
  }),
  entry('shushil', 'שׁוּשַׁלְתָּא', 'שושלתא', 'šūšaltā', 'corrente; grilhão', 'substantivo', 'Cotidiano e Objetos', '/ʃuːʃaltaː/', 'shu-shal-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šwšlh) · Sokoloff DJPA',
  }),
  entry('sepa', 'סֵיפָא', 'סיפא', 'sēpā', 'espada; lâmina', 'substantivo', 'Cotidiano e Objetos', '/seːpaː/', 'sê-fá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (syp) · Sokoloff DJPA',
  }),
  entry('kinnara', 'כִּנָּרָא', 'כנרא', 'kinnārā', 'lira; harpa', 'substantivo', 'Cotidiano e Objetos', '/kinnaːraː/', 'kin-na-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (knr) · Sokoloff DJPA',
  }),
  entry('qitros', 'קִתְרוֹס', 'קתרוס', 'qitrōs', 'cítara', 'substantivo', 'Cotidiano e Objetos', '/qitroːs/', 'kit-rôs', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (qtrws) · Dn 3:5, 7, 10',
  }),
  entry('shophar', 'שׁוֹפָרָא', 'שופרא', 'šōpārā', 'shofar; trombeta de chifre de carneiro', 'substantivo', 'Cotidiano e Objetos', '/ʃoːfaːraː/', 'shô-fa-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šwpr) · Sokoloff DJPA',
  }),
  entry('megilla', 'מְגִלְּתָא', 'מגלתא', 'məgillətā', 'rolo de pergaminho ou papiro', 'substantivo', 'Cotidiano e Objetos', '/məgillətaː/', 'me-gil-le-tá', {
    root: 'גלל', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mglh) · Ed 6:2 · Qumran',
  }),
  entry('shtar', 'שְׁטָרָא', 'שטרא', 'šəṭārā', 'documento jurídico; escritura; contrato', 'substantivo', 'Cotidiano e Objetos', '/ʃətˤaːraː/', 'she-ta-rá', {
    root: 'שטר', gender: 'masculino', source: 'CAL (šṭr) · Papiros do Deserto da Judeia · Sokoloff DJPA',
    note: 'Atestado diretamente em contratos e recibos do séc. I–II d.C. em Nahal Hever e Wadi Murabba’at.',
  }),
  entry('kesaf-tax', 'מִנְדָּה', 'מנדה', 'mindā', 'tributo; imposto imperial', 'substantivo', 'Cotidiano e Objetos', '/mindaː/', 'min-dá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mndh) · Ed 4:13, 20 · 7:24',
  }),
  entry('dat-law', 'דָּתָא', 'דתא', 'dātā', 'lei; decreto; estatuto', 'substantivo', 'Cotidiano e Objetos', '/daːtaː/', 'da-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (dt) · Dn 2:9 · Ed 7:12',
    note: 'Empréstimo do persa antigo adotado no aramaico imperial e bíblico.',
  }),
  entry('teem-decree', 'טַעְמָא', 'טעמא', 'ṭaʿmā', 'decreto; ordem; razão; sabor', 'substantivo', 'Cotidiano e Objetos', '/tˤaʕmaː/', 'ta-má', {
    root: 'טעם', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṭʿm) · Ed 4:19 · Dn 3:10',
  }),
  entry('raza', 'רָזָא', 'רזא', 'rāzā', 'mistério; segredo divino', 'substantivo', 'Cotidiano e Objetos', '/raːzaː/', 'ra-zá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rz) · Dn 2:18–19 · Qumran',
    note: 'Termo de origem iraniana central na literatura apocalíptica de Daniel e Qumran.',
  }),
  entry('pishra', 'פִּשְׁרָא', 'פשרא', 'pišrā', 'interpretação (de sonho ou visão)', 'substantivo', 'Cotidiano e Objetos', '/piʃraː/', 'pish-rá', {
    root: 'פשר', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (pšr) · Dn 2:4 · Qumran',
  }),
  entry('helma', 'חֶלְמָא', 'חלמא', 'ḥelmā', 'sonho', 'substantivo', 'Cotidiano e Objetos', '/ħelmaː/', 'rrel-má', {
    root: 'חלם', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥlm) · Dn 2:4 · Qumran',
  }),
  entry('hezwa', 'חֶזְוָא', 'חזוא', 'ḥezwā', 'visão; aparência', 'substantivo', 'Cotidiano e Objetos', '/ħezwaː/', 'rrez-uá', {
    root: 'חזי', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥzw) · Dn 2:19 · 7:1',
  }),
  entry('malkuta', 'מַלְכוּתָא', 'מלכותא', 'malkūtā', 'reino; reinado; soberania', 'substantivo', 'Cotidiano e Objetos', '/malkuːtaː/', 'mal-ku-tá', {
    root: 'מלך', gender: 'feminino', source: 'CAL (mlkw) · Dn 2:44 · Qumran',
    forms: [{ label: 'Absoluto', aramaicPointed: 'מַלְכוּ', aramaicUnpointed: 'מלכו', transliteration: 'malkū' }],
  }),
  entry('sholtana', 'שָׁלְטָנָא', 'שלטנא', 'šolṭānā', 'domínio; autoridade; império', 'substantivo', 'Cotidiano e Objetos', '/ʃoltˤaːnaː/', 'shol-ta-ná', {
    root: 'שלט', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šlṭn) · Dn 4:31 · 7:14',
  }),
  entry('yaqara', 'יְקָרָא', 'יקרא', 'yəqārā', 'glória; honra; dignidade', 'substantivo', 'Cotidiano e Objetos', '/jəqaːraː/', 'ie-ka-rá', {
    root: 'יקר', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (yqr) · Dn 2:37 · 7:14',
  }),
  entry('gebura', 'גְּבוּרְתָא', 'גבורתא', 'gəbūrtā', 'poder; força; obra poderosa', 'substantivo', 'Cotidiano e Objetos', '/gəvuːrtaː/', 'ge-vur-tá', {
    root: 'גבר', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gbwrh) · Dn 2:20, 23',
  }),
  entry('hukma', 'חָכְמְתָא', 'חכמתא', 'ḥokmətā', 'sabedoria', 'substantivo', 'Cotidiano e Objetos', '/ħoxmətaː/', 'rrokh-me-tá', {
    root: 'חכם', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥkmh) · Dn 2:20 · Qumran',
  }),
  entry('manda', 'מַנְדְּעָא', 'מנדעא', 'mandəʿā', 'conhecimento; entendimento', 'substantivo', 'Cotidiano e Objetos', '/mandəʕaː/', 'man-de-á', {
    root: 'ידע', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mndʿ) · Dn 2:21 · Qumran',
    note: 'Dissimilação típica do aramaico: ידע → *maddəʿ → mandəʿ.',
  }),
  entry('tov-goodness', 'טָבוּתָא', 'טבותא', 'ṭābūtā', 'bondade; favor; bem', 'substantivo', 'Cotidiano e Objetos', '/tˤaːvuːtaː/', 'ta-vu-tá', {
    root: 'טוב', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭbw) · Sokoloff DJPA',
  }),
  entry('tsidqah', 'צִדְקְתָא', 'צדקתא', 'ṣidqətā', 'justiça; esmola; ato justo', 'substantivo', 'Cotidiano e Objetos', '/sˤidqətaː/', 'tsid-ke-tá', {
    root: 'צדק', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṣdqh) · Dn 4:24 · Qumran',
  }),
  entry('qudshta', 'קֻדְשָׁא', 'קדשא', 'qudšā', 'santidade; santuário', 'substantivo', 'Cotidiano e Objetos', '/qudʃaː/', 'kud-shá', {
    root: 'קדש', gender: 'masculino', source: 'CAL (qdš) · Qumran · Sokoloff DJPA',
  }),
  entry('hoba', 'חוֹבָא', 'חובא', 'ḥōbā', 'dívida; pecado; culpa', 'substantivo', 'Cotidiano e Objetos', '/ħoːvaː/', 'rrô-vá', {
    root: 'חוב', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥwb) · Sokoloff DJPA',
    note: 'Metáfora fundamental no aramaico judaico do séc. I: pecado descrito como dívida (cf. Mt 6:12).',
  }),
  entry('hata', 'חֲטָא', 'חטא', 'ḥăṭā', 'pecado; falta; erro', 'substantivo', 'Cotidiano e Objetos', '/ħatˤaː/', 'rra-tá', {
    root: 'חטי', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥṭʾ) · Dn 4:24 · Qumran',
  }),
  entry('rahmim', 'רַחֲמִין', 'רחמין', 'raḥămīn', 'misericórdia; compaixão', 'substantivo', 'Cotidiano e Objetos', '/raħamiːn/', 'ra-rra-mín', {
    root: 'רחם', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rḥm) · Dn 2:18 · Qumran',
  }),
  entry('hayye', 'חַיַּיָּא', 'חייא', 'ḥayyayyā', 'vida (substantivo plural)', 'substantivo', 'Cotidiano e Objetos', '/ħajjajjaː/', 'rrai-iai-iá', {
    root: 'חיי', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥy) · Dn 7:12 · Qumran',
    note: 'Em aramaico (como em hebraico), "vida" é sempre expressa no plural.',
  }),
  entry('mota', 'מוֹתָא', 'מותא', 'mōtā', 'morte', 'substantivo', 'Cotidiano e Objetos', '/moːtaː/', 'mô-tá', {
    root: 'מות', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (mwt) · Ed 7:26 · Qumran',
  }),
  entry('qabra', 'קַבְרָא', 'קברא', 'qabrā', 'sepulcro; túmulo', 'substantivo', 'Cotidiano e Objetos', '/qavraː/', 'kav-rá', {
    root: 'קבר', gender: 'masculino', source: 'CAL (qbr) · Inscrições judaicas do séc. I · Qumran',
  }),
  entry('shuma', 'שְׁמָא', 'שמא', 'šəmā', 'nome; reputação', 'substantivo', 'Cotidiano e Objetos', '/ʃəmaː/', 'she-má', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šm) · Dn 2:20 · Ed 5:1 · Qumran',
  }),
  entry('zeman', 'זִמְנָא', 'זמנא', 'zimnā', 'tempo determinado; época; vez', 'substantivo', 'Cotidiano e Objetos', '/zimnaː/', 'zim-ná', {
    root: 'זמן', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (zmn) · Dn 2:16 · 7:12',
  }),
  entry('iddana', 'עִדָּנָא', 'עדנא', 'ʿiddānā', 'tempo; estação; período', 'substantivo', 'Cotidiano e Objetos', '/ʕiddaːnaː/', 'id-da-ná', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿdn) · Dn 2:8–9 · 7:25',
  }),
  entry('ata-sign', 'אָתָא', 'אתא', 'ʾātā', 'sinal; prodígio; marca', 'substantivo', 'Cotidiano e Objetos', '/ʔaːtaː/', 'a-tá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾt) · Dn 3:32 · 6:28',
  }),
  entry('temah', 'תִּמְהָא', 'תמהא', 'timhā', 'maravilha; assombro', 'substantivo', 'Cotidiano e Objetos', '/timhaː/', 'tim-há', {
    root: 'תמה', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (tmh) · Dn 3:32 · 6:28',
  }),
  entry('agur', 'אֲגָרָא', 'אגרא', 'ʾăgārā', 'salário; recompensa; paga', 'substantivo', 'Cotidiano e Objetos', '/ʔagaːraː/', 'a-ga-rá', {
    root: 'אגר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾgr) · Sokoloff DJPA',
  }),
  entry('taqribta', 'תַּקְרִיבְתָּא', 'תקריבתא', 'taqrībtā', 'presente; oferenda; tributo', 'substantivo', 'Cotidiano e Objetos', '/taqriːvtaː/', 'tak-riv-tá', {
    root: 'קרב', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qrb) · Sokoloff DJPA',
  }),
  entry('rugza', 'רְגַז', 'רגז', 'rəgaz', 'ira; cólera', 'substantivo', 'Cotidiano e Objetos', '/rəgaz/', 're-gáz', {
    root: 'רגז', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rgz) · Dn 3:13 · Ed 5:12',
  }),
  entry('hedwa', 'חֶדְוְתָא', 'חדותא', 'ḥedwətā', 'alegria; júbilo', 'substantivo', 'Cotidiano e Objetos', '/ħedwətaː/', 'rred-ue-tá', {
    root: 'חדי', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥdwh) · Ed 6:16 · Qumran',
  }),
  entry('tsara', 'צָרְתָא', 'צרתא', 'ṣārtā', 'angústia; aflição; rival', 'substantivo', 'Cotidiano e Objetos', '/sˤaːrtaː/', 'tsar-tá', {
    root: 'צרר', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣrh) · Sokoloff DJPA',
  }),
  entry('dehla', 'דַּחְלְתָא', 'דחלתא', 'daḥlətā', 'temor; reverência; medo', 'substantivo', 'Cotidiano e Objetos', '/daħlətaː/', 'darr-le-tá', {
    root: 'דחל', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dḥl) · Sokoloff DJPA',
  }),
  entry('shiqra', 'שִׁקְרָא', 'שקרא', 'šiqrā', 'mentira; falsidade', 'substantivo', 'Cotidiano e Objetos', '/ʃiqraː/', 'shik-rá', {
    root: 'שקר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šqr) · Sokoloff DJPA',
  }),
  entry('qushta', 'קֻשְׁטָא', 'קשטא', 'qušṭā', 'verdade; retidão; fidelidade', 'substantivo', 'Cotidiano e Objetos', '/quʃtˤaː/', 'kush-tá', {
    root: 'קשט', gender: 'masculino', source: 'CAL (qšṭ) · Dn 2:47 · Qumran (1QapGen)',
  }),
  entry('haimanut', 'הֵימָנוּתָא', 'הימנותא', 'hēmānūtā', 'fé; fidelidade; confiança', 'substantivo', 'Cotidiano e Objetos', '/heːmaːnuːtaː/', 'hê-ma-nu-tá', {
    root: 'אמן', gender: 'feminino', source: 'CAL (hymnw) · Sokoloff DJPA · Targum',
  }),
  entry('tsoma', 'צוֹמָא', 'צומא', 'ṣōmā', 'jejum', 'substantivo', 'Cotidiano e Objetos', '/sˤoːmaː/', 'tsô-má', {
    root: 'צום', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣwm) · Sokoloff DJPA',
  }),
  entry('shir', 'שִׁירָא', 'שירא', 'šīrā', 'cântico; hino', 'substantivo', 'Cotidiano e Objetos', '/ʃiːraː/', 'shi-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šyr) · Sokoloff DJPA',
  }),
  entry('nisba-share', 'חֻלְקָא', 'חלקא', 'ḥulqā', 'parte; porção; herança', 'substantivo', 'Cotidiano e Objetos', '/ħulqaː/', 'rrul-ká', {
    root: 'חלק', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥlq) · Ed 4:16 · Dn 4:12',
  }),

  // === NATUREZA, ANIMAIS, PLANTAS E TEMPO ===
  entry('barqa', 'בַּרְקָא', 'ברקא', 'barqā', 'relâmpago; raio', 'substantivo', 'Natureza e Tempo', '/barqaː/', 'bar-ká', {
    root: 'ברק', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (brq) · Qumran · Sokoloff DJPA',
  }),
  entry('raama', 'רַעְמָא', 'רעמא', 'raʿmā', 'trovão', 'substantivo', 'Natureza e Tempo', '/raʕmaː/', 'ra-má', {
    root: 'רעם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rʿm) · Sokoloff DJPA',
  }),
  entry('ziqa', 'זִיקָא', 'זיקא', 'zīqā', 'vento; ventania; tempestade', 'substantivo', 'Natureza e Tempo', '/ziːqaː/', 'zi-ká', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zyq) · Sokoloff DJPA',
  }),
  entry('talla', 'טַלָּא', 'טלא', 'ṭallā', 'orvalho', 'substantivo', 'Natureza e Tempo', '/tˤallaː/', 'tal-lá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṭl) · Dn 4:12 · 5:21',
  }),
  entry('talga', 'תַּלְגָּא', 'תלגא', 'talgā', 'neve', 'substantivo', 'Natureza e Tempo', '/talgaː/', 'tal-gá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (tlg) · Dn 7:9 · Sokoloff DJPA',
  }),
  entry('barda', 'בַּרְדָּא', 'ברדא', 'bardā', 'granizo; saraiva', 'substantivo', 'Natureza e Tempo', '/bardaː/', 'bar-dá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (brd) · Sokoloff DJPA',
  }),
  entry('galla', 'גַּלָּא', 'גלא', 'gallā', 'onda; vaga do mar', 'substantivo', 'Natureza e Tempo', '/gallaː/', 'gal-lá', {
    root: 'גלל', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gl) · Sokoloff DJPA',
  }),
  entry('hala-sand', 'חָלָא', 'חלא', 'ḥālā', 'areia', 'substantivo', 'Natureza e Tempo', '/ħaːlaː/', 'rra-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥl) · Sokoloff DJPA',
  }),
  entry('apra', 'עַפְרָא', 'עפרא', 'ʿaprā', 'pó; terra solta', 'substantivo', 'Natureza e Tempo', '/ʕafraː/', 'af-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿpr) · Sokoloff DJPA',
  }),
  entry('tulla', 'טִלָּא', 'טלא', 'ṭillā', 'sombra; abrigo', 'substantivo', 'Natureza e Tempo', '/tˤillaː/', 'til-lá', {
    root: 'טלל', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṭll) · Dn 4:9',
  }),
  entry('biqah', 'בִּקְעֲתָא', 'בקעתא', 'biqʿătā', 'vale; planície', 'substantivo', 'Natureza e Tempo', '/biqʕataː/', 'bik-a-tá', {
    root: 'בקע', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (bqʿh) · Dn 3:1 · Qumran',
  }),
  entry('heqla', 'חַקְלָא', 'חקלא', 'ḥaqlā', 'campo; terreno cultivado', 'substantivo', 'Natureza e Tempo', '/ħaqlaː/', 'rrak-lá', {
    gender: 'masculino', source: 'CAL (ḥql) · Papiros séc. I · At 1:19 (Acéldama)',
    note: 'A mesma palavra aparece no topônimo חֲקַל דְּמָא (Acéldama, "campo de sangue").',
  }),
  entry('ginta', 'גִּנְּתָא', 'גנתא', 'ginnətā', 'jardim; horta; pomar', 'substantivo', 'Natureza e Tempo', '/ginnətaː/', 'gin-ne-tá', {
    root: 'גנן', gender: 'feminino', source: 'CAL (gnh) · Qumran · Sokoloff DJPA',
  }),
  entry('wered', 'וַרְדָּא', 'ורדא', 'wardā', 'rosa', 'substantivo', 'Natureza e Tempo', '/wardaː/', 'uar-dá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (wrd) · Sokoloff DJPA',
    note: 'Empréstimo iraniano amplamente documentado no aramaico judaico e siríaco.',
  }),
  entry('arza', 'אַרְזָא', 'ארזא', 'ʾarzā', 'cedro', 'substantivo', 'Natureza e Tempo', '/ʔarzaː/', 'ar-zá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾrz) · Qumran · Sokoloff DJPA',
  }),
  entry('diqla', 'דִּקְלָא', 'דקלא', 'diqlā', 'tamareira; palmeira', 'substantivo', 'Natureza e Tempo', '/diqlaː/', 'dik-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dql) · Qumran · Sokoloff DJPA',
  }),
  entry('qotsa', 'קוֹצָא', 'קוצא', 'qōṣā', 'espinho; sarça', 'substantivo', 'Natureza e Tempo', '/qoːsˤaː/', 'kô-tsá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qwṣ) · Sokoloff DJPA',
  }),
  entry('pirha', 'פִּרְחָא', 'פרחא', 'pirḥā', 'flor; broto', 'substantivo', 'Natureza e Tempo', '/pirħaː/', 'pir-rrá', {
    root: 'פרח', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (prḥ) · Sokoloff DJPA',
  }),
  entry('iba', 'אִבָּא', 'אבא', 'ʾibbā', 'fruto; produção da árvore', 'substantivo', 'Natureza e Tempo', '/ʔibbaː/', 'ib-bá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾb) · Dn 4:9, 11, 18',
  }),
  entry('tarpah', 'טַרְפָּא', 'טרפא', 'ṭarpā', 'folha (de árvore)', 'substantivo', 'Natureza e Tempo', '/tˤarpaː/', 'tar-pá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭrp) · Sokoloff DJPA',
  }),
  entry('sharsha', 'שָׁרְשָׁא', 'שרשא', 'šoršā', 'raiz', 'substantivo', 'Natureza e Tempo', '/ʃorʃaː/', 'shor-shá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šrš) · Dn 4:12, 20',
  }),
  entry('dita', 'דִּתְאָא', 'דתאא', 'ditʾā', 'erva; relva; vegetação', 'substantivo', 'Natureza e Tempo', '/ditʔaː/', 'dit-á', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (dtʾ) · Dn 4:12, 20',
  }),
  entry('anapa', 'עִנְּבָא', 'ענבא', 'ʿinnəbā', 'uva (pl. עִנְּבִין)', 'substantivo', 'Natureza e Tempo', '/ʕinnəvaː/', 'in-ne-vá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿnb) · Qumran · Sokoloff DJPA',
  }),
  entry('rimmon', 'רִמּוֹנָא', 'רמונא', 'rimmōnā', 'romã', 'substantivo', 'Natureza e Tempo', '/rimmoːnaː/', 'rim-mô-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rmwn) · Sokoloff DJPA',
  }),
  entry('hewa', 'חֵיוְתָא', 'חיותא', 'ḥēwətā', 'animal; criatura viva; fera', 'substantivo', 'Natureza e Tempo', '/ħeːwətaː/', 'rrê-ue-tá', {
    root: 'חיי', gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥyh) · Dn 4:9 · 7:3',
  }),
  entry('beira', 'בְּעִירָא', 'בעירא', 'bəʿīrā', 'gado; animal doméstico', 'substantivo', 'Natureza e Tempo', '/bəʕiːraː/', 'be-i-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (bʿyr) · Qumran · Sokoloff DJPA',
  }),
  entry('deba', 'דֵּבָא', 'דבא', 'dēbā', 'lobo', 'substantivo', 'Natureza e Tempo', '/deːvaː/', 'dê-vá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dʾb) · Sokoloff DJPA',
  }),
  entry('dubba', 'דֻּבָּא', 'דבא', 'dubbā', 'urso', 'substantivo', 'Natureza e Tempo', '/dubbaː/', 'dub-bá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (db) · Dn 7:5',
  }),
  entry('namra', 'נַמְרָא', 'נמרא', 'namrā', 'leopardo', 'substantivo', 'Natureza e Tempo', '/namraː/', 'nam-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (nmr) · Dn 7:6',
  }),
  entry('tala-fox', 'תַּעְלָא', 'תעלא', 'taʿlā', 'raposa', 'substantivo', 'Natureza e Tempo', '/taʕlaː/', 'ta-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tʿl) · Sokoloff DJPA',
  }),
  entry('izza', 'עִזָּא', 'עזא', 'ʿizzā', 'cabra', 'substantivo', 'Natureza e Tempo', '/ʕizzaː/', 'iz-zá', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿz) · Ed 6:17 · Sokoloff DJPA',
  }),
  entry('tarnegol', 'תַּרְנְגֹלָא', 'תרנגלא', 'tarnəgōlā', 'galo', 'substantivo', 'Natureza e Tempo', '/tarnəgoːlaː/', 'tar-ne-gô-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (trngwl) · Sokoloff DJPA',
  }),
  entry('nishra', 'נִשְׁרָא', 'נשרא', 'nišrā', 'águia', 'substantivo', 'Natureza e Tempo', '/niʃraː/', 'nish-rá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (nšr) · Dn 7:4 · Qumran',
  }),
  entry('orba', 'עָרְבָא', 'ערבא', 'ʿārbā', 'corvo', 'substantivo', 'Natureza e Tempo', '/ʕaːrvaː/', 'ar-vá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿrb) · Sokoloff DJPA',
  }),
  entry('aqarba', 'עַקְרַבָּא', 'עקרבא', 'ʿaqrabbā', 'escorpião', 'substantivo', 'Natureza e Tempo', '/ʕaqrabbaː/', 'ak-rab-bá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿqrb) · Sokoloff DJPA',
  }),
  entry('qamtsa', 'קַמְצָא', 'קמצא', 'qamṣā', 'gafanhoto', 'substantivo', 'Natureza e Tempo', '/qamsˤaː/', 'kam-tsá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qmṣ) · Sokoloff DJPA',
  }),
  entry('debora', 'דְּבוֹרְתָא', 'דבורתא', 'dəbōrtā', 'abelha', 'substantivo', 'Natureza e Tempo', '/dəvoːrtaː/', 'de-vôr-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dbwrh) · Sokoloff DJPA',
  }),
  entry('etmol', 'אֶתְמָל', 'אתמל', 'ʾetmāl', 'ontem', 'advérbio', 'Natureza e Tempo', '/ʔetmaːl/', 'et-mál', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾtml) · Sokoloff DJPA',
  }),
  entry('mehar', 'מְחַר', 'מחר', 'məḥar', 'amanhã', 'advérbio', 'Natureza e Tempo', '/məħar/', 'me-rrár', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mḥr) · Sokoloff DJPA',
  }),
  entry('qayta', 'קַיְטָא', 'קיטא', 'qayṭā', 'verão; tempo da colheita', 'substantivo', 'Natureza e Tempo', '/qajtˤaː/', 'kai-tá', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (qyṭ) · Dn 2:35 · Sokoloff DJPA',
  }),
  entry('sitwa', 'סִתְוָא', 'סתוא', 'sitwā', 'inverno; estação das chuvas', 'substantivo', 'Natureza e Tempo', '/sitwaː/', 'sit-uá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (stw) · Sokoloff DJPA',
  }),
  entry('nisan', 'נִיסָן', 'ניסן', 'Nīsān', 'Nisã (primeiro mês do calendário bíblico)', 'nome próprio', 'Natureza e Tempo', '/niːsaːn/', 'ni-sán', {
    gender: 'masculino', source: 'CAL · Calendário aramaico-judaico · Qumran',
  }),
  entry('tishri', 'תִּשְׁרִי', 'תשרי', 'Tišrī', 'Tishri (sétimo mês; ano novo civil)', 'nome próprio', 'Natureza e Tempo', '/tiʃriː/', 'tish-rí', {
    gender: 'masculino', source: 'CAL · Calendário aramaico-judaico · JPA',
  }),
  entry('adar', 'אֲדָר', 'אדר', 'ʾĂdār', 'Adar (décimo segundo mês)', 'nome próprio', 'Natureza e Tempo', '/ʔadaːr/', 'a-dár', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL · Ed 6:15',
  }),
  entry('tehom', 'תְּהוֹמָא', 'תהומא', 'təhōmā', 'abismo; profundeza do mar', 'substantivo', 'Natureza e Tempo', '/təhoːmaː/', 'te-hô-má', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (thwm) · Qumran · Sokoloff DJPA',
  }),

  // === VERBOS ESSENCIAIS (Bíblico, Qumran, JPA) ===
  entry('abad', 'עֲבַד', 'עבד', 'ʿăbad', 'fazer; agir; realizar', 'verbo', 'Verbos Essenciais', '/ʕavad/', 'a-vád', {
    root: 'עבד', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿbd) · Dn 3:1 · Ed 6:13 · Qumran',
  }),
  entry('azal-wait', 'סְבַר', 'סבר', 'səbar', 'pensar; supor; esperar', 'verbo', 'Verbos Essenciais', '/səvar/', 'se-vár', {
    root: 'סבר', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (sbr) · Dn 7:25 · Sokoloff DJPA',
  }),
  entry('shebah', 'שַׁבַּח', 'שבח', 'šabbaḥ', 'louvar; glorificar (Pa‘el)', 'verbo', 'Verbos Essenciais', '/ʃabbaħ/', 'shab-bárr', {
    root: 'שבח', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šbḥ) · Dn 2:23 · 4:34',
  }),
  entry('berak', 'בָּרֵךְ', 'ברך', 'bārēk', 'abençoar; bendizer (Pa‘el)', 'verbo', 'Verbos Essenciais', '/baːreːx/', 'ba-rêkh', {
    root: 'ברך', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (brk) · Dn 2:19 · Qumran',
  }),
  entry('shaq', 'נְשַׁק', 'נשק', 'nəšaq', 'beijar', 'verbo', 'Verbos Essenciais', '/nəʃaq/', 'ne-shák', {
    root: 'נשק', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (nšq) · Sokoloff DJPA',
  }),
  entry('beka', 'בְּכָא', 'בכא', 'bəkā', 'chorar; lamentar', 'verbo', 'Verbos Essenciais', '/bəxaː/', 'be-khá', {
    root: 'בכי', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (bky) · Qumran · Sokoloff DJPA',
  }),
  entry('gahak', 'גְּחַךְ', 'גחך', 'gəḥak', 'rir; sorrir; zombar', 'verbo', 'Verbos Essenciais', '/gəħax/', 'ge-rrákh', {
    root: 'גחך', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gḥk) · Sokoloff DJPA',
  }),
  entry('hadi-rejoice', 'חֲדִי', 'חדי', 'ḥădī', 'alegrar-se; regozijar-se', 'verbo', 'Verbos Essenciais', '/ħadiː/', 'rra-dí', {
    root: 'חדי', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥdy) · Qumran · Sokoloff DJPA',
  }),
  entry('rgez', 'רְגַז', 'רגז', 'rəgaz', 'irar-se; indignar-se', 'verbo', 'Verbos Essenciais', '/rəgaz/', 're-gáz', {
    root: 'רגז', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (rgz) · Dn 2:12 · Sokoloff DJPA',
  }),
  entry('rehat', 'רְהַט', 'רהט', 'rəhaṭ', 'correr; apressar-se', 'verbo', 'Verbos Essenciais', '/rəhatˤ/', 're-hát', {
    root: 'רהט', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rhṭ) · Qumran · Sokoloff DJPA',
  }),
  entry('hallek', 'הַלֵּךְ', 'הלך', 'hallēk', 'caminhar; andar (Pa‘el)', 'verbo', 'Verbos Essenciais', '/halleːx/', 'hal-lêkh', {
    root: 'הלך', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (hlk) · Dn 3:25 · 4:26',
  }),
  entry('qereb', 'קְרֵב', 'קרב', 'qərēb', 'aproximar-se; achegar-se', 'verbo', 'Verbos Essenciais', '/qəreːv/', 'ke-rêv', {
    root: 'קרב', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (qrb) · Dn 3:26 · 6:21',
  }),
  entry('rehaq', 'רְחֵק', 'רחק', 'rəḥēq', 'afastar-se; ficar longe', 'verbo', 'Verbos Essenciais', '/rəħeːq/', 're-rrêk', {
    root: 'רחק', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rḥq) · Qumran · Sokoloff DJPA',
  }),
  entry('shera-dwell', 'שְׁרָא', 'שרא', 'šərā', 'habitar; soltar; começar', 'verbo', 'Verbos Essenciais', '/ʃəraː/', 'she-rá', {
    root: 'שרי', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šry) · Dn 2:22 · 3:25 · 5:16',
  }),
  entry('asar', 'אֲסַר', 'אסר', 'ʾăsar', 'atar; prender; amarrar', 'verbo', 'Verbos Essenciais', '/ʔasar/', 'a-sár', {
    root: 'אסר', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾsr) · Dn 3:20 · Sokoloff DJPA',
  }),
  entry('shazeb', 'שֵׁיזִב', 'שיזב', 'šēzib', 'libertar; livrar; salvar', 'verbo', 'Verbos Essenciais', '/ʃeːziv/', 'shê-zív', {
    root: 'שזב', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (šzb) · Dn 3:15, 28 · 6:17',
    note: 'Verbo causativo em Šaf‘el, típico do aramaico imperial/bíblico.',
  }),
  entry('salleq', 'סַלֵּק', 'סלק', 'sallēq', 'retirar; remover (Pa‘el)', 'verbo', 'Verbos Essenciais', '/salleːq/', 'sal-lêk', {
    root: 'סלק', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (slq) · Sokoloff DJPA',
  }),
  entry('haza-behold-show', 'חַוִּי', 'חוי', 'ḥawwī', 'mostrar; anunciar; declarar (Pa‘el)', 'verbo', 'Verbos Essenciais', '/ħawwiː/', 'rrau-uí', {
    root: 'חוי', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥwy) · Dn 2:4, 6 · Qumran',
  }),
  entry('gela', 'גְּלָא', 'גלא', 'gəlā', 'revelar; descobrir; exilar', 'verbo', 'Verbos Essenciais', '/gəlaː/', 'ge-lá', {
    root: 'גלי', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gly) · Dn 2:19, 22, 28',
  }),
  entry('satar-hide', 'טְמַר', 'טמר', 'ṭəmar', 'esconder; ocultar', 'verbo', 'Verbos Essenciais', '/tˤəmar/', 'te-már', {
    root: 'טמר', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭmr) · Qumran · Sokoloff DJPA',
  }),
  entry('alep-teach', 'אַלֵּף', 'אלף', 'ʾallēp', 'ensinar; instruir (Pa‘el)', 'verbo', 'Verbos Essenciais', '/ʔalleːf/', 'al-lêf', {
    root: 'אלף', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾlp) · Sokoloff DJPA',
  }),
  entry('dekar', 'דְּכַר', 'דכר', 'dəkar', 'lembrar-se; recordar', 'verbo', 'Verbos Essenciais', '/dəxar/', 'de-khár', {
    root: 'דכר', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dkr) · Qumran · Sokoloff DJPA',
  }),
  entry('nesha-forget', 'נְשָׁא', 'נשא', 'nəšā', 'esquecer', 'verbo', 'Verbos Essenciais', '/nəʃaː/', 'ne-shá', {
    root: 'נשי', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (nšy) · Sokoloff DJPA',
  }),
  entry('dehaq', 'טְעָא', 'טעא', 'ṭəʿā', 'errar; extraviar-se; enganar-se', 'verbo', 'Verbos Essenciais', '/tˤəʕaː/', 'te-á', {
    root: 'טעי', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭʿy) · Sokoloff DJPA',
  }),
  entry('neba', 'נְבָא', 'נבא', 'nəbā', 'profetizar (Hitpa‘el: אִתְנַבִּי)', 'verbo', 'Verbos Essenciais', '/ʔitnabbiː/', 'it-nab-bí', {
    root: 'נבא', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (nbʾ) · Ed 5:1 · Sokoloff DJPA',
  }),
  entry('dan-judge', 'דָּן', 'דן', 'dān', 'julgar; fazer justiça', 'verbo', 'Verbos Essenciais', '/daːn/', 'dán', {
    root: 'דין', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dyn) · Sokoloff DJPA',
  }),
  entry('sehed', 'סְהֵד', 'סהד', 'səhēd', 'testemunhar; dar testemunho', 'verbo', 'Verbos Essenciais', '/səheːd/', 'se-hêd', {
    root: 'סהד', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (shd) · Qumran · Sokoloff DJPA',
  }),
  entry('sheba-swear', 'שְׁבַע', 'שבע', 'šəbaʿ', 'jurar (usado em Itpe‘el: אִשְׁתְּבַע)', 'verbo', 'Verbos Essenciais', '/ʃəvaʕ/', 'she-vá', {
    root: 'שבע', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šbʿ) · Sokoloff DJPA',
  }),
  entry('tebar', 'תְּבַר', 'תבר', 'təbar', 'quebrar; despedaçar', 'verbo', 'Verbos Essenciais', '/təvar/', 'te-vár', {
    root: 'תבר', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (tbr) · Dn 2:42 · Sokoloff DJPA',
  }),
  entry('pelag', 'פְּלַג', 'פלג', 'pəlag', 'dividir; repartir', 'verbo', 'Verbos Essenciais', '/pəlag/', 'pe-lág', {
    root: 'פלג', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (plg) · Dn 2:41 · Sokoloff DJPA',
  }),
  entry('kanash', 'כְּנַשׁ', 'כנש', 'kənaš', 'reunir; ajuntar; congregar', 'verbo', 'Verbos Essenciais', '/kənaʃ/', 'ke-násh', {
    root: 'כנש', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (knš) · Dn 3:2–3 · Sokoloff DJPA',
  }),
  entry('baddar', 'בַּדַּר', 'בדר', 'baddar', 'espalhar; dispersar (Pa‘el)', 'verbo', 'Verbos Essenciais', '/baddar/', 'bad-dár', {
    root: 'בדר', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (bdr) · Dn 4:11 · Sokoloff DJPA',
  }),
  entry('shepa', 'שְׁפַךְ', 'שפך', 'šəpak', 'derramar; verter', 'verbo', 'Verbos Essenciais', '/ʃəfax/', 'she-fákh', {
    root: 'שפך', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (špk) · Sokoloff DJPA',
  }),
  entry('seva', 'צְבַע', 'צבע', 'ṣəbaʿ', 'molhar; banhar; tingir', 'verbo', 'Verbos Essenciais', '/sˤəvaʕ/', 'tse-vá', {
    root: 'צבע', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ṣbʿ) · Dn 4:12, 20',
  }),
  entry('tavel', 'טְבַל', 'טבל', 'ṭəbal', 'mergulhar; imergir', 'verbo', 'Verbos Essenciais', '/tˤəval/', 'te-vál', {
    root: 'טבל', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭbl) · Sokoloff DJPA',
  }),
  entry('shetap', 'שְׁטַף', 'שטף', 'šəṭap', 'lavar; enxaguar', 'verbo', 'Verbos Essenciais', '/ʃətˤaf/', 'she-táf', {
    root: 'שטף', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šṭp) · Sokoloff DJPA',
  }),
  entry('zaben-sell', 'זַבֵּן', 'זבן', 'zabbēn', 'vender (Pa‘el; difere de זְבַן "comprar")', 'verbo', 'Verbos Essenciais', '/zabbeːn/', 'zab-bên', {
    root: 'זבן', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zbn) · Sokoloff DJPA',
  }),
  entry('pela', 'פְּלַח', 'פלח', 'pəlaḥ', 'servir; trabalhar; cultuar', 'verbo', 'Verbos Essenciais', '/pəlaħ/', 'pe-lárr', {
    root: 'פלח', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (plḥ) · Dn 3:12 · 7:14 · Qumran',
  }),
  entry('lebas', 'לְבֵשׁ', 'לבש', 'ləbēš', 'vestir; pôr roupa', 'verbo', 'Verbos Essenciais', '/ləveːʃ/', 'le-vêsh', {
    root: 'לבש', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (lbš) · Dn 5:7 · Sokoloff DJPA',
  }),
  entry('tsum', 'צָם', 'צם', 'ṣām', 'jejuar', 'verbo', 'Verbos Essenciais', '/sˤaːm/', 'tsám', {
    root: 'צום', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣwm) · Sokoloff DJPA',
  }),
  entry('zerah-shine', 'זְרַח', 'זרח', 'zəraḥ', 'brilhar; nascer (o sol)', 'verbo', 'Verbos Essenciais', '/zəraħ/', 'ze-rárr', {
    root: 'זרח', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zrḥ) · Sokoloff DJPA',
  }),
  entry('yaqed', 'יְקַד', 'יקד', 'yəqad', 'arder; queimar', 'verbo', 'Verbos Essenciais', '/jəqad/', 'ie-kád', {
    root: 'יקד', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (yqd) · Dn 3:6, 20',
  }),
  entry('shetaq', 'שְׁתַק', 'שתק', 'šətaq', 'calar-se; ficar em silêncio', 'verbo', 'Verbos Essenciais', '/ʃətaq/', 'she-ták', {
    root: 'שתק', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (štq) · Sokoloff DJPA',
  }),
  entry('ara-happen', 'אֲרַע', 'ארע', 'ʾăraʿ', 'acontecer; sobrevir; encontrar', 'verbo', 'Verbos Essenciais', '/ʔaraʕ/', 'a-rá', {
    root: 'ארע', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾrʿ) · Sokoloff DJPA',
  }),
  entry('peras-spread', 'פְּרַס', 'פרס', 'pəras', 'estender; dividir; partir o pão', 'verbo', 'Verbos Essenciais', '/pəras/', 'pe-rás', {
    root: 'פרס', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (prs) · Dn 5:28 · Sokoloff DJPA',
  }),
  entry('tsena', 'צְנַע', 'צנע', 'ṣənaʿ', 'guardar com cuidado; ocultar', 'verbo', 'Verbos Essenciais', '/sˤənaʕ/', 'tse-ná', {
    root: 'צנע', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣnʿ) · Sokoloff DJPA',
  }),
  entry('semek', 'סְמַךְ', 'סמך', 'səmak', 'apoiar; reclinar-se; ordenar', 'verbo', 'Verbos Essenciais', '/səmax/', 'se-mákh', {
    root: 'סמך', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (smk) · Sokoloff DJPA',
  }),
  entry('qetab', 'קְטַף', 'קטף', 'qəṭap', 'colher frutos; arrancar', 'verbo', 'Verbos Essenciais', '/qətˤaf/', 'ke-táf', {
    root: 'קטף', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qṭp) · Sokoloff DJPA',
  }),
  entry('sheqal', 'שְׁקַל', 'שקל', 'šəqal', 'tomar; levantar; carregar', 'verbo', 'Verbos Essenciais', '/ʃəqal/', 'she-kál', {
    root: 'שקל', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šql) · Sokoloff DJPA',
  }),
  entry('tala-hang', 'תְּלָא', 'תלא', 'təlā', 'pendurar; suspender', 'verbo', 'Verbos Essenciais', '/təlaː/', 'te-lá', {
    root: 'תלי', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tly) · Sokoloff DJPA',
  }),
  entry('zega', 'סְגִי', 'סגי', 'səgī', 'crescer; multiplicar-se; bastar', 'verbo', 'Verbos Essenciais', '/səgiː/', 'se-gí', {
    root: 'סגי', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (sgy) · Dn 3:31 · 6:26',
  }),

  // === ADJETIVOS ===
  entry('hiwwar', 'חִוָּר', 'חור', 'ḥiwwār', 'branco', 'adjetivo', 'Adjetivos', '/ħiwwaːr/', 'rriu-uár', {
    root: 'חור', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥwr) · Dn 7:9 · Sokoloff DJPA',
  }),
  entry('ukkam', 'אֻכָּם', 'אכם', 'ʾukkām', 'preto; escuro', 'adjetivo', 'Adjetivos', '/ʔukkaːm/', 'uk-kám', {
    root: 'אכם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾkm) · Sokoloff DJPA',
  }),
  entry('summaq', 'סֻמָּק', 'סמק', 'summāq', 'vermelho; ruborizado', 'adjetivo', 'Adjetivos', '/summaːq/', 'sum-mák', {
    root: 'סמק', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (smq) · Sokoloff DJPA',
  }),
  entry('yaroq', 'יָרוֹק', 'ירוק', 'yārōq', 'verde; amarelado', 'adjetivo', 'Adjetivos', '/jaːroːq/', 'ia-rôk', {
    root: 'ירק', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (yrq) · Sokoloff DJPA',
  }),
  entry('arrik', 'אַרִּיךְ', 'אריך', 'ʾarrīk', 'comprido; longo; tardio', 'adjetivo', 'Adjetivos', '/ʔarriːx/', 'ar-ríkh', {
    root: 'ארך', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾrk) · Sokoloff DJPA',
  }),
  entry('qatsir', 'קַצִּיר', 'קציר', 'qaṣṣīr', 'curto; breve', 'adjetivo', 'Adjetivos', '/qasˤsˤiːr/', 'kat-tsír', {
    root: 'קצר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qṣr) · Sokoloff DJPA',
  }),
  entry('pate', 'פְּתֵי', 'פתי', 'pətē', 'largo; amplo', 'adjetivo', 'Adjetivos', '/pəteː/', 'pe-tê', {
    root: 'פתי', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (pty) · Dn 3:1 · Ed 6:3',
  }),
  entry('yaqqir', 'יַקִּיר', 'יקיר', 'yaqqīr', 'pesado; difícil; precioso; honrado', 'adjetivo', 'Adjetivos', '/jaqqiːr/', 'iak-kír', {
    root: 'יקר', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (yqr) · Dn 2:11 · Ed 4:10',
  }),
  entry('qallil', 'קַלִּיל', 'קליל', 'qallīl', 'leve; rápido; fácil', 'adjetivo', 'Adjetivos', '/qalliːl/', 'kal-líl', {
    root: 'קלל', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qll) · Sokoloff DJPA',
  }),
  entry('hamim', 'חַמִּים', 'חמים', 'ḥammīm', 'quente; caloroso', 'adjetivo', 'Adjetivos', '/ħammiːm/', 'rram-mím', {
    root: 'חמם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥmm) · Sokoloff DJPA',
  }),
  entry('qarir', 'קַרִּיר', 'קריר', 'qarrīr', 'frio; fresco', 'adjetivo', 'Adjetivos', '/qarriːr/', 'kar-rír', {
    root: 'קרר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qrr) · Sokoloff DJPA',
  }),
  entry('yabish', 'יַבִּישׁ', 'יביש', 'yabbīš', 'seco; árido', 'adjetivo', 'Adjetivos', '/jabbiːʃ/', 'iab-bísh', {
    root: 'יבש', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ybš) · Sokoloff DJPA',
  }),
  entry('ratib', 'רְטִיב', 'רטיב', 'rəṭīb', 'úmido; molhado; verdejante', 'adjetivo', 'Adjetivos', '/rətˤiːv/', 're-tív', {
    root: 'רטב', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rṭb) · Sokoloff DJPA',
  }),
  entry('hali', 'חֲלִי', 'חלי', 'ḥălī', 'doce', 'adjetivo', 'Adjetivos', '/ħaliː/', 'rra-lí', {
    root: 'חלי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥly) · Sokoloff DJPA',
  }),
  entry('marir', 'מָרִיר', 'מריר', 'mārīr', 'amargo', 'adjetivo', 'Adjetivos', '/maːriːr/', 'ma-rír', {
    root: 'מרר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mrr) · Sokoloff DJPA',
  }),
  entry('dakhin', 'דְּכֵי', 'דכי', 'dəkē', 'puro; limpo', 'adjetivo', 'Adjetivos', '/dəxeː/', 'de-khê', {
    root: 'דכי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dky) · Qumran · Sokoloff DJPA',
  }),
  entry('tame', 'טָמֵא', 'טמא', 'ṭāmē', 'impuro (ritualmente)', 'adjetivo', 'Adjetivos', '/tˤaːmeː/', 'ta-mê', {
    root: 'טמא', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṭmʾ) · Sokoloff DJPA',
  }),
  entry('samia', 'סְמֵי', 'סמי', 'səmē', 'cego', 'adjetivo', 'Adjetivos', '/səmeː/', 'se-mê', {
    root: 'סמי', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (smy) · Sokoloff DJPA',
  }),
  entry('harish', 'חֲרִישׁ', 'חריש', 'ḥărīš', 'surdo', 'adjetivo', 'Adjetivos', '/ħariːʃ/', 'rra-rísh', {
    root: 'חרש', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥrš) · Sokoloff DJPA',
  }),
  entry('illem', 'אִלֵּם', 'אלם', 'ʾillēm', 'mudo', 'adjetivo', 'Adjetivos', '/ʔilleːm/', 'il-lêm', {
    root: 'אלם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾlm) · Sokoloff DJPA',
  }),
  entry('hagir', 'חֲגִיר', 'חגיר', 'ḥăgīr', 'manco; coxo', 'adjetivo', 'Adjetivos', '/ħagiːr/', 'rra-gír', {
    root: 'חגר', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥgr) · Sokoloff DJPA',
  }),
  entry('yatzib', 'יַצִּיב', 'יציב', 'yaṣṣīb', 'certo; verdadeiro; firme', 'adjetivo', 'Adjetivos', '/jasˤsˤiːv/', 'iat-tsív', {
    root: 'יצב', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (yṣb) · Dn 2:8 · 3:24 · 6:13',
  }),
  entry('meheman', 'מְהֵימַן', 'מהימן', 'məhēman', 'fiel; confiável; fidedigno', 'adjetivo', 'Adjetivos', '/məheːman/', 'me-hê-mán', {
    root: 'אמן', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾmn) · Dn 2:45 · 6:5',
  }),
  entry('zehir', 'זְהִיר', 'זהיר', 'zəhīr', 'prudente; cauteloso; avisado', 'adjetivo', 'Adjetivos', '/zəhiːr/', 'ze-hír', {
    root: 'זהר', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (zhr) · Ed 4:22',
  }),
  entry('shakla-full', 'שְׁלֵם', 'שלם', 'šəlēm', 'completo; íntegro; concluído', 'adjetivo', 'Adjetivos', '/ʃəleːm/', 'she-lêm', {
    root: 'שלם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šlm) · Qumran · Sokoloff DJPA',
  }),
  entry('sereq', 'רֵיק', 'ריק', 'rēq', 'vazio; vão', 'adjetivo', 'Adjetivos', '/reːq/', 'rêk', {
    root: 'ריק', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ryq) · Sokoloff DJPA',
    note: 'Cognato direto de רֵיקָא (Raqa, "vazio/tolo", Mt 5:22).',
  }),
  entry('pashit', 'פָּשִׁיט', 'פשיט', 'pāšīṭ', 'simples; plano; estendido', 'adjetivo', 'Adjetivos', '/paːʃiːtˤ/', 'pa-shít', {
    root: 'פשט', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (pšṭ) · Sokoloff DJPA',
  }),
  entry('illay', 'עִלָּאי', 'עלאי', 'ʿillāy', 'Altíssimo; supremo; superior', 'adjetivo', 'Adjetivos', '/ʕillaːj/', 'il-lái', {
    root: 'עלי', gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿly) · Dn 3:26 · 7:18 · Qumran',
    note: 'Título divino central em Daniel e nos manuscritos de Qumran (אֱלָהָא עִלָּאָה).',
  }),

  // === PRONOMES, ADVÉRBIOS, CONJUNÇÕES E PREPOSIÇÕES ===
  entry('annah-where', 'אָן', 'אן', 'ʾān', 'onde? para onde?', 'advérbio', 'Pronomes e Partículas', '/ʔaːn/', 'án', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾn) · Sokoloff DJPA',
  }),
  entry('ematay', 'אֵימַתַי', 'אימתי', 'ʾēmatay', 'quando?', 'advérbio', 'Pronomes e Partículas', '/ʔeːmataj/', 'ê-ma-tái', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾymty) · Sokoloff DJPA',
  }),
  entry('heykden', 'הֵיכְדֵין', 'היכדין', 'hēkdēn', 'como? de que modo?', 'advérbio', 'Pronomes e Partículas', '/heːxdeːn/', 'hêkh-dên', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (hykdyn) · Sokoloff DJPA',
  }),
  entry('beram', 'בְּרַם', 'ברם', 'bəram', 'contudo; porém; mas; certamente', 'partícula', 'Pronomes e Partículas', '/bəram/', 'be-rám', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (brm) · Dn 2:28 · 4:12',
  }),
  entry('ken-thus', 'כֵּן', 'כן', 'kēn', 'assim; desse modo', 'advérbio', 'Pronomes e Partículas', '/keːn/', 'kên', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (kn) · Dn 2:24 · Ed 5:11',
  }),
  entry('edayin', 'אֱדַיִן', 'אדין', 'ʾĕdayin', 'então; naquele momento', 'advérbio', 'Pronomes e Partículas', '/ʔedajin/', 'e-da-yín', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾdyn) · Dn 2:14 · Ed 4:9',
  }),
  entry('ad-until', 'עַד', 'עד', 'ʿad', 'até; enquanto', 'preposição', 'Pronomes e Partículas', '/ʕad/', 'ád', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿd) · Dn 2:9 · Qumran',
  }),
  entry('lewat', 'לְוָת', 'לות', 'ləwāt', 'junto a; para junto de; com', 'preposição', 'Pronomes e Partículas', '/ləwaːt/', 'le-uát', {
    gender: 'invariável', source: 'CAL (lwt) · Qumran · Sokoloff DJPA',
  }),
  entry('geba', 'גּוֹ', 'גו', 'gō', 'dentro de; em meio a', 'preposição', 'Pronomes e Partículas', '/goː/', 'gô', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (gw) · Dn 3:6 · Ed 4:15',
  }),
  entry('bara-outside', 'בָּרָא', 'ברא', 'bārā', 'fora; para fora (adv.)', 'advérbio', 'Pronomes e Partículas', '/baːraː/', 'ba-rá', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (br) · Dn 4:12 · Sokoloff DJPA',
  }),
  entry('leel', 'לְעֵלָּא', 'לעלא', 'ləʿēllā', 'acima; em cima; para o alto', 'advérbio', 'Pronomes e Partículas', '/ləʕeːllaː/', 'le-êl-lá', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿl) · Dn 6:3 · Sokoloff DJPA',
  }),
  entry('leraa', 'לְרַע', 'לרע', 'ləraʿ', 'abaixo; embaixo; para baixo', 'advérbio', 'Pronomes e Partículas', '/ləraʕ/', 'le-rá', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾrʿ) · Dn 2:39 · Qumran',
  }),
  entry('wadday', 'וַדַּאי', 'ודאי', 'wadday', 'certamente; com certeza; de fato', 'advérbio', 'Pronomes e Partículas', '/waddaj/', 'uad-dái', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (wdy) · Sokoloff DJPA',
  }),
  entry('af-also', 'אַף', 'אף', 'ʾap', 'também; ainda; até mesmo', 'partícula', 'Pronomes e Partículas', '/ʔaf/', 'áf', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾp) · Dn 6:23 · Qumran',
  }),
  entry('lā-hēn', 'לָהֵן', 'להן', 'lāhēn', 'senão; exceto; portanto', 'partícula', 'Pronomes e Partículas', '/laːheːn/', 'la-hên', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (lhn) · Dn 2:6, 9 · Ed 5:12',
  }),
  entry('kema', 'כְּמָא', 'כמא', 'kəmā', 'como; quanto; de acordo com', 'partícula', 'Pronomes e Partículas', '/kəmaː/', 'ke-má', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kmh) · Qumran · Sokoloff DJPA',
  }),
  entry('begīn', 'בְּגִין', 'בגין', 'bəgīn', 'por causa de; porque; a fim de', 'preposição', 'Pronomes e Partículas', '/bəgiːn/', 'be-gín', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (bgyn) · Sokoloff DJPA',
  }),
  entry('lehod', 'לְחוֹד', 'לחוד', 'ləḥōd', 'somente; sozinho; à parte', 'advérbio', 'Pronomes e Partículas', '/ləħoːd/', 'le-rrôd', {
    root: 'חד', gender: 'invariável', source: 'CAL (lḥwd) · Qumran · Sokoloff DJPA',
  }),
  entry('yattir', 'יַתִּיר', 'יתיר', 'yattīr', 'muito; em excesso; extremamente', 'advérbio', 'Pronomes e Partículas', '/jattiːr/', 'iat-tír', {
    root: 'יתר', gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ytr) · Dn 2:31 · 3:22',
  }),
  entry('dilleh', 'דִּילֵהּ', 'דילה', 'dīlēh', 'dele (possessivo independente)', 'pronome', 'Pronomes e Partículas', '/diːleːh/', 'di-lêh', {
    gender: 'masculino', source: 'CAL (dyl) · Papiros séc. I · Sokoloff DJPA',
    forms: [
      { label: 'Meu', aramaicPointed: 'דִּילִי', aramaicUnpointed: 'דילי', transliteration: 'dīlī' },
      { label: 'Teu (masc.)', aramaicPointed: 'דִּילָךְ', aramaicUnpointed: 'דילך', transliteration: 'dīlāk' },
    ],
  }),
  entry('illey', 'אִלֵּין', 'אלין', 'ʾillēn', 'estes; estas (demonstrativo plural)', 'pronome', 'Pronomes e Partículas', '/ʔilleːn/', 'il-lên', {
    gender: 'comum', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾlyn) · Dn 2:44 · Qumran',
  }),
  entry('diken', 'דְּכֵן', 'דכן', 'dəkēn', 'esse; este; aquele (demonstrativo)', 'pronome', 'Pronomes e Partículas', '/dəxeːn/', 'de-khên', {
    gender: 'comum', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (dkn) · Dn 2:31 · 7:20',
  }),
  entry('al-not', 'אַל', 'אל', 'ʾal', 'não! (negação de ordem / proibição)', 'partícula', 'Pronomes e Partículas', '/ʔal/', 'ál', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾl) · Dn 2:24 · 4:16',
  }),
  entry('tedira', 'תְּדִירָא', 'תדירא', 'tədīrā', 'continuamente; constantemente', 'advérbio', 'Pronomes e Partículas', '/tədiːraː/', 'te-di-rá', {
    root: 'דור', gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (tdyr) · Dn 6:17, 21',
  }),
  entry('asparna', 'אָסְפַּרְנָא', 'אספרנא', 'ʾāsparnā', 'diligentemente; prontamente; exatamente', 'advérbio', 'Pronomes e Partículas', '/ʔaːsparnaː/', 'as-par-ná', {
    gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾsprn) · Ed 5:8 · 6:8',
  }),
  entry('lealam', 'לְעָלְמִין', 'לעלמין', 'ləʿālmīn', 'para sempre; eternamente', 'advérbio', 'Pronomes e Partículas', '/ləʕaːlmiːn/', 'le-al-mín', {
    root: 'עלם', gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʿlm) · Dn 2:4, 44 · Qumran',
  }),

  // === EXPRESSÕES, TÍTULOS E TOPÔNIMOS DOS EVANGELHOS ===
  entry('beelzebul', 'בְּעַל זְבוּב', 'בעל זבוב', 'bəʿal-zəbūb', 'Belzebu ("senhor das moscas / morada")', 'nome próprio', 'Expressões dos Evangelhos', '/bəʕal zəvuːv/', 'be-al ze-vúv', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 3:22 · Mt 12:24 · 2Rs 1:2',
    note: 'Atestado no grego Βεελζεβούλ; a segunda parte pode associar-se tanto a זְבוּב ("mosca") quanto a זְבוּל ("morada/exaltação").',
  }),
  entry('boanerges', 'בְּנֵי רְגַשׁ', 'בני רגש', 'bənē rəgaš', 'Boanerges ("filhos do trovão")', 'expressão', 'Expressões dos Evangelhos', '/bəneː rəgaʃ/', 'be-nê re-gásh', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 3:17 (grego Βοανηργές)',
    note: 'Sobrenome aramaico dado a Tiago e João; a forma exata por trás do grego é debatida entre os filólogos.',
  }),
  entry('bet-hesda', 'בֵּית חֶסְדָּא', 'בית חסדא', 'bēt ḥesdā', 'Betesda ("casa de misericórdia")', 'nome próprio', 'Expressões dos Evangelhos', '/beːt ħesdaː/', 'bêt rres-dá', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Jo 5:2 · 3Q15 (Rolo de Cobre)',
    note: 'Tanque em Jerusalém cujo nome aramaico reflete o conceito de graça/misericórdia.',
  }),
  entry('bet-lehem', 'בֵּית לְחֵם', 'בית לחם', 'bēt ləḥēm', 'Belém ("casa do pão")', 'nome próprio', 'Expressões dos Evangelhos', '/beːt ləħeːm/', 'bêt le-rrêm', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I d.C.', source: 'Mt 2:1 · Lc 2:4 · topônimo judaico',
    note: 'Em aramaico לְחֵם/לַחְמָא significa pão; em hebraico antigo há paralelos com alimentação.',
  }),
  entry('bet-anya', 'בֵּית עַנְיָא', 'בית עניא', 'bēt ʿanyā', 'Betânia ("casa dos pobres / aflitos / tâmaras")', 'nome próprio', 'Expressões dos Evangelhos', '/beːt ʕanjaː/', 'bêt a-niá', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 11:1 · Jo 11:1 (grego Βηθανία)',
  }),
  entry('bet-page', 'בֵּית פַּגֵּי', 'בית פגי', 'bēt paggē', 'Betfagé ("casa dos figos verdes")', 'nome próprio', 'Expressões dos Evangelhos', '/beːt paggeː/', 'bêt pag-gê', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 11:1 · Mt 21:1 · Mishná',
  }),
  entry('kafar-nahum', 'כְּפַר נַחוּם', 'כפר נחום', 'kəpar naḥūm', 'Cafarnaum ("aldeia de Naum")', 'nome próprio', 'Expressões dos Evangelhos', '/kəfar naħuːm/', 'ke-fár na-rrúm', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I d.C.', source: 'Mc 1:21 · arqueologia da Galileia',
  }),
  entry('natzaret', 'נָצְרַת', 'נצרת', 'nāṣərat', 'Nazaré (vila da Galileia)', 'nome próprio', 'Expressões dos Evangelhos', '/naːsˤərat/', 'nats-rát', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I d.C.', source: 'Mt 2:23 · Inscrição de Cesareia (séc. III–IV)',
  }),
  entry('bar-abba', 'בַּר אַבָּא', 'בר אבא', 'bar ʾabbā', 'Barrabás ("filho do pai")', 'nome próprio', 'Expressões dos Evangelhos', '/bar ʔabbaː/', 'bar ab-bá', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 15:7 · Mt 27:16 (grego Βαραββᾶς)',
  }),
  entry('bar-tolmay', 'בַּר תּוֹלְמַי', 'בר תולמי', 'bar tōlmay', 'Bartolomeu ("filho de Talmai")', 'nome próprio', 'Expressões dos Evangelhos', '/bar toːlmaj/', 'bar tôl-mái', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 3:18 (grego Βαρθολομαῖος)',
  }),
  entry('bar-timay', 'בַּר טִימַי', 'בר טימי', 'bar ṭīmay', 'Bartimeu ("filho de Timeu")', 'nome próprio', 'Expressões dos Evangelhos', '/bar tˤiːmaj/', 'bar ti-mái', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 10:46 (grego Βαρτιμαῖος)',
  }),
  entry('toma-name', 'תֹּאמָא', 'תאמא', 'tōʾmā', 'Tomé ("gêmeo")', 'nome próprio', 'Expressões dos Evangelhos', '/toːmaː/', 'tô-má', {
    root: 'תאם', gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Jo 11:16 · 20:24 (grego Θωμᾶς)',
    note: 'O Evangelho de João traduz o nome diretamente para o grego Δίδυμος ("Gêmeo").',
  }),
  entry('pascha', 'פִּסְחָא', 'פסחא', 'pisḥā', 'Páscoa judaica (aramaico)', 'substantivo', 'Expressões dos Evangelhos', '/pisħaː/', 'pis-rrá', {
    root: 'פסח', gender: 'masculino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 14:1 · CAL (psḥ) · grego πάσχα',
    note: 'A forma grega πάσχα deriva diretamente da pronúncia aramaica פִּסְחָא (não da hebraica פֶּסַח).',
  }),
  entry('messiah', 'מְשִׁיחָא', 'משיחא', 'məšīḥā', 'Messias ("o ungido")', 'substantivo', 'Expressões dos Evangelhos', '/məʃiːħaː/', 'me-shi-rrá', {
    root: 'משח', gender: 'masculino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Jo 1:41 · 4:25 · CAL (mšḥ)',
    note: 'Atestado no grego Μεσσίας, refletindo o aramaico enfático מְשִׁיחָא.',
  }),
  entry('gehenna', 'גֵּיהִנֹּם', 'גיהנם', 'gē hinnōm', 'Geena (Vale de Hinom)', 'nome próprio', 'Expressões dos Evangelhos', '/geː hinnoːm/', 'gê hin-nôm', {
    gender: 'masculino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 9:43 · Mt 5:22 · JPA גיהנם',
    note: 'A forma grega γέεννα preserva o estado enfático aramaico do vale a sul de Jerusalém.',
  }),
  entry('talitha-qum', 'טַלְיְתָא קוּם', 'טליתא קום', 'ṭalyətā qūm', 'Talita cum! ("menina, levanta-te!")', 'expressão', 'Expressões dos Evangelhos', '/tˤaljətaː quːm/', 'tal-ie-tá kúm', {
    gender: 'invariável', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 5:41 (grego ταλιθα κουμ)',
    note: 'O grego registra κουμ (sem o -i final feminino escrito, que já não era pronunciado na fala galileia).',
  }),
  entry('el-elahi', 'אֱלָהָא', 'אלהא', 'ʾĕlāhā', 'Deus (forma enfática em aramaico)', 'substantivo', 'Expressões dos Evangelhos', '/ʔelaːhaː/', 'e-la-há', {
    gender: 'masculino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ʾlh) · Dn 2:18 · Ed 5:1 · Qumran',
    forms: [{ label: 'Absoluto', aramaicPointed: 'אֱלָהּ', aramaicUnpointed: 'אלה', transliteration: 'ʾĕlāh' }],
  }),
  entry('ruha-qudsha', 'רוּחָא דְקֻדְשָׁא', 'רוחא דקדשא', 'rūḥā də-qudšā', 'Espírito Santo (lit. "o espírito de santidade")', 'expressão', 'Expressões dos Evangelhos', '/ruːħaː dəqudʃaː/', 'rú-rrá de-kud-shá', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'jpa_tardio', source: 'CAL · Targum · Sokoloff DJPA',
  }),
  entry('shekhina', 'שְׁכִינְתָּא', 'שכינתא', 'šəkīntā', 'Presença divina (Shekhiná)', 'substantivo', 'Expressões dos Evangelhos', '/ʃəxiːntaː/', 'she-khin-tá', {
    root: 'שכן', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (škynw) · Targum · Sokoloff DJPA',
  }),
  entry('galila', 'גְּלִילָא', 'גלילא', 'gəlīlā', 'Galileia (região norte de Israel)', 'nome próprio', 'Expressões dos Evangelhos', '/gəliːlaː/', 'ge-li-lá', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I d.C.', source: 'CAL · Inscrições · Sokoloff DJPA',
  }),
  entry('yerushalem', 'יְרוּשְׁלֶם', 'ירושלם', 'yərūšəlem', 'Jerusalém', 'nome próprio', 'Expressões dos Evangelhos', '/jəruːʃəlem/', 'ie-ru-she-lém', {
    gender: 'feminino', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL · Ed 4:8 · Dn 5:2 · Qumran',
  }),
  entry('yarden', 'יַרְדְּנָא', 'ירדנא', 'yardənā', 'rio Jordão', 'nome próprio', 'Expressões dos Evangelhos', '/jardənaː/', 'iar-de-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_em_qumran', source: 'CAL · Qumran · Sokoloff DJPA',
  }),
];
