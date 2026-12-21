import { useState } from 'react';
import { Bookmark, BookmarkCheck, Eye, EyeOff } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammar';
import { AramaicBlock } from './AramaicText';

interface GrammarViewProps {
  showVowels: boolean;
  onToggleVowels: () => void;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
}

export function GrammarView({
  showVowels,
  onToggleVowels,
  bookmarkedIds,
  onToggleBookmark,
}: GrammarViewProps) {
  const [selectedId, setSelectedId] = useState(GRAMMAR_TOPICS[0].id);
  const topic = GRAMMAR_TOPICS.find((t) => t.id === selectedId) ?? GRAMMAR_TOPICS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#e4e4e0] dark:border-[#282c29]">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold text-[#171816] dark:text-[#eceeeb]">
            Gramática histórica
          </h1>
          <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
            Referência concisa de morfologia, sintaxe e comparação dialetal para consulta durante os estudos.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleVowels}
          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#181b19] text-xs font-medium text-[#3d403b] dark:text-[#c7cbc5] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          {showVowels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showVowels ? 'Vogais visíveis' : 'Sem vogais (séc. I)'}</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <nav
          aria-label="Tópicos de gramática"
          className="lg:col-span-4 rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] divide-y divide-[#e4e4e0] dark:divide-[#282c29]"
        >
          {GRAMMAR_TOPICS.map((t) => {
            const active = t.id === topic.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={`w-full text-left p-4 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#f2f4fa] dark:bg-[#182235]'
                    : 'hover:bg-[#f7f7f5] dark:hover:bg-[#1e221f]'
                }`}
              >
                <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                  0{t.order}. {t.dialectScope}
                </div>
                <div className="text-sm font-semibold text-[#171816] dark:text-[#eceeeb] mt-0.5">
                  {t.title}
                </div>
              </button>
            );
          })}
        </nav>

        <article className="lg:col-span-8 rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e4e4e0] dark:border-[#282c29]">
            <div className="space-y-1">
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                {topic.dialectScope}
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                {topic.title}
              </h2>
              <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
                {topic.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleBookmark(topic.id)}
              aria-label={bookmarkedIds.includes(topic.id) ? 'Remover marcador' : 'Salvar tópico'}
              className="min-w-[44px] min-h-[44px] rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] flex items-center justify-center text-[#5b5e58] dark:text-[#9ba09a] shrink-0 cursor-pointer"
            >
              {bookmarkedIds.includes(topic.id) ? (
                <BookmarkCheck className="w-5 h-5 text-[#1e40af] dark:text-[#60a5fa]" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>
          </div>

          <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
            {topic.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {topic.table && (
            <div className="overflow-x-auto pt-1">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[480px]">
                <thead>
                  <tr className="border-b border-[#e4e4e0] dark:border-[#282c29] text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                    {topic.table.headers.map((h) => (
                      <th key={h} className="py-2 pr-3 font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                  {topic.table.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => {
                        const isArc = topic.table?.aramaicColIndices?.includes(ci);
                        return (
                          <td
                            key={ci}
                            className={`py-2.5 pr-3 ${
                              isArc
                                ? 'text-[#171816] dark:text-[#eceeeb] font-medium'
                                : 'text-[#3d403b] dark:text-[#c7cbc5]'
                            }`}
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {topic.examples.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs font-semibold text-[#5b5e58] dark:text-[#9ba09a]">
                Exemplos comentados
              </h3>
              {topic.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] space-y-1"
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
          )}

          {topic.caution && (
            <p className="text-xs leading-relaxed text-[#92400e] dark:text-[#fbbf24] pt-2 border-t border-[#e4e4e0] dark:border-[#282c29]">
              Atenção metodológica: {topic.caution}
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
