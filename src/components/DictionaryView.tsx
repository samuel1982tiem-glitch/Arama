import { useMemo, useState } from 'react';
import { Search, Bookmark, BookmarkCheck, X } from 'lucide-react';
import { DICTIONARY_ENTRIES, DICTIONARY_CATEGORIES } from '../data/dictionary';
import { DictionaryEntry, ATTESTATION_LABELS } from '../data/types';
import { normalizeAnswer } from '../lib/storage';
import { AramaicText, AramaicBlock } from './AramaicText';
import { AudioNotice } from './AudioNotice';

interface DictionaryViewProps {
  showVowels: boolean;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

const HEB_ALPHABET_FILTERS = ['Todas', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];

export function DictionaryView({
  showVowels,
  bookmarkedIds,
  onToggleBookmark,
}: DictionaryViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Todas');
  const [letterFilter, setLetterFilter] = useState<string>('Todas');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [selected, setSelected] = useState<DictionaryEntry | null>(DICTIONARY_ENTRIES[0]);

  const filtered = useMemo(() => {
    const q = normalizeAnswer(query);
    return DICTIONARY_ENTRIES.filter((entry) => {
      if (category !== 'Todas' && entry.category !== category) return false;
      if (letterFilter !== 'Todas' && !entry.aramaicUnpointed.startsWith(letterFilter)) return false;
      if (onlyBookmarks && !bookmarkedIds.includes(entry.id)) return false;
      if (!q) return true;
      return (
        normalizeAnswer(entry.aramaicUnpointed).includes(q) ||
        normalizeAnswer(entry.transliteration).includes(q) ||
        normalizeAnswer(entry.meaningPt).includes(q) ||
        normalizeAnswer(entry.category).includes(q)
      );
    });
  }, [query, category, letterFilter, onlyBookmarks, bookmarkedIds]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="space-y-1.5">
        <h1 className="font-display text-3xl font-semibold text-[#171816] dark:text-[#eceeeb]">
          Dicionário offline
        </h1>
        <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
          {DICTIONARY_ENTRIES.length} verbetes verificados em fontes acadêmicas (CAL, Sokoloff DJPA, Qumran e transliterações dos Evangelhos). Precisão histórica acima de volume artificial.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7c807a] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar em português, transliteração ou aramaico..."
              className="w-full min-h-[46px] pl-10 pr-10 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#181b19] text-sm text-[#171816] dark:text-[#eceeeb] placeholder:text-[#7c807a] outline-none focus:border-[#1e40af] dark:focus:border-[#60a5fa]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] flex items-center justify-center text-[#7c807a] hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBookmarks((v) => !v)}
            className={`min-h-[46px] px-4 py-2 rounded-lg border text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              onlyBookmarks
                ? 'bg-[#eff6ff] dark:bg-[#172554] border-[#1e40af] dark:border-[#60a5fa] text-[#1e40af] dark:text-[#bfdbfe]'
                : 'bg-white dark:bg-[#181b19] border-[#d6d6d0] dark:border-[#343a36] text-[#3d403b] dark:text-[#c7cbc5]'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Salvos ({bookmarkedIds.length})</span>
          </button>
        </div>

        {/* Category segmented buttons */}
        <div className="flex flex-wrap gap-1.5">
          {DICTIONARY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#171816] text-white dark:bg-[#eceeeb] dark:text-[#101211]'
                  : 'bg-[#ededeb] dark:bg-[#1e221f] text-[#3d403b] dark:text-[#c7cbc5] hover:bg-[#e1e1dc] dark:hover:bg-[#282d29]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Alphabetical Aramaic filter */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {HEB_ALPHABET_FILTERS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLetterFilter(l)}
              className={`min-w-[32px] h-8 px-2 rounded-md text-sm transition-colors cursor-pointer shrink-0 ${
                l !== 'Todas' ? 'font-aramaic text-lg' : 'text-xs font-medium'
              } ${
                letterFilter === l
                  ? 'bg-[#1e40af] text-white dark:bg-[#3b82f6]'
                  : 'bg-transparent text-[#5b5e58] dark:text-[#9ba09a] hover:bg-[#e7e7e2] dark:hover:bg-[#232724]'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Results split view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* List */}
        <div className="lg:col-span-5 rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] divide-y divide-[#e4e4e0] dark:divide-[#282c29] max-h-[640px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-6 text-sm text-[#5b5e58] dark:text-[#9ba09a]">
              Nenhum verbete encontrado com os filtros atuais.
            </div>
          ) : (
            filtered.map((entry) => {
              const isSelected = selected?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelected(entry)}
                  className={`w-full text-left p-4 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#f2f4fa] dark:bg-[#182235]'
                      : 'hover:bg-[#f7f7f5] dark:hover:bg-[#1e221f]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#171816] dark:text-[#eceeeb] truncate">
                      {entry.meaningPt}
                    </div>
                    <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a] flex items-center gap-1.5 truncate">
                      <span className="font-mono text-[#1e40af] dark:text-[#60a5fa]">
                        {entry.transliteration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.wordClass}</span>
                    </div>
                  </div>
                  <AramaicText
                    pointed={entry.aramaicPointed}
                    unpointed={entry.aramaicUnpointed}
                    showVowels={showVowels}
                    size="md"
                    className="shrink-0"
                  />
                </button>
              );
            })
          )}
        </div>

        {/* Detail Card */}
        <div className="lg:col-span-7">
          {selected ? (
            <article className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e4e4e0] dark:border-[#282c29]">
                <AramaicBlock
                  pointed={selected.aramaicPointed}
                  unpointed={selected.aramaicUnpointed}
                  transliteration={selected.transliteration}
                  translationPt={selected.meaningPt}
                  showVowels={showVowels}
                  size="xl"
                />

                <button
                  type="button"
                  onClick={() => onToggleBookmark(selected.id)}
                  aria-label={
                    bookmarkedIds.includes(selected.id)
                      ? 'Remover dos salvos'
                      : 'Salvar verbete'
                  }
                  className="min-w-[44px] min-h-[44px] rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] flex items-center justify-center text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#1e40af] dark:hover:text-[#60a5fa] shrink-0 cursor-pointer"
                >
                  {bookmarkedIds.includes(selected.id) ? (
                    <BookmarkCheck className="w-5 h-5 text-[#1e40af] dark:text-[#60a5fa]" />
                  ) : (
                    <Bookmark className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                <span>Classe: <strong className="text-[#171816] dark:text-[#eceeeb]">{selected.wordClass}</strong></span>
                {selected.gender && (
                  <span>Gênero: <strong className="text-[#171816] dark:text-[#eceeeb]">{selected.gender}</strong></span>
                )}
                {selected.root && (
                  <span>Raiz: <strong lang="arc" dir="rtl" className="font-aramaic text-base text-[#171816] dark:text-[#eceeeb]">{selected.root}</strong></span>
                )}
                <span>Categoria: <strong className="text-[#171816] dark:text-[#eceeeb]">{selected.category}</strong></span>
              </div>

              <AudioNotice
                audio={selected.audio}
                aramaicPointed={selected.aramaicPointed}
                aramaicUnpointed={selected.aramaicUnpointed}
                transliteration={selected.transliteration}
              />

              {selected.forms && selected.forms.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-[#5b5e58] dark:text-[#9ba09a]">
                    Outras formas documentadas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selected.forms.map((f) => (
                      <div
                        key={f.label}
                        className="p-3 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">{f.label}</div>
                          <div className="font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">{f.transliteration}</div>
                        </div>
                        <AramaicText
                          pointed={f.aramaicPointed}
                          unpointed={f.aramaicUnpointed}
                          showVowels={showVowels}
                          size="sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selected.examples.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-[#5b5e58] dark:text-[#9ba09a]">
                    Exemplos de uso
                  </h3>
                  <div className="space-y-2.5">
                    {selected.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] space-y-1"
                      >
                        <AramaicBlock
                          pointed={ex.aramaicPointed}
                          unpointed={ex.aramaicUnpointed}
                          transliteration={ex.transliteration}
                          translationPt={ex.translationPt}
                          showVowels={showVowels}
                          size="md"
                        />
                        {ex.note && (
                          <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a] pt-1">
                            {ex.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selected.scholarlyNote && (
                <p className="text-xs leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
                  <strong className="text-[#171816] dark:text-[#eceeeb]">Nota filológica: </strong>
                  {selected.scholarlyNote}
                </p>
              )}

              <dl className="pt-4 border-t border-[#e4e4e0] dark:border-[#282c29] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Dialeto / variedade</dt>
                  <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{selected.dialect}</dd>
                </div>
                <div>
                  <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Classificação de atestação</dt>
                  <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">
                    {ATTESTATION_LABELS[selected.attestation]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Período</dt>
                  <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{selected.historicalPeriod}</dd>
                </div>
                <div>
                  <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Atribuição de fonte</dt>
                  <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{selected.sourceAttribution}</dd>
                </div>
              </dl>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  );
}
