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

export const DICTIONARY_EXTRA_ENTRIES: DictionaryEntry[] = [
  // === SAUDAÇÕES E FÓRMULAS ===
  entry('brik', 'בְּרִיךְ', 'בריך', 'bərīk', 'bendito; abençoado (saudação/louvor)', 'adjetivo', 'Saudações', '/bəriːx/', 'be-ríkh', {
    root: 'ברך', gender: 'masculino', source: 'CAL (brk) · Dn 2:20 · Qumran',
    forms: [{ label: 'Feminino', aramaicPointed: 'בְּרִיכָא', aramaicUnpointed: 'בריכא', transliteration: 'bərīkā' }],
  }),
  entry('hayi', 'חֱיִי', 'חיי', 'ḥĕyī', 'vive! (saudação imperativa)', 'verbo', 'Saudações', '/ħejiː/', 'rre-yí', {
    root: 'חיי', gender: 'invariável', dialect: 'Aramaico Imperial / Bíblico', attestation: 'aramaico_biblico', source: 'CAL (ḥyy) · Dn 2:4',
  }),
  entry('amen', 'אָמֵן', 'אמן', 'ʾāmēn', 'certamente; assim seja (compartilhado hebr./aram.)', 'partícula', 'Saudações', '/ʔaːmeːn/', 'á-mên', {
    gender: 'invariável', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Evangelhos (αμην) · CAL (ʾmn)',
    note: 'Termo litúrgico hebraico adotado no aramaico judaico do séc. I e preservado sem tradução nos Evangelhos.',
  }),
  entry('shlama-rab', 'שְׁלָמָא רַבָּא', 'שלמא רבא', 'šlāmā rabbā', 'muita paz (fórmula de saudação)', 'expressão', 'Saudações', '/ʃlaːmaː rabbaː/', 'shlámá ráb-bá', {
    gender: 'invariável', attestation: 'reconstrucao_academica', confidence: 'reconstruida', source: 'CAL · Paralelo epistolar (šlm rb)',
  }),
  entry('mar-di-shmayya', 'מָרֵא שְׁמַיָּא', 'מרא שמיא', 'mārē šəmayyā', 'Senhor dos céus', 'expressão', 'Saudações', '/maːreː ʃəmajjaː/', 'má-rê she-mai-yá', {
    gender: 'masculino', source: 'CAL · Dn 5:23 · 1QapGen',
  }),

  // === FAMÍLIA, PESSOAS E SOCIEDADE ===
  entry('enash', 'אֱנָשׁ', 'אנש', 'ʾenāš', 'ser humano; alguém; pessoa', 'substantivo', 'Família e Pessoas', '/ʔenaːʃ/', 'e-násh', {
    gender: 'masculino', source: 'CAL (ʾnš) · Dn 7:13 · Qumran',
    forms: [{ label: 'Enfático tardio', aramaicPointed: 'נָשָׁא', aramaicUnpointed: 'נשא', transliteration: 'nāšā' }],
  }),
  entry('sab', 'סָב', 'סב', 'sāb', 'ancião; idoso', 'substantivo', 'Família e Pessoas', '/saːβ/', 'sáv', {
    gender: 'masculino', source: 'CAL (sʾb / śb) · Ed 5:5',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'סָבַיָּא', aramaicUnpointed: 'סביא', transliteration: 'sābayyā' }],
  }),
  entry('habra', 'חַבְרָא', 'חברא', 'ḥabrā', 'companheiro; amigo; colega', 'substantivo', 'Família e Pessoas', '/ħaβraː/', 'rráv-rá', {
    root: 'חבר', gender: 'masculino', source: 'CAL (ḥbr) · Dn 2:17 · Qumran',
    forms: [{ label: 'Absoluto', aramaicPointed: 'חֲבַר', aramaicUnpointed: 'חבר', transliteration: 'ḥăbar' }],
  }),
  entry('rehim', 'רְחִים', 'רחים', 'rəḥīm', 'amigo querido; amado', 'substantivo', 'Família e Pessoas', '/rəħiːm/', 're-rrím', {
    root: 'רחם', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'Sokoloff DJPA (rḥm)',
  }),
  entry('talmida', 'תַּלְמִידָא', 'תלמידא', 'talmīdā', 'discípulo; aprendiz', 'substantivo', 'Família e Pessoas', '/talmiːdaː/', 'tal-mí-dá', {
    root: 'למד', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'Sokoloff DJPA · CAL (tlmyd)',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'תַּלְמִידַיָּא', aramaicUnpointed: 'תלמידיא', transliteration: 'talmīdayyā' }],
  }),
  entry('kahna', 'כָּהֲנָא', 'כהנא', 'kāhănā', 'sacerdote', 'substantivo', 'Família e Pessoas', '/kaːhanaː/', 'ká-ha-ná', {
    gender: 'masculino', source: 'CAL (khn) · Ed 7:12 · Qumran',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'כָּהֲנַיָּא', aramaicUnpointed: 'כהניא', transliteration: 'kāhănayyā' }],
  }),
  entry('nebiya', 'נְבִיָּא', 'נביא', 'nəbīyā', 'profeta', 'substantivo', 'Família e Pessoas', '/nəβiːjaː/', 'ne-vi-yá', {
    gender: 'masculino', source: 'CAL (nby) · Ed 5:1 · Qumran',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'נְבִיַּיָּא', aramaicUnpointed: 'נבייא', transliteration: 'nəbīyayyā' }],
  }),
  entry('sapra', 'סָפְרָא', 'ספרא', 'sāprā', 'escriba; secretário; mestre da escrita', 'substantivo', 'Família e Pessoas', '/saːfraː/', 'sáf-rá', {
    root: 'ספר', gender: 'masculino', source: 'CAL (spr) · Ed 4:8',
  }),
  entry('dayyana', 'דַּיָּנָא', 'דינא', 'dayyānā', 'juiz', 'substantivo', 'Família e Pessoas', '/dajjaːnaː/', 'dai-yá-ná', {
    root: 'דין', gender: 'masculino', source: 'CAL (dyn) · Ed 7:25',
  }),
  entry('abda', 'עַבְדָּא', 'עבדא', 'ʿabdā', 'servo; escravo', 'substantivo', 'Família e Pessoas', '/ʕaβdaː/', 'áv-dá', {
    root: 'עבד', gender: 'masculino', source: 'CAL (ʿbd) · Dn 2:4 · Qumran',
    forms: [{ label: 'Absoluto', aramaicPointed: 'עֲבַד', aramaicUnpointed: 'עבד', transliteration: 'ʿăbad' }],
  }),
  entry('amta', 'אַמְתָא', 'אמתא', 'ʾamtā', 'serva', 'substantivo', 'Família e Pessoas', '/ʔamtaː/', 'am-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾmh) · Sokoloff DJPA',
  }),
  entry('sheliha', 'שְׁלִיחָא', 'שליחא', 'šəlīḥā', 'enviado; mensageiro; apóstolo', 'substantivo', 'Família e Pessoas', '/ʃəliːħaː/', 'she-lí-rrá', {
    root: 'שלח', gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šlyḥ) · Sokoloff DJPA',
  }),
  entry('mara', 'מָרָא', 'מרא', 'mārā', 'senhor; dono', 'substantivo', 'Família e Pessoas', '/maːraː/', 'má-rá', {
    gender: 'masculino', source: 'CAL (mrʾ) · Qumran · Dn 2:47',
    forms: [
      { label: 'Meu senhor', aramaicPointed: 'מָרִי', aramaicUnpointed: 'מרי', transliteration: 'mārī' },
      { label: 'Nosso senhor', aramaicPointed: 'מָרָנָא', aramaicUnpointed: 'מרנא', transliteration: 'mārānā' },
    ],
  }),
  entry('marta', 'מָרְתָא', 'מרתא', 'mārtā', 'senhora; dona de casa (nome Marta)', 'substantivo', 'Família e Pessoas', '/maːrtaː/', 'már-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I d.C.', source: 'Ossuários do séc. I · CAL (mrʾ)',
  }),
  entry('amma', 'עַמָּא', 'עמא', 'ʿammā', 'povo; nação', 'substantivo', 'Família e Pessoas', '/ʕammaː/', 'am-má', {
    gender: 'masculino', source: 'CAL (ʿm) · Dn 3:4 · Qumran',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'עַמְמַיָּא', aramaicUnpointed: 'עממיא', transliteration: 'ʿamməmayyā' }],
  }),
  entry('yatma', 'יַתְמָא', 'יתמא', 'yatmā', 'órfão', 'substantivo', 'Família e Pessoas', '/jatmaː/', 'yat-má', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ytm) · Sokoloff DJPA',
  }),
  entry('armalta', 'אַרְמַלְתָּא', 'ארמלתא', 'ʾarmaltā', 'viúva', 'substantivo', 'Família e Pessoas', '/ʔarmaltaː/', 'ar-mal-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾrmlh) · Sokoloff DJPA',
  }),
  entry('malaka', 'מַלְאֲכָא', 'מלאכא', 'malʾăkā', 'mensageiro; anjo', 'substantivo', 'Família e Pessoas', '/malʔaxaː/', 'mal-a-khá', {
    gender: 'masculino', source: 'CAL (mlʾk) · Dn 3:28 · Qumran',
  }),
  entry('satana', 'שָׂטָנָא', 'שטנא', 'śāṭānā', 'adversário; acusador; Satanás', 'substantivo', 'Família e Pessoas', '/saːtˤaːnaː/', 'sá-tá-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (śṭn) · Targum / JPA',
  }),
  entry('nukray', 'נָכְרָי', 'נכרי', 'nokrāy', 'estrangeiro; forasteiro', 'adjetivo', 'Família e Pessoas', '/noxraːj/', 'nokh-rái', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (nkry) · Sokoloff DJPA',
  }),
  entry('baala', 'בַּעְלָא', 'בעלא', 'baʿlā', 'marido; proprietário; senhor', 'substantivo', 'Família e Pessoas', '/baʕlaː/', 'ba-lá', {
    gender: 'masculino', source: 'CAL (bʿl) · Ed 4:8 · Qumran',
  }),
  entry('gilyon-qehal', 'קְהָלָא', 'קהלא', 'qəhālā', 'assembleia; congregação', 'substantivo', 'Família e Pessoas', '/qəhaːlaː/', 'ke-há-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qhl) · Sokoloff DJPA',
  }),

  // === NÚMEROS COMPLEMENTARES E ORDINAIS ===
  entry('shitta', 'שִׁתָּא', 'שתא', 'šittā', 'seis', 'numeral', 'Números', '/ʃittaː/', 'shít-tá', {
    gender: 'masculino', source: 'CAL (št) · Ed 6:15',
    forms: [{ label: 'Com fem.', aramaicPointed: 'שִׁת', aramaicUnpointed: 'שת', transliteration: 'šit' }],
  }),
  entry('temanya', 'תְּמַנְיָא', 'תמניא', 'təmanyā', 'oito', 'numeral', 'Números', '/təmanjaː/', 'te-man-yá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tmny)',
  }),
  entry('tisha', 'תִּשְׁעָא', 'תשעא', 'tišʿā', 'nove', 'numeral', 'Números', '/tiʃʕaː/', 'tish-á', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tšʿ)',
  }),
  entry('esrin', 'עֶשְׂרִין', 'עשרין', 'ʿeśrīn', 'vinte', 'numeral', 'Números', '/ʕesriːn/', 'es-rín', {
    gender: 'invariável', source: 'CAL (ʿśryn) · Dn 6:2',
  }),
  entry('telatin', 'תְּלָתִין', 'תלתין', 'təlātīn', 'trinta', 'numeral', 'Números', '/təlaːtiːn/', 'te-lá-tín', {
    gender: 'invariável', source: 'CAL (tltyn) · Dn 6:8',
  }),
  entry('arbain', 'אַרְבְּעִין', 'ארבעין', 'ʾarbəʿīn', 'quarenta', 'numeral', 'Números', '/ʔarbəʕiːn/', 'ar-be-ín', {
    gender: 'invariável', source: 'CAL (ʾrbʿyn) · Qumran',
  }),
  entry('hamshin', 'חַמְשִׁין', 'חמשין', 'ḥamšīn', 'cinquenta', 'numeral', 'Números', '/ħamʃiːn/', 'rram-shín', {
    gender: 'invariável', source: 'CAL (ḥmšyn) · Qumran',
  }),
  entry('mea', 'מְאָה', 'מאה', 'məʾāh', 'cem', 'numeral', 'Números', '/məʔaː/', 'me-á', {
    gender: 'feminino', source: 'CAL (mʾh) · Ed 6:17',
  }),
  entry('alap', 'אֲלַף', 'אלף', 'ʾălap', 'mil', 'numeral', 'Números', '/ʔalaf/', 'a-láf', {
    gender: 'masculino', source: 'CAL (ʾlp) · Dn 5:1 · Qumran',
    forms: [{ label: 'Plural', aramaicPointed: 'אַלְפִין', aramaicUnpointed: 'אלפין', transliteration: 'ʾalpīn' }],
  }),
  entry('qadmay', 'קַדְמָי', 'קדמי', 'qadmāy', 'primeiro', 'adjetivo', 'Números', '/qadmaːj/', 'qad-mái', {
    gender: 'masculino', source: 'CAL (qdmy) · Dn 7:4',
    forms: [{ label: 'Feminino', aramaicPointed: 'קַדְמָיְתָא', aramaicUnpointed: 'קדמיתא', transliteration: 'qadmāyətā' }],
  }),
  entry('tinyan', 'תִּנְיָן', 'תנין', 'tinyān', 'segundo (ordinal)', 'adjetivo', 'Números', '/tinjaːn/', 'tin-yán', {
    gender: 'masculino', source: 'CAL (tnyn) · Dn 7:5',
  }),
  entry('telitay', 'תְּלִיתָי', 'תליתי', 'təlītāy', 'terceiro', 'adjetivo', 'Números', '/təliːtaːj/', 'te-lí-tái', {
    gender: 'masculino', source: 'CAL (tlyty) · Dn 2:39',
  }),

  // === COTIDIANO, CORPO, COMIDA E OBJETOS ===
  entry('resha', 'רֵישָׁא', 'רישא', 'rēšā', 'cabeça; princípio', 'substantivo', 'Cotidiano e Objetos', '/reːʃaː/', 'rê-shá', {
    gender: 'masculino', source: 'CAL (ryš) · Dn 2:32 · Qumran',
  }),
  entry('ayna', 'עַיְנָא', 'עינא', 'ʿaynā', 'olho; fonte de água', 'substantivo', 'Cotidiano e Objetos', '/ʕajnaː/', 'ai-ná', {
    gender: 'feminino', source: 'CAL (ʿyn) · Dn 7:8 · Qumran',
    forms: [{ label: 'Dual/plural', aramaicPointed: 'עַיְנִין', aramaicUnpointed: 'עינין', transliteration: 'ʿaynīn' }],
  }),
  entry('udna', 'אֻדְנָא', 'אודנא', 'ʾudnā', 'orelha; ouvido', 'substantivo', 'Cotidiano e Objetos', '/ʔudnaː/', 'ud-ná', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾdn) · Sokoloff DJPA',
  }),
  entry('pumma', 'פֻּמָּא', 'פומא', 'pummā', 'boca', 'substantivo', 'Cotidiano e Objetos', '/pummaː/', 'pum-má', {
    gender: 'masculino', source: 'CAL (pwm) · Dn 4:28 · Qumran',
  }),
  entry('lishshana', 'לִשָּׁנָא', 'לשנא', 'liššānā', 'língua; idioma', 'substantivo', 'Cotidiano e Objetos', '/liʃʃaːnaː/', 'lish-shá-ná', {
    gender: 'masculino', source: 'CAL (lšn) · Dn 3:4 · Qumran',
  }),
  entry('yada-hand', 'יְדָא', 'ידא', 'yədā', 'mão; poder', 'substantivo', 'Cotidiano e Objetos', '/jədaː/', 'ye-dá', {
    gender: 'feminino', source: 'CAL (yd) · Dn 2:34 · Qumran',
    forms: [{ label: 'Absoluto/construto', aramaicPointed: 'יַד', aramaicUnpointed: 'יד', transliteration: 'yad' }],
  }),
  entry('regla', 'רַגְלָא', 'רגלא', 'raglā', 'pé; perna', 'substantivo', 'Cotidiano e Objetos', '/raɡlaː/', 'rag-lá', {
    gender: 'feminino', source: 'CAL (rgl) · Dn 2:33 · Qumran',
    forms: [{ label: 'Plural', aramaicPointed: 'רַגְלִין', aramaicUnpointed: 'רגלין', transliteration: 'raglīn' }],
  }),
  entry('libba', 'לִבָּא', 'לבא', 'libbā', 'coração; mente', 'substantivo', 'Cotidiano e Objetos', '/libbaː/', 'líb-bá', {
    gender: 'masculino', source: 'CAL (lb) · Dn 2:30 · Qumran',
  }),
  entry('gushma', 'גֻּשְׁמָא', 'גשמא', 'gušmā', 'corpo', 'substantivo', 'Cotidiano e Objetos', '/ɡuʃmaː/', 'gush-má', {
    gender: 'masculino', source: 'CAL (gšm) · Dn 3:27 · Qumran',
  }),
  entry('dema', 'דְּמָא', 'דמא', 'dəmā', 'sangue', 'substantivo', 'Cotidiano e Objetos', '/dəmaː/', 'de-má', {
    gender: 'masculino', source: 'CAL (dm) · Qumran · JPA',
  }),
  entry('napsha', 'נַפְשָׁא', 'נפשא', 'napšā', 'alma; vida; pessoa', 'substantivo', 'Cotidiano e Objetos', '/nafʃaː/', 'naf-shá', {
    gender: 'feminino', source: 'CAL (npš) · Qumran · JPA',
  }),
  entry('ruha', 'רוּחָא', 'רוחא', 'rūḥā', 'espírito; vento; sopro', 'substantivo', 'Cotidiano e Objetos', '/ruːħaː/', 'rú-rrá', {
    gender: 'feminino', source: 'CAL (rwḥ) · Dn 2:35 · Qumran',
  }),
  entry('appin', 'אַפִּין', 'אפין', 'ʾappīn', 'rosto; face (plural)', 'substantivo', 'Cotidiano e Objetos', '/ʔappiːn/', 'áp-pín', {
    gender: 'masculino', source: 'CAL (ʾp) · Dn 2:46 · Qumran',
  }),
  entry('tar-a', 'תַּרְעָא', 'תרעא', 'tarʿā', 'porta; portão', 'substantivo', 'Cotidiano e Objetos', '/tarʕaː/', 'tar-á', {
    gender: 'masculino', source: 'CAL (trʿ) · Dn 2:49 · Qumran',
  }),
  entry('urha', 'אוֹרְחָא', 'אורחא', 'ʾōrḥā', 'caminho; estrada; conduta', 'substantivo', 'Cotidiano e Objetos', '/ʔoːrħaː/', 'ôr-rrá', {
    gender: 'feminino', source: 'CAL (ʾrḥ) · Dn 4:34 · Qumran',
  }),
  entry('qirta', 'קַרְתָּא', 'קרתא', 'qartā', 'cidade; aldeia', 'substantivo', 'Cotidiano e Objetos', '/qartaː/', 'qar-tá', {
    gender: 'feminino', source: 'CAL (qryh) · Ed 4:10 · Qumran',
    forms: [{ label: 'Plural enfático', aramaicPointed: 'קִרְיַיָּא', aramaicUnpointed: 'קרייא', transliteration: 'qiryayyā' }],
  }),
  entry('medinta', 'מְדִינְתָּא', 'מדינתא', 'mədīntā', 'província; cidade', 'substantivo', 'Cotidiano e Objetos', '/mədiːntaː/', 'me-dín-tá', {
    gender: 'feminino', source: 'CAL (mdynh) · Dn 2:48',
  }),
  entry('hekla', 'הֵיכְלָא', 'היכלא', 'hēkəlā', 'templo; palácio', 'substantivo', 'Cotidiano e Objetos', '/heːxəlaː/', 'hê-khe-lá', {
    gender: 'masculino', source: 'CAL (hykl) · Dn 4:1 · Ed 5:14',
  }),
  entry('kenishta', 'כְּנִישְׁתָּא', 'כנישתא', 'kənīštā', 'sinagoga; casa de assembleia', 'substantivo', 'Cotidiano e Objetos', '/kəniːʃtaː/', 'ke-nísh-tá', {
    root: 'כנש', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (knyšh) · Sokoloff DJPA',
  }),
  entry('kursaya', 'כָּרְסְיָא', 'כרסיא', 'korsəyā', 'trono; cadeira', 'substantivo', 'Cotidiano e Objetos', '/korsəjaː/', 'kor-se-yá', {
    gender: 'masculino', source: 'CAL (krsʾ) · Dn 5:20 · Qumran',
  }),
  entry('shulhana', 'שֻׁלְחָנָא', 'שולחנא', 'šulḥānā', 'mesa', 'substantivo', 'Cotidiano e Objetos', '/ʃulħaːnaː/', 'shul-rrá-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šlḥn) · Sokoloff DJPA',
  }),
  entry('iggarta', 'אִגַּרְתָּא', 'אגרתא', 'ʾiggartā', 'carta; epístola oficial', 'substantivo', 'Cotidiano e Objetos', '/ʔiɡɡartaː/', 'ig-gar-tá', {
    gender: 'feminino', source: 'CAL (ʾgrh) · Ed 4:8 · Qumran',
  }),
  entry('sheraga', 'שְׁרָגָא', 'שרגא', 'šərāgā', 'lâmpada; candeia', 'substantivo', 'Cotidiano e Objetos', '/ʃəraːɡaː/', 'she-rá-gá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šrg) · Sokoloff DJPA',
  }),
  entry('kasa', 'כָּסָא', 'כסא', 'kāsā', 'cálice; copo', 'substantivo', 'Cotidiano e Objetos', '/kaːsaː/', 'ká-sá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ks) · Sokoloff DJPA',
  }),
  entry('hamar', 'חֲמַר', 'חמר', 'ḥămar', 'vinho', 'substantivo', 'Cotidiano e Objetos', '/ħamar/', 'rra-már', {
    gender: 'masculino', source: 'CAL (ḥmr) · Dn 5:1 · Qumran',
    forms: [{ label: 'Enfático', aramaicPointed: 'חַמְרָא', aramaicUnpointed: 'חמרא', transliteration: 'ḥamrā' }],
  }),
  entry('meshha', 'מִשְׁחָא', 'משחא', 'mišḥā', 'azeite; óleo', 'substantivo', 'Cotidiano e Objetos', '/miʃħaː/', 'mish-rrá', {
    gender: 'masculino', source: 'CAL (mšḥ) · Ed 6:9 · Qumran',
  }),
  entry('besra', 'בִּשְׂרָא', 'בשרא', 'biśrā', 'carne', 'substantivo', 'Cotidiano e Objetos', '/bisraː/', 'bis-rá', {
    gender: 'masculino', source: 'CAL (bśr) · Dn 2:11 · Qumran',
  }),
  entry('nuna', 'נוּנָא', 'נונא', 'nūnā', 'peixe', 'substantivo', 'Cotidiano e Objetos', '/nuːnaː/', 'nú-ná', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (nwn) · Sokoloff DJPA',
  }),
  entry('milha', 'מִלְחָא', 'מלחא', 'milḥā', 'sal', 'substantivo', 'Cotidiano e Objetos', '/milħaː/', 'mil-rrá', {
    gender: 'masculino', source: 'CAL (mlḥ) · Ed 4:14',
  }),
  entry('debash', 'דִּבְשָׁא', 'דבשא', 'dibšā', 'mel', 'substantivo', 'Cotidiano e Objetos', '/diβʃaː/', 'div-shá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dbš) · Sokoloff DJPA',
  }),
  entry('kaspa', 'כַּסְפָּא', 'כספא', 'kaspā', 'prata; dinheiro', 'substantivo', 'Cotidiano e Objetos', '/kaspaː/', 'kas-pá', {
    gender: 'masculino', source: 'CAL (ksp) · Dn 2:32 · Qumran',
  }),
  entry('dehaba', 'דַּהֲבָא', 'דהבא', 'dahăbā', 'ouro', 'substantivo', 'Cotidiano e Objetos', '/dahaβaː/', 'da-ha-vá', {
    gender: 'masculino', source: 'CAL (dhb) · Dn 2:32 · Qumran',
  }),
  entry('parzela', 'פַּרְזְלָא', 'פרזלא', 'parzəlā', 'ferro', 'substantivo', 'Cotidiano e Objetos', '/parzəlaː/', 'par-ze-lá', {
    gender: 'masculino', source: 'CAL (przl) · Dn 2:33',
  }),
  entry('nehasha', 'נְחָשָׁא', 'נחשא', 'nəḥāšā', 'bronze; cobre', 'substantivo', 'Cotidiano e Objetos', '/nəħaːʃaː/', 'ne-rrá-shá', {
    gender: 'masculino', source: 'CAL (nḥš) · Dn 2:32',
  }),
  entry('lebusha', 'לְבוּשָׁא', 'לבושא', 'ləbūšā', 'roupa; veste', 'substantivo', 'Cotidiano e Objetos', '/ləβuːʃaː/', 'le-vú-shá', {
    root: 'לבש', gender: 'masculino', source: 'CAL (lbwš) · Dn 3:21 · Qumran',
  }),
  entry('harba', 'חַרְבָּא', 'חרבא', 'ḥarbā', 'espada', 'substantivo', 'Cotidiano e Objetos', '/ħarβaː/', 'rrar-vá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥrb) · Sokoloff DJPA',
  }),
  entry('ilpa', 'אִלְפָא', 'אלפא', 'ʾilpā', 'barco; embarcação', 'substantivo', 'Cotidiano e Objetos', '/ʔilpaː/', 'il-pá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾlp) · Sokoloff DJPA',
  }),
  entry('dinara', 'דִּינָרָא', 'דינרא', 'dīnārā', 'denário (moeda romana, empréstimo latino)', 'substantivo', 'Cotidiano e Objetos', '/diːnaːraː/', 'di-ná-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dynr) · Sokoloff DJPA',
  }),
  entry('tslota', 'צְלוֹתָא', 'צלותא', 'ṣəlōtā', 'oração; prece', 'substantivo', 'Cotidiano e Objetos', '/sˤəloːtaː/', 'tse-lô-tá', {
    root: 'צלי', gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣlw) · Sokoloff DJPA',
  }),
  entry('dina', 'דִּינָא', 'דינא', 'dīnā', 'juízo; tribunal; lei', 'substantivo', 'Cotidiano e Objetos', '/diːnaː/', 'dí-ná', {
    root: 'דין', gender: 'masculino', source: 'CAL (dyn) · Dn 7:10 · Qumran',
  }),
  entry('shuq', 'שׁוּקָא', 'שוקא', 'šūqā', 'mercado; rua; praça', 'substantivo', 'Cotidiano e Objetos', '/ʃuːqaː/', 'shú-qá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šwq) · Sokoloff DJPA',
  }),
  entry('get', 'גֵּט', 'גט', 'gēṭ', 'documento legal; carta de divórcio', 'substantivo', 'Cotidiano e Objetos', '/ɡeːtˤ/', 'guêt', {
    gender: 'masculino', dialect: 'Judaico Palestinense (séc. I)', attestation: 'atestado_diretamente', period: 'Séc. I–II d.C.', source: 'Documentos do Deserto da Judeia · CAL (gṭ)',
  }),

  // === NATUREZA, ANIMAIS E TEMPO ===
  entry('shimsha', 'שִׁמְשָׁא', 'שמשא', 'šimšā', 'sol', 'substantivo', 'Natureza e Tempo', '/ʃimʃaː/', 'shim-shá', {
    gender: 'feminino', source: 'CAL (šmš) · Dn 6:15 · Qumran',
  }),
  entry('sehra', 'סֵיהֲרָא', 'סיהרא', 'sēhărā', 'lua', 'substantivo', 'Natureza e Tempo', '/seːharaː/', 'sê-ha-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (shr) · Sokoloff DJPA',
  }),
  entry('kokba', 'כּוֹכְבָא', 'כוכבא', 'kōkəbā', 'estrela', 'substantivo', 'Natureza e Tempo', '/koːxəβaː/', 'kô-khe-vá', {
    gender: 'masculino', source: 'CAL (kwkb) · Qumran · Bar Kokhba',
  }),
  entry('anana', 'עֲנָנָא', 'עננא', 'ʿănānā', 'nuvem', 'substantivo', 'Natureza e Tempo', '/ʕanaːnaː/', 'a-ná-ná', {
    gender: 'masculino', source: 'CAL (ʿnn) · Dn 7:13 · Qumran',
  }),
  entry('mitra', 'מִטְרָא', 'מטרא', 'miṭrā', 'chuva', 'substantivo', 'Natureza e Tempo', '/mitˤraː/', 'mit-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mṭr) · Sokoloff DJPA',
  }),
  entry('nehara', 'נַהֲרָא', 'נהרא', 'nahărā', 'rio', 'substantivo', 'Natureza e Tempo', '/naharaː/', 'na-ha-rá', {
    gender: 'masculino', source: 'CAL (nhr) · Dn 7:10 · Qumran',
  }),
  entry('tura', 'טוּרָא', 'טורא', 'ṭūrā', 'monte; montanha', 'substantivo', 'Natureza e Tempo', '/tˤuːraː/', 'tú-rá', {
    gender: 'masculino', source: 'CAL (ṭwr) · Dn 2:35 · Qumran',
  }),
  entry('madbera', 'מַדְבְּרָא', 'מדברא', 'madbərā', 'deserto; região desabitada', 'substantivo', 'Natureza e Tempo', '/madbəraː/', 'mad-be-rá', {
    gender: 'masculino', source: 'CAL (mdbr) · Qumran · JPA',
  }),
  entry('nura', 'נוּרָא', 'נורא', 'nūrā', 'fogo', 'substantivo', 'Natureza e Tempo', '/nuːraː/', 'nú-rá', {
    gender: 'feminino', source: 'CAL (nwr) · Dn 3:22 · Qumran',
  }),
  entry('nehora', 'נְהוֹרָא', 'נהורא', 'nəhōrā', 'luz', 'substantivo', 'Natureza e Tempo', '/nəhoːraː/', 'ne-hô-rá', {
    gender: 'masculino', source: 'CAL (nhwr) · Dn 2:22 · Qumran',
  }),
  entry('hashoka', 'חֲשׁוֹכָא', 'חשוכא', 'ḥăšōkā', 'trevas; escuridão', 'substantivo', 'Natureza e Tempo', '/ħaʃoːxaː/', 'rra-shô-khá', {
    gender: 'masculino', source: 'CAL (ḥšwk) · Dn 2:22 · Qumran',
  }),
  entry('ilana', 'אִילָנָא', 'אילנא', 'ʾīlānā', 'árvore', 'substantivo', 'Natureza e Tempo', '/ʔiːlaːnaː/', 'i-lá-ná', {
    gender: 'masculino', source: 'CAL (ʾyln) · Dn 4:7 · Qumran',
  }),
  entry('karma', 'כַּרְמָא', 'כרמא', 'karmā', 'vinha', 'substantivo', 'Natureza e Tempo', '/karmaː/', 'kar-má', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (krm) · Sokoloff DJPA',
  }),
  entry('zeta', 'זֵיתָא', 'זיתא', 'zētā', 'oliveira; azeitona', 'substantivo', 'Natureza e Tempo', '/zeːtaː/', 'zê-tá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zyt) · Sokoloff DJPA',
  }),
  entry('tenta', 'תֵּנְתָא', 'תנתא', 'tēntā', 'figueira; figo', 'substantivo', 'Natureza e Tempo', '/teːntaː/', 'tên-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (tynh) · Sokoloff DJPA',
  }),
  entry('shatta', 'שַׁתָּא', 'שתא', 'šattā', 'ano', 'substantivo', 'Natureza e Tempo', '/ʃattaː/', 'shát-tá', {
    gender: 'feminino', source: 'CAL (šnh) · Ed 4:24 · Qumran',
    forms: [{ label: 'Plural', aramaicPointed: 'שְׁנִין', aramaicUnpointed: 'שנין', transliteration: 'šənīn' }],
  }),
  entry('yarha', 'יַרְחָא', 'ירחא', 'yarḥā', 'mês', 'substantivo', 'Natureza e Tempo', '/jarħaː/', 'yar-rrá', {
    gender: 'masculino', source: 'CAL (yrḥ) · Dn 4:26 · Qumran',
  }),
  entry('shabbata', 'שַׁבְּתָא', 'שבתא', 'šabbətā', 'sábado; semana', 'substantivo', 'Natureza e Tempo', '/ʃabbətaː/', 'sháb-be-tá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (šbh) · Sokoloff DJPA',
  }),
  entry('shaata', 'שָׁעֲתָא', 'שעתא', 'šāʿătā', 'hora; momento', 'substantivo', 'Natureza e Tempo', '/ʃaːʕataː/', 'shá-a-tá', {
    gender: 'feminino', source: 'CAL (šʿh) · Dn 3:6 · Qumran',
  }),
  entry('tsapra', 'צַפְרָא', 'צפרא', 'ṣaprā', 'manhã', 'substantivo', 'Natureza e Tempo', '/sˤafraː/', 'tsaf-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣpr) · Sokoloff DJPA',
  }),
  entry('ramsha', 'רַמְשָׁא', 'רמשא', 'ramšā', 'entardecer; anoitecer', 'substantivo', 'Natureza e Tempo', '/ramʃaː/', 'ram-shá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (rmš) · Sokoloff DJPA',
  }),
  entry('imra', 'אִמְּרָא', 'אמרא', 'ʾimmərā', 'cordeiro', 'substantivo', 'Natureza e Tempo', '/ʔimməraː/', 'ím-me-rá', {
    gender: 'masculino', source: 'CAL (ʾmr) · Ed 6:9 · Qumran',
  }),
  entry('tora', 'תּוֹרָא', 'תורא', 'tōrā', 'boi; touro', 'substantivo', 'Natureza e Tempo', '/toːraː/', 'tô-rá', {
    gender: 'masculino', source: 'CAL (twr) · Dn 4:22 · Qumran',
  }),
  entry('hamara', 'חֲמָרָא', 'חמרא', 'ḥămārā', 'jumento; burro', 'substantivo', 'Natureza e Tempo', '/ħamaːraː/', 'rra-má-rá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥmr) · Sokoloff DJPA',
  }),
  entry('kalba', 'כַּלְבָּא', 'כלבא', 'kalbā', 'cão; cachorro', 'substantivo', 'Natureza e Tempo', '/kalbaː/', 'kal-bá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (klb) · Sokoloff DJPA',
  }),
  entry('arya', 'אַרְיָא', 'אריא', 'ʾaryā', 'leão', 'substantivo', 'Natureza e Tempo', '/ʔarjaː/', 'ar-yá', {
    gender: 'masculino', source: 'CAL (ʾry) · Dn 7:4 · Qumran',
  }),
  entry('tsippara', 'צִפְּרָא', 'צפרא', 'ṣippərā', 'ave; pássaro', 'substantivo', 'Natureza e Tempo', '/sˤippəraː/', 'tsip-pe-rá', {
    gender: 'feminino', source: 'CAL (ṣpr) · Dn 4:18 · Qumran',
  }),
  entry('yona', 'יוֹנָא', 'יונא', 'yōnā', 'pomba (também nome Jonas)', 'substantivo', 'Natureza e Tempo', '/joːnaː/', 'yô-ná', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ywnh) · Sokoloff DJPA',
  }),
  entry('hiwya', 'חִוְיָא', 'חויא', 'ḥiwyā', 'serpente', 'substantivo', 'Natureza e Tempo', '/ħiwjaː/', 'rriv-yá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥwy) · Sokoloff DJPA',
  }),
  entry('gamla', 'גַּמְלָא', 'גמלא', 'gamlā', 'camelo', 'substantivo', 'Natureza e Tempo', '/ɡamlaː/', 'gam-lá', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (gml) · Sokoloff DJPA',
  }),

  // === VERBOS ESSENCIAIS ===
  entry('qwm', 'קָם', 'קם', 'qām (imp. qūm)', 'levantar-se; erguer-se', 'verbo', 'Verbos Essenciais', '/qaːm/', 'qám', {
    root: 'קום', gender: 'invariável', source: 'CAL (qwm) · Dn 3:24 · Mc 5:41',
  }),
  entry('yeteb', 'יְתֵב', 'יתב', 'yətēb', 'sentar-se; habitar; morar', 'verbo', 'Verbos Essenciais', '/jəteːβ/', 'ye-têv', {
    root: 'יתב', gender: 'invariável', source: 'CAL (ytb) · Dn 7:9 · Qumran',
  }),
  entry('akal', 'אֲכַל', 'אכל', 'ʾăkal', 'comer', 'verbo', 'Verbos Essenciais', '/ʔaxal/', 'a-khál', {
    root: 'אכל', gender: 'invariável', source: 'CAL (ʾkl) · Dn 4:30 · Qumran',
  }),
  entry('sheta', 'שְׁתָה', 'שתה', 'šətāh', 'beber', 'verbo', 'Verbos Essenciais', '/ʃətaː/', 'she-tá', {
    root: 'שתי', gender: 'invariável', source: 'CAL (šty) · Dn 5:1 · Qumran',
  }),
  entry('demek', 'דְּמַךְ', 'דמך', 'dəmak', 'dormir; adormecer', 'verbo', 'Verbos Essenciais', '/dəmax/', 'de-mákh', {
    root: 'דמך', gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (dmk) · Sokoloff DJPA',
  }),
  entry('petah', 'פְּתַח', 'פתח', 'pətaḥ', 'abrir', 'verbo', 'Verbos Essenciais', '/pətaħ/', 'pe-tárr', {
    root: 'פתח', gender: 'invariável', source: 'CAL (ptḥ) · Dn 6:11 · Mc 7:34',
  }),
  entry('segar', 'סְגַר', 'סגר', 'səgar', 'fechar', 'verbo', 'Verbos Essenciais', '/səɡar/', 'se-gár', {
    root: 'סגר', gender: 'invariável', source: 'CAL (sgr) · Dn 6:23',
  }),
  entry('sheal', 'שְׁאֵל', 'שאל', 'šəʾēl', 'perguntar; pedir', 'verbo', 'Verbos Essenciais', '/ʃəʔeːl/', 'she-êl', {
    root: 'שאל', gender: 'invariável', source: 'CAL (šʾl) · Dn 2:10 · Qumran',
  }),
  entry('ana', 'עֲנָה', 'ענה', 'ʿănāh', 'responder', 'verbo', 'Verbos Essenciais', '/ʕanaː/', 'a-ná', {
    root: 'עני', gender: 'invariável', source: 'CAL (ʿny) · Dn 2:5 · Qumran',
  }),
  entry('qera', 'קְרָא', 'קרא', 'qərā', 'chamar; clamar; ler', 'verbo', 'Verbos Essenciais', '/qəraː/', 'qe-rá', {
    root: 'קרי', gender: 'invariável', source: 'CAL (qrʾ) · Dn 3:4 · Qumran',
  }),
  entry('seleq', 'סְלֵק', 'סלק', 'səlēq', 'subir', 'verbo', 'Verbos Essenciais', '/səleːq/', 'se-lêq', {
    root: 'סלק', gender: 'invariável', source: 'CAL (slq) · Dn 2:29 · Qumran',
  }),
  entry('nehet', 'נְחֵת', 'נחת', 'nəḥēt', 'descer', 'verbo', 'Verbos Essenciais', '/nəħeːt/', 'ne-rrêt', {
    root: 'נחת', gender: 'invariável', source: 'CAL (nḥt) · Dn 4:10 · Qumran',
  }),
  entry('nepaq', 'נְפַק', 'נפק', 'nəpaq', 'sair', 'verbo', 'Verbos Essenciais', '/nəfaq/', 'ne-fáq', {
    root: 'נפק', gender: 'invariável', source: 'CAL (npq) · Dn 2:13 · Qumran',
  }),
  entry('alal', 'עַל', 'על', 'ʿal', 'entrar', 'verbo', 'Verbos Essenciais', '/ʕal/', 'ál', {
    root: 'עלל', gender: 'invariável', source: 'CAL (ʿll) · Dn 2:16 · Qumran',
  }),
  entry('mit', 'מִית', 'מית', 'mīt', 'morrer; morreu', 'verbo', 'Verbos Essenciais', '/miːt/', 'mít', {
    root: 'מות', gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mwt) · Sokoloff DJPA',
  }),
  entry('haya', 'חֲיָה', 'חיה', 'ḥăyā', 'viver', 'verbo', 'Verbos Essenciais', '/ħajaː/', 'rra-yá', {
    root: 'חיי', gender: 'invariável', source: 'CAL (ḥyy) · Dn 2:4 · Qumran',
  }),
  entry('rehem', 'רְחֵם', 'רחם', 'rəḥēm', 'amar; ter compaixão', 'verbo', 'Verbos Essenciais', '/rəħeːm/', 're-rrêm', {
    root: 'רחם', gender: 'invariável', source: 'CAL (rḥm) · Qumran · JPA',
  }),
  entry('dehel', 'דְּחֵל', 'דחל', 'dəḥēl', 'temer; ter medo', 'verbo', 'Verbos Essenciais', '/dəħeːl/', 'de-rrêl', {
    root: 'דחל', gender: 'invariável', source: 'CAL (dḥl) · Dn 5:19 · Qumran',
  }),
  entry('yakel', 'יְכֵל', 'יכל', 'yəkēl', 'poder; ser capaz', 'verbo', 'Verbos Essenciais', '/jəxeːl/', 'ye-khêl', {
    root: 'יכל', gender: 'invariável', source: 'CAL (ykl) · Dn 2:10 · Qumran',
  }),
  entry('netar', 'נְטַר', 'נטר', 'nəṭar', 'guardar; vigiar; proteger', 'verbo', 'Verbos Essenciais', '/nətˤar/', 'ne-tár', {
    root: 'נטר', gender: 'invariável', source: 'CAL (nṭr) · Dn 7:28 · Qumran',
  }),
  entry('qetal', 'קְטַל', 'קטל', 'qəṭal', 'matar', 'verbo', 'Verbos Essenciais', '/qətˤal/', 'qe-tál', {
    root: 'קטל', gender: 'invariável', source: 'CAL (qṭl) · Dn 2:13 · Qumran',
  }),
  entry('bena', 'בְּנָא', 'בנא', 'bənā', 'construir; edificar', 'verbo', 'Verbos Essenciais', '/bənaː/', 'be-ná', {
    root: 'בני', gender: 'invariável', source: 'CAL (bny) · Ed 4:12 · Qumran',
  }),
  entry('zeban', 'זְבַן', 'זבן', 'zəban', 'comprar (no Pael: vender)', 'verbo', 'Verbos Essenciais', '/zəβan/', 'ze-ván', {
    root: 'זבן', gender: 'invariável', source: 'CAL (zbn) · Dn 2:8 · Qumran',
  }),
  entry('nepal', 'נְפַל', 'נפל', 'nəpal', 'cair; prostrar-se', 'verbo', 'Verbos Essenciais', '/nəfal/', 'ne-fál', {
    root: 'נפל', gender: 'invariável', source: 'CAL (npl) · Dn 2:46 · Qumran',
  }),
  entry('shelah', 'שְׁלַח', 'שלח', 'šəlaḥ', 'enviar; mandar', 'verbo', 'Verbos Essenciais', '/ʃəlaħ/', 'she-lárr', {
    root: 'שלח', gender: 'invariável', source: 'CAL (šlḥ) · Dn 3:2 · Qumran',
  }),
  entry('tsalli', 'צַלִּי', 'צלי', 'ṣallī', 'orar (conjugação Pael)', 'verbo', 'Verbos Essenciais', '/sˤalliː/', 'tsal-lí', {
    root: 'צלי', gender: 'invariável', source: 'CAL (ṣly) · Dn 6:11 · Qumran',
  }),
  entry('segad', 'סְגַד', 'סגד', 'səgad', 'prostrar-se; adorar', 'verbo', 'Verbos Essenciais', '/səɡad/', 'se-gád', {
    root: 'סגד', gender: 'invariável', source: 'CAL (sgd) · Dn 2:46 · Qumran',
  }),
  entry('hawa', 'הֲוָה', 'הוה', 'hăwāh', 'ser; tornar-se; acontecer', 'verbo', 'Verbos Essenciais', '/hawaː/', 'ha-wá', {
    root: 'הוי', gender: 'invariável', source: 'CAL (hwy) · Dn 2:31 · Qumran',
  }),
  entry('qabbel', 'קַבֵּל', 'קבל', 'qabbēl', 'receber; acolher (Pael)', 'verbo', 'Verbos Essenciais', '/qabbeːl/', 'qab-bêl', {
    root: 'קבל', gender: 'invariável', source: 'CAL (qbl) · Dn 2:6 · Qumran',
  }),
  entry('millel', 'מַלֵּל', 'מלל', 'mallēl', 'falar (Pael)', 'verbo', 'Verbos Essenciais', '/malleːl/', 'mal-lêl', {
    root: 'מלל', gender: 'invariável', source: 'CAL (mll) · Dn 6:22 · Qumran',
  }),
  entry('hode', 'הוֹדֵי', 'הודי', 'hōdē', 'agradecer; louvar; confessar', 'verbo', 'Verbos Essenciais', '/hoːdeː/', 'hô-dê', {
    root: 'ידי', gender: 'invariável', source: 'CAL (ydy) · Dn 2:23 · Qumran',
  }),
  entry('asi', 'אַסִּי', 'אסי', 'ʾassī', 'curar; sarar (Pael)', 'verbo', 'Verbos Essenciais', '/ʔassiː/', 'as-sí', {
    root: 'אסי', gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾsy) · Sokoloff DJPA',
  }),
  entry('paraq', 'פְּרַק', 'פרק', 'pəraq', 'resgatar; livrar; redimir', 'verbo', 'Verbos Essenciais', '/pəraq/', 'pe-ráq', {
    root: 'פרק', gender: 'invariável', source: 'CAL (prq) · Dn 4:24 · Qumran',
  }),
  entry('zera', 'זְרַע', 'זרע', 'zəraʿ', 'semear', 'verbo', 'Verbos Essenciais', '/zəraʕ/', 'ze-rá', {
    root: 'זרע', gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (zrʿ) · Sokoloff DJPA',
  }),
  entry('hatsad', 'חֲצַד', 'חצד', 'ḥăṣad', 'colher; ceifar', 'verbo', 'Verbos Essenciais', '/ħasˤad/', 'rra-tsád', {
    root: 'חצד', gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ḥṣd) · Sokoloff DJPA',
  }),
  entry('paqad', 'פְּקַד', 'פקד', 'pəqad', 'ordenar; encarregar', 'verbo', 'Verbos Essenciais', '/pəqad/', 'pe-qád', {
    root: 'פקד', gender: 'invariável', source: 'CAL (pqd) · Qumran · JPA',
  }),
  entry('male', 'מְלָא', 'מלא', 'məlā', 'encher; cumprir-se', 'verbo', 'Verbos Essenciais', '/məlaː/', 'me-lá', {
    root: 'מלי', gender: 'invariável', source: 'CAL (mlʾ) · Dn 2:35 · Qumran',
  }),
  entry('tab-repent', 'תָּב', 'תב', 'tāb', 'voltar; arrepender-se', 'verbo', 'Verbos Essenciais', '/taːβ/', 'táv', {
    root: 'תוב', gender: 'invariável', source: 'CAL (twb) · Dn 4:31 · Qumran',
  }),

  // === ADJETIVOS ===
  entry('qaddish', 'קַדִּישׁ', 'קדיש', 'qaddīš', 'santo; consagrado', 'adjetivo', 'Adjetivos', '/qaddiːʃ/', 'qad-dísh', {
    root: 'קדש', gender: 'masculino', source: 'CAL (qdš) · Dn 4:5 · Qumran',
  }),
  entry('tsaddiq', 'צַדִּיק', 'צדיק', 'ṣaddīq', 'justo; íntegro', 'adjetivo', 'Adjetivos', '/sˤaddiːq/', 'tsad-díq', {
    root: 'צדק', gender: 'masculino', source: 'CAL (ṣdq) · Qumran · JPA',
  }),
  entry('hakkim', 'חַכִּים', 'חכים', 'ḥakkīm', 'sábio', 'adjetivo', 'Adjetivos', '/ħakkiːm/', 'rrak-kím', {
    root: 'חכם', gender: 'masculino', source: 'CAL (ḥkm) · Dn 2:12 · Qumran',
  }),
  entry('hadat', 'חֲדַת', 'חדת', 'ḥădat', 'novo', 'adjetivo', 'Adjetivos', '/ħadat/', 'rra-dát', {
    gender: 'masculino', source: 'CAL (ḥdt) · Ed 6:4 · Qumran',
  }),
  entry('attiq', 'עַתִּיק', 'עתיק', 'ʿattīq', 'antigo; idoso', 'adjetivo', 'Adjetivos', '/ʕattiːq/', 'at-tíq', {
    gender: 'masculino', source: 'CAL (ʿtq) · Dn 7:9 · Qumran',
  }),
  entry('qerib', 'קְרִיב', 'קריב', 'qərīb', 'próximo; perto', 'adjetivo', 'Adjetivos', '/qəriːβ/', 'qe-rív', {
    root: 'קרב', gender: 'masculino', source: 'CAL (qrb) · Qumran · JPA',
  }),
  entry('rehiq', 'רְחִיק', 'רחיק', 'rəḥīq', 'distante; longe', 'adjetivo', 'Adjetivos', '/rəħiːq/', 're-rríq', {
    root: 'רחק', gender: 'masculino', source: 'CAL (rḥq) · Ed 6:6 · Qumran',
  }),
  entry('ram', 'רָם', 'רם', 'rām', 'alto; elevado', 'adjetivo', 'Adjetivos', '/raːm/', 'rám', {
    root: 'רום', gender: 'masculino', source: 'CAL (rwm) · Dn 2:35 · Qumran',
  }),
  entry('ammiq', 'עַמִּיק', 'עמיק', 'ʿammīq', 'profundo', 'adjetivo', 'Adjetivos', '/ʕammiːq/', 'am-míq', {
    gender: 'masculino', source: 'CAL (ʿmq) · Dn 2:22',
  }),
  entry('misken', 'מִסְכֵּן', 'מסכן', 'miskēn', 'pobre; necessitado', 'adjetivo', 'Adjetivos', '/miskeːn/', 'mis-kên', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (mskn) · Sokoloff DJPA',
  }),
  entry('attir', 'עַתִּיר', 'עתיר', 'ʿattīr', 'rico', 'adjetivo', 'Adjetivos', '/ʕattiːr/', 'at-tír', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʿtyr) · Sokoloff DJPA',
  }),
  entry('taqqip', 'תַּקִּיף', 'תקיף', 'taqqīp', 'forte; poderoso', 'adjetivo', 'Adjetivos', '/taqqiːf/', 'taq-qíf', {
    root: 'תקף', gender: 'masculino', source: 'CAL (tqp) · Dn 2:40 · Qumran',
  }),
  entry('shappir', 'שַׁפִּיר', 'שפיר', 'šappīr', 'belo; bom; agradável', 'adjetivo', 'Adjetivos', '/ʃappiːr/', 'shap-pír', {
    gender: 'masculino', source: 'CAL (špr) · Dn 4:9 · Qumran',
  }),
  entry('qeshe', 'קְשֵׁא', 'קשא', 'qəšē', 'duro; difícil; severo', 'adjetivo', 'Adjetivos', '/qəʃeː/', 'qe-shê', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (qšy) · Sokoloff DJPA',
  }),
  entry('hay', 'חַי', 'חי', 'ḥay', 'vivo; vivente', 'adjetivo', 'Adjetivos', '/ħaj/', 'rrái', {
    gender: 'masculino', source: 'CAL (ḥy) · Dn 4:14 · Qumran',
  }),
  entry('segi', 'שַׂגִּיא', 'שגיא', 'śaggīʾ', 'muito; numeroso; grande', 'adjetivo', 'Adjetivos', '/saɡɡiː/', 'sag-guí', {
    gender: 'masculino', source: 'CAL (śgy) · Dn 2:12 · Qumran',
  }),
  entry('kepen', 'כְּפֵן', 'כפן', 'kəpēn', 'faminto; com fome', 'adjetivo', 'Adjetivos', '/kəfeːn/', 'ke-fên', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (kpn) · Sokoloff DJPA',
  }),
  entry('tsehe', 'צְהֵי', 'צהי', 'ṣəhē', 'sedento; com sede', 'adjetivo', 'Adjetivos', '/sˤəheː/', 'tse-hê', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ṣhy) · Sokoloff DJPA',
  }),

  // === PRONOMES, ADVÉRBIOS E PARTÍCULAS ===
  entry('kol', 'כֹּל', 'כל', 'kōl (kullā)', 'todo; toda; tudo', 'pronome', 'Pronomes e Partículas', '/koːl/', 'kôl', {
    gender: 'invariável', source: 'CAL (kl) · Dn 2:10 · Qumran',
  }),
  entry('al-prep', 'עַל', 'על', 'ʿal', 'sobre; acerca de; contra', 'preposição', 'Pronomes e Partículas', '/ʕal/', 'ál', {
    gender: 'invariável', source: 'CAL (ʿl) · Dn 2:4 · Qumran',
  }),
  entry('im', 'עִם', 'עם', 'ʿim', 'com', 'preposição', 'Pronomes e Partículas', '/ʕim/', 'ím', {
    gender: 'invariável', source: 'CAL (ʿm) · Dn 2:11 · Qumran',
  }),
  entry('min', 'מִן', 'מן', 'min', 'de; desde; mais que', 'preposição', 'Pronomes e Partículas', '/min/', 'mín', {
    gender: 'invariável', source: 'CAL (mn) · Dn 2:16 · Qumran',
  }),
  entry('ben', 'בֵּין', 'בין', 'bēn', 'entre', 'preposição', 'Pronomes e Partículas', '/beːn/', 'bên', {
    gender: 'invariável', source: 'CAL (byn) · Dn 7:8 · Qumran',
  }),
  entry('tehot', 'תְּחוֹת', 'תחות', 'təḥōt', 'debaixo de; sob', 'preposição', 'Pronomes e Partículas', '/təħoːt/', 'te-rrôt', {
    gender: 'invariável', source: 'CAL (tḥwt) · Dn 4:9 · Qumran',
  }),
  entry('qodam', 'קֳדָם', 'קדם', 'qŏdām', 'diante de; na presença de', 'preposição', 'Pronomes e Partículas', '/qodaːm/', 'qo-dám', {
    gender: 'invariável', source: 'CAL (qdm) · Dn 2:6 · Qumran',
  }),
  entry('batar', 'בָּתַר', 'בתר', 'bātar', 'depois de; após', 'preposição', 'Pronomes e Partículas', '/baːtar/', 'bá-tar', {
    gender: 'invariável', source: 'CAL (btr) · Dn 2:39 · Qumran',
  }),
  entry('in-cond', 'אִן', 'אן', 'ʾin', 'se (condicional)', 'partícula', 'Pronomes e Partículas', '/ʔin/', 'ín', {
    gender: 'invariável', source: 'CAL (ʾn) · Dn 2:5 · Qumran',
  }),
  entry('kad', 'כַּד', 'כד', 'kad', 'quando; enquanto', 'partícula', 'Pronomes e Partículas', '/kad/', 'kád', {
    gender: 'invariável', source: 'CAL (kd) · Qumran · JPA',
  }),
  entry('ella', 'אֶלָּא', 'אלא', 'ʾellā', 'mas; senão; exceto', 'partícula', 'Pronomes e Partículas', '/ʔellaː/', 'el-lá', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (ʾlh) · Sokoloff DJPA',
  }),
  entry('aw', 'אוֹ', 'או', 'ʾō', 'ou', 'partícula', 'Pronomes e Partículas', '/ʔoː/', 'ô', {
    gender: 'invariável', source: 'CAL (ʾw) · Qumran · JPA',
  }),
  entry('ha-behold', 'הָא', 'הא', 'hāʾ', 'eis!; olha!', 'partícula', 'Pronomes e Partículas', '/haː/', 'há', {
    gender: 'invariável', source: 'CAL (hʾ) · Dn 3:25 · Qumran',
  }),
  entry('kean', 'כְּעַן', 'כען', 'kəʿan', 'agora', 'advérbio', 'Pronomes e Partículas', '/kəʕan/', 'ke-án', {
    gender: 'invariável', source: 'CAL (kʿn) · Dn 2:23 · Qumran',
  }),
  entry('tamman', 'תַּמָּן', 'תמן', 'tammān', 'ali; lá', 'advérbio', 'Pronomes e Partículas', '/tammaːn/', 'tam-mán', {
    gender: 'invariável', source: 'CAL (tmn) · Ed 5:17 · Qumran',
  }),
  entry('haka', 'הָכָא', 'הכא', 'hākā', 'aqui', 'advérbio', 'Pronomes e Partículas', '/haːxaː/', 'há-khá', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (hkʾ) · Sokoloff DJPA',
  }),
  entry('tub', 'תּוּב', 'תוב', 'tūb', 'novamente; outra vez; além disso', 'advérbio', 'Pronomes e Partículas', '/tuːβ/', 'túv', {
    gender: 'invariável', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (twb) · Sokoloff DJPA',
  }),
  entry('haden', 'הָדֵין', 'הדין', 'hādēn', 'este (demonstrativo masc. JPA)', 'pronome', 'Pronomes e Partículas', '/haːdeːn/', 'há-dên', {
    gender: 'masculino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (hdyn) · Sokoloff DJPA',
  }),
  entry('hada', 'הָדָא', 'הדא', 'hādā', 'esta (demonstrativo fem. JPA)', 'pronome', 'Pronomes e Partículas', '/haːdaː/', 'há-dá', {
    gender: 'feminino', dialect: 'Judaico Palestinense Tardio (JPA)', attestation: 'jpa_tardio', source: 'CAL (hdʾ) · Sokoloff DJPA',
  }),
  entry('innun', 'אִנּוּן', 'אנון', 'ʾinnūn', 'eles (pronome 3ª masc. plural)', 'pronome', 'Pronomes e Partículas', '/ʔinnuːn/', 'in-nún', {
    gender: 'masculino', source: 'CAL (ʾnwn) · Dn 2:44 · Qumran',
  }),
  entry('antun', 'אַנְתּוּן', 'אנתון', 'ʾantūn', 'vós (pronome 2ª masc. plural)', 'pronome', 'Pronomes e Partículas', '/ʔantuːn/', 'an-tún', {
    gender: 'masculino', source: 'CAL (ʾntwn) · Dn 2:8 · Qumran',
  }),
  entry('we-conj', 'וְ-', 'ו-', 'wə-', 'e (conjunção prefixada)', 'partícula', 'Pronomes e Partículas', '/wə/', 'we-', {
    gender: 'invariável', source: 'CAL (w) · Geral',
  }),

  // === EXPRESSÕES, TERMOS E TOPÔNIMOS DOS EVANGELHOS ===
  entry('qorban', 'קָרְבָּן', 'קרבן', 'qorbān', 'oferta consagrada a Deus ("Corbã")', 'substantivo', 'Expressões dos Evangelhos', '/qorbaːn/', 'qor-bán', {
    root: 'קרב', gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 7:11 (κορβαν) · CAL (qrbn)',
  }),
  entry('golgota', 'גֻּלְגֻּלְתָּא', 'גלגלתא', 'gulgultā', 'crânio; lugar da caveira (Gólgota)', 'nome próprio', 'Expressões dos Evangelhos', '/ɡulɡultaː/', 'gul-gul-tá', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 15:22 (γολγοθα) · CAL (glgl)',
  }),
  entry('gat-shemane', 'גַּת שְׁמָנֵי', 'גת שמני', 'gat šəmānē', 'lagar de azeite (Getsêmani)', 'nome próprio', 'Expressões dos Evangelhos', '/ɡat ʃəmaːneː/', 'gat she-má-nê', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mc 14:32 (γεθσημανι) · CAL',
  }),
  entry('haqal-dema', 'חֲקַל דְּמָא', 'חקל דמא', 'ḥăqal dəmā', 'campo de sangue (Hacéldama)', 'nome próprio', 'Expressões dos Evangelhos', '/ħaqal dəmaː/', 'rra-qál de-má', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'At 1:19 (ακελδαμαχ) · CAL (ḥql)',
  }),
  entry('gabbata', 'גַּבְּתָא', 'גבתא', 'gabbətā', 'lugar elevado / calçada (Gábata)', 'nome próprio', 'Expressões dos Evangelhos', '/ɡabbətaː/', 'gab-be-tá', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Jo 19:13 (γαββαθα) · CAL (gbh)',
  }),
  entry('raqa', 'רֵיקָא', 'ריקא', 'rēqā', 'vazio; insensato (insulto "raca")', 'adjetivo', 'Expressões dos Evangelhos', '/reːqaː/', 'rê-qá', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mt 5:22 (ρακα) · CAL (ryq)',
  }),
  entry('bet-sayda', 'בֵּית צַיָּדָא', 'בית צידא', 'bēt ṣayyādā', 'casa da pesca/caça (Betsaida)', 'nome próprio', 'Expressões dos Evangelhos', '/beːt sˤajjaːdaː/', 'bêt tsai-yá-dá', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Evangelhos (βηθσαιδα) · CAL',
  }),
  entry('tabita', 'טָבִיתָא', 'טביתא', 'ṭābītā', 'gazela (nome Tabita; gr. Dorcas)', 'nome próprio', 'Expressões dos Evangelhos', '/tˤaːβiːtaː/', 'tá-ví-tá', {
    gender: 'feminino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'At 9:36 (ταβιθα) · CAL (ṭby)',
  }),
  entry('bar-yona', 'בַּר יוֹנָא', 'בר יונא', 'bar yōnā', 'filho de Jonas (epíteto de Simão Pedro)', 'nome próprio', 'Expressões dos Evangelhos', '/bar joːnaː/', 'bar yô-ná', {
    gender: 'masculino', dialect: 'Aramaico dos Evangelhos (grego)', attestation: 'atestado_em_evangelhos', period: 'Séc. I d.C.', source: 'Mt 16:17 (βαριωνα) · CAL',
  }),
];
