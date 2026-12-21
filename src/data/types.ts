export type AttestationLevel =
  | 'atestado_diretamente'
  | 'atestado_em_evangelhos'
  | 'atestado_em_qumran'
  | 'jpa_tardio'
  | 'aramaico_biblico'
  | 'reconstrucao_academica';

export type DialectTag =
  | 'Judaico Palestinense (séc. I)'
  | 'Aramaico dos Evangelhos (grego)'
  | 'Qumran / Mar Morto (séc. II a.C.–I d.C.)'
  | 'Judaico Palestinense Tardio (JPA)'
  | 'Aramaico Imperial / Bíblico'
  | 'Siríaco (comparativo)';

export type ConfidenceLevel = 'alta' | 'media' | 'reconstruida';

export interface AudioMetadata {
  /** Relative URL inside /public/audio/... if a verified recording is bundled */
  bundledAudioUrl: string | null;
  dialect: DialectTag;
  historicalPeriod: string;
  pronunciationBasis: string;
  confidenceLevel: ConfidenceLevel;
  speakerAttribution?: string;
  license?: string;
  ipa: string;
  portugueseGuide: string;
  articulationNotes?: string;
}

export interface AramaicLetter {
  id: string;
  order: number;
  glyph: string;
  finalGlyph?: string;
  nameAramaic: string;
  nameTranslit: string;
  namePt: string;
  soundIpa: string;
  soundPt: string;
  numericValue: number;
  begadkefat?: boolean;
  guttural?: boolean;
  materLectionis?: boolean;
  galileanNote: string;
  strokeDirection: string;
  exampleAramaicPointed: string;
  exampleAramaicUnpointed: string;
  exampleTranslit: string;
  exampleMeaning: string;
  audio: AudioMetadata;
}

export type WordClass =
  | 'substantivo'
  | 'verbo'
  | 'pronome'
  | 'adjetivo'
  | 'advérbio'
  | 'preposição'
  | 'partícula'
  | 'numeral'
  | 'expressão'
  | 'nome próprio';

export type DictionaryCategory =
  | 'Saudações'
  | 'Família e Pessoas'
  | 'Números'
  | 'Cotidiano e Objetos'
  | 'Natureza e Tempo'
  | 'Verbos Essenciais'
  | 'Adjetivos'
  | 'Pronomes e Partículas'
  | 'Expressões dos Evangelhos';

export interface DictionaryExample {
  aramaicPointed: string;
  aramaicUnpointed: string;
  transliteration: string;
  translationPt: string;
  note?: string;
}

export interface DictionaryEntry {
  id: string;
  aramaicPointed: string;
  aramaicUnpointed: string;
  root?: string;
  transliteration: string;
  meaningPt: string;
  wordClass: WordClass;
  gender?: 'masculino' | 'feminino' | 'comum' | 'invariável';
  forms?: {
    label: string;
    aramaicPointed: string;
    aramaicUnpointed: string;
    transliteration: string;
  }[];
  category: DictionaryCategory;
  examples: DictionaryExample[];
  audio: AudioMetadata;
  dialect: DialectTag;
  historicalPeriod: string;
  sourceAttribution: string;
  attestation: AttestationLevel;
  scholarlyNote?: string;
}

export interface LessonExample {
  aramaicPointed: string;
  aramaicUnpointed: string;
  transliteration: string;
  translationPt: string;
  literalPt?: string;
  grammarNote?: string;
  audio: AudioMetadata;
}

export type ExerciseType =
  | 'multiple_choice'
  | 'matching'
  | 'letter_recognition'
  | 'alphabet_order'
  | 'translation'
  | 'sentence_build'
  | 'fill_blank'
  | 'listening_phonetic';

export interface MatchingPair {
  id: string;
  left: string;
  leftIsAramaic?: boolean;
  right: string;
}

export interface ExerciseItem {
  id: string;
  type: ExerciseType;
  prompt: string;
  topicTag: string;
  aramaicPromptPointed?: string;
  aramaicPromptUnpointed?: string;
  translitHint?: string;
  options?: string[];
  optionsAreAramaic?: boolean;
  correctAnswer?: string;
  acceptedAnswers?: string[];
  /** For matching */
  pairs?: MatchingPair[];
  /** For alphabet_order or sentence_build */
  tiles?: string[];
  tilesAreAramaic?: boolean;
  correctSequence?: string[];
  /** For audio-aware phonetic exercises */
  audio?: AudioMetadata;
  explanationPt: string;
  dialectNote?: string;
}

export interface DialogueLine {
  speaker: string;
  aramaicPointed: string;
  aramaicUnpointed: string;
  transliteration: string;
  translationPt: string;
  note?: string;
}

export interface WordGloss {
  aramaicPointed: string;
  aramaicUnpointed: string;
  transliteration: string;
  glossPt: string;
  morphology: string;
}

export interface DialectComparisonRow {
  meaningPt: string;
  galilean: string;
  biblical: string;
  syriac: string;
  note: string;
}

export interface Lesson {
  id: string;
  levelId: number;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  dialectBasis: DialectTag;
  historicalPeriod: string;
  introduction: string;
  explanationSections: {
    heading: string;
    body: string;
    keyPoint?: string;
  }[];
  examples: LessonExample[];
  dialogue?: {
    title: string;
    reconstructionNotice: string;
    lines: DialogueLine[];
  };
  wordByWord?: {
    title: string;
    sourceNote: string;
    translationPt: string;
    words: WordGloss[];
  };
  dialectTable?: DialectComparisonRow[];
  includeLetterPad?: boolean;
  exercises: ExerciseItem[];
  assessment: ExerciseItem[];
  passingScorePercent: number;
}

export interface CourseLevel {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
  lessons: Lesson[];
}

export interface GrammarTopic {
  id: string;
  order: number;
  title: string;
  summary: string;
  dialectScope: string;
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
    aramaicColIndices?: number[];
  };
  examples: {
    aramaicPointed: string;
    aramaicUnpointed: string;
    transliteration: string;
    translationPt: string;
    note?: string;
  }[];
  caution?: string;
}

export interface TranslationExercise {
  id: string;
  direction: 'pt_to_arc' | 'arc_to_pt' | 'sentence_build';
  levelId: number;
  promptPt: string;
  sourceAramaicPointed?: string;
  sourceAramaicUnpointed?: string;
  sourceTranslit?: string;
  referenceAramaicPointed: string;
  referenceAramaicUnpointed: string;
  referenceTranslit: string;
  referencePt: string;
  acceptedInputs: string[];
  wordTiles?: string[];
  correctTileOrder?: string[];
  wordBreakdown: WordGloss[];
  attestation: AttestationLevel;
  uncertaintyNote: string;
  sourceAttribution: string;
}

export interface PlacementQuestion {
  id: string;
  levelTested: number;
  prompt: string;
  aramaicPointed?: string;
  aramaicUnpointed?: string;
  options: string[];
  optionsAreAramaic?: boolean;
  correctAnswer: string;
  explanationPt: string;
}

export interface RevisionItem {
  id: string;
  prompt: string;
  answer: string;
  aramaicPointed?: string;
  aramaicUnpointed?: string;
  translit?: string;
  topicTag: string;
  explanationPt: string;
  wrongCount: number;
  correctStreak: number;
  dueAt: number;
}

export interface LessonCompletion {
  lessonId: string;
  completedAt: number;
  bestScorePercent: number;
  attempts: number;
  passed: boolean;
}

export interface AppPreferences {
  theme: 'light' | 'dark';
  showVowels: boolean;
  showTransliteration: boolean;
}

export interface StudentProgress {
  version: number;
  unlockedMaxLevel: number;
  hasCompletedTour: boolean;
  completedLessons: Record<string, LessonCompletion>;
  revisionQueue: Record<string, RevisionItem>;
  bookmarks: {
    dictionaryIds: string[];
    grammarIds: string[];
  };
  placementResult: {
    completedAt: number;
    score: number;
    total: number;
    recommendedLevel: number;
  } | null;
  lastActivityAt: number;
  preferences: AppPreferences;
}

export type AppView =
  | 'home'
  | 'course'
  | 'dictionary'
  | 'practice'
  | 'grammar'
  | 'progress';

export const ATTESTATION_LABELS: Record<AttestationLevel, string> = {
  atestado_diretamente: 'Atestado diretamente (séc. I)',
  atestado_em_evangelhos: 'Transliterado nos Evangelhos',
  atestado_em_qumran: 'Atestado em Qumran (Mar Morto)',
  jpa_tardio: 'Judaico Palestinense Tardio (séc. III–V)',
  aramaico_biblico: 'Aramaico Bíblico / Imperial',
  reconstrucao_academica: 'Reconstrução acadêmica',
};

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  alta: 'Confiança alta',
  media: 'Confiança média',
  reconstruida: 'Pronúncia reconstruída',
};
