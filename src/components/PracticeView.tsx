import { useRef, useState } from 'react';
import { Check, X, RotateCcw } from 'lucide-react';
import { TRANSLATION_EXERCISES } from '../data/translation';
import { RevisionItem, ATTESTATION_LABELS } from '../data/types';
import { isAnswerAccepted } from '../lib/storage';
import { AramaicText, AramaicBlock } from './AramaicText';
import { AramaicKeyboard, hasAramaicChars } from './AramaicKeyboard';

interface PracticeViewProps {
  showVowels: boolean;
  revisionQueue: Record<string, RevisionItem>;
  onRevisionAnswer: (item: RevisionItem, wasCorrect: boolean) => void;
}

type PracticeTab = 'revision' | 'pt_to_arc' | 'arc_to_pt' | 'sentence_build';

export function PracticeView({
  showVowels,
  revisionQueue,
  onRevisionAnswer,
}: PracticeViewProps) {
  const dueItems = Object.values(revisionQueue).filter((i) => i.dueAt <= Date.now());
  const [tab, setTab] = useState<PracticeTab>(dueItems.length > 0 ? 'revision' : 'arc_to_pt');
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [tilesChosen, setTilesChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState<{ correct: boolean; message?: string } | null>(null);
  const [revealRevision, setRevealRevision] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const exercises = TRANSLATION_EXERCISES.filter((e) => e.direction === tab);
  const current = exercises.length > 0 ? exercises[idx % exercises.length] : null;
  const currentRev = dueItems[0] ?? null;

  const resetLocal = () => {
    setInput('');
    setTilesChosen([]);
    setChecked(null);
    setRevealRevision(false);
  };

  const handleTabChange = (next: PracticeTab) => {
    setTab(next);
    setIdx(0);
    resetLocal();
  };

  const handleCheckTranslation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!current || !input.trim()) return;
    const ok = isAnswerAccepted(input, current.acceptedInputs);
    setChecked({
      correct: ok,
      message: ok
        ? 'Tradução compatível com a referência acadêmica.'
        : 'Compare sua resposta com a tradução de referência e a análise palavra por palavra abaixo.',
    });
  };

  const handleCheckTiles = () => {
    if (!current || !current.correctTileOrder) return;
    const ok =
      tilesChosen.length === current.correctTileOrder.length &&
      tilesChosen.every((t, i) => t === current.correctTileOrder![i]);
    setChecked({
      correct: ok,
      message: ok
        ? 'Ordem correta!'
        : `Ordem de referência: ${current.referenceAramaicPointed} (${current.referenceTranslit}).`,
    });
  };

  const remainingTiles =
    current?.wordTiles?.filter((t) => {
      const used = tilesChosen.filter((x) => x === t).length;
      const total = (current.wordTiles ?? []).filter((x) => x === t).length;
      return used < total;
    }) ?? [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-[#171816] dark:text-[#eceeeb]">
          Prática e tradução offline
        </h1>
        <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
          Todos os exercícios utilizam apenas frases apoiadas por evidência acadêmica. O ARAMA não usa IA online para inventar traduções livres de frases arbitrárias.
        </p>

        <div className="pt-2 flex flex-wrap gap-1 p-1 bg-[#ededeb] dark:bg-[#1d211e] rounded-lg w-fit">
          {[
            { id: 'revision', label: `Revisão (${dueItems.length})` },
            { id: 'arc_to_pt', label: 'Aramaico → PT' },
            { id: 'pt_to_arc', label: 'PT → Aramaico' },
            { id: 'sentence_build', label: 'Montar frases' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTabChange(t.id as PracticeTab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                tab === t.id
                  ? 'bg-white dark:bg-[#2a2f2b] text-[#171816] dark:text-[#eceeeb] shadow-xs'
                  : 'text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* REVISION TAB */}
      {tab === 'revision' && (
        <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6">
          {!currentRev ? (
            <div className="space-y-2 py-4">
              <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                Fila de revisão em dia
              </h2>
              <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
                Quando você errar algum item em uma lição ou avaliação, ele reaparecerá aqui automaticamente para revisão espaçada.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Revisão pendente · Tema: {currentRev.topicTag} · Acertos seguidos: {currentRev.correctStreak}
              </div>

              <p className="text-base font-medium text-[#171816] dark:text-[#eceeeb]">
                {currentRev.prompt}
              </p>

              {currentRev.aramaicPointed && (
                <div className="py-4 px-5 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] flex justify-center">
                  <AramaicText
                    pointed={currentRev.aramaicPointed}
                    unpointed={currentRev.aramaicUnpointed ?? currentRev.aramaicPointed}
                    showVowels={showVowels}
                    size="lg"
                  />
                </div>
              )}

              {!revealRevision ? (
                <button
                  type="button"
                  onClick={() => setRevealRevision(true)}
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] cursor-pointer"
                >
                  Mostrar resposta
                </button>
              ) : (
                <div className="space-y-4 pt-3 border-t border-[#e4e4e0] dark:border-[#282c29]">
                  <div>
                    <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Resposta esperada</div>
                    <div className="text-base font-semibold text-[#171816] dark:text-[#eceeeb]">
                      {currentRev.answer}
                    </div>
                  </div>
                  <p className="text-sm text-[#3d403b] dark:text-[#c7cbc5]">
                    {currentRev.explanationPt}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onRevisionAnswer(currentRev, false);
                        setRevealRevision(false);
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-lg border border-[#991b1b]/40 text-[#991b1b] dark:text-[#f87171] text-sm font-medium cursor-pointer hover:bg-[#fef2f2] dark:hover:bg-[#2a1414]"
                    >
                      Ainda tenho dúvida
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onRevisionAnswer(currentRev, true);
                        setRevealRevision(false);
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-lg bg-[#166534] text-white text-sm font-medium cursor-pointer hover:opacity-90"
                    >
                      Lembrei corretamente
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TRANSLATION / SENTENCE BUILD TABS */}
      {tab !== 'revision' && current && (
        <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
            <span>
              Exercício {(idx % exercises.length) + 1} de {exercises.length} · Nível {current.levelId}
            </span>
            <span>{ATTESTATION_LABELS[current.attestation]}</span>
          </div>

          <p className="text-base font-medium text-[#171816] dark:text-[#eceeeb]">
            {current.promptPt}
          </p>

          {current.sourceAramaicPointed && (
            <div className="p-4 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29]">
              <AramaicBlock
                pointed={current.sourceAramaicPointed}
                unpointed={current.sourceAramaicUnpointed ?? current.sourceAramaicPointed}
                transliteration={current.sourceTranslit}
                showVowels={showVowels}
                size="lg"
              />
            </div>
          )}

          {(tab === 'arc_to_pt' || tab === 'pt_to_arc') && (
            <form onSubmit={handleCheckTranslation} className="space-y-3">
              <input
                ref={inputRef}
                type="text"
                dir={hasAramaicChars(input) ? 'rtl' : 'ltr'}
                value={input}
                disabled={Boolean(checked)}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  tab === 'pt_to_arc'
                    ? 'Digite em transliteração ou use o teclado aramaico...'
                    : 'Digite a tradução em português...'
                }
                className={`w-full min-h-[48px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-[#f7f7f5] dark:bg-[#121413] text-[#171816] dark:text-[#eceeeb] outline-none focus:border-[#1e40af] dark:focus:border-[#60a5fa] ${
                  hasAramaicChars(input) ? 'font-aramaic text-2xl' : 'text-sm'
                }`}
              />
              {tab === 'pt_to_arc' && !checked && (
                <AramaicKeyboard
                  key={`kb-practice-${current.id}`}
                  value={input}
                  onChange={setInput}
                  inputRef={inputRef}
                  disabled={Boolean(checked)}
                  defaultOpen
                />
              )}
              {!checked && (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
                >
                  Comparar com referência
                </button>
              )}
            </form>
          )}

          {tab === 'sentence_build' && current.wordTiles && (
            <div className="space-y-4">
              <div
                dir="rtl"
                className="min-h-[60px] p-3 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-dashed border-[#c8c8c0] dark:border-[#363c38] flex flex-wrap gap-2 items-center"
              >
                {tilesChosen.length === 0 && (
                  <span className="text-xs text-[#7c807a]">
                    Toque nos blocos abaixo para montar a frase da direita para a esquerda.
                  </span>
                )}
                {tilesChosen.map((tile, i) => (
                  <button
                    key={`${tile}-${i}`}
                    type="button"
                    disabled={Boolean(checked)}
                    onClick={() => setTilesChosen((prev) => prev.filter((_, j) => j !== i))}
                    className="min-h-[44px] px-4 py-1.5 rounded-md bg-[#1e40af] text-white font-aramaic text-2xl cursor-pointer"
                  >
                    {tile}
                  </button>
                ))}
              </div>

              <div dir="rtl" className="flex flex-wrap gap-2">
                {remainingTiles.map((tile, i) => (
                  <button
                    key={`${tile}-pool-${i}`}
                    type="button"
                    disabled={Boolean(checked)}
                    onClick={() => setTilesChosen((prev) => [...prev, tile])}
                    className="min-h-[44px] px-4 py-1.5 rounded-md border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#202421] font-aramaic text-2xl text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af] dark:hover:border-[#60a5fa] cursor-pointer"
                  >
                    {tile}
                  </button>
                ))}
              </div>

              {!checked && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={tilesChosen.length !== (current.correctTileOrder?.length ?? 0)}
                    onClick={handleCheckTiles}
                    className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
                  >
                    Verificar frase
                  </button>
                  {tilesChosen.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setTilesChosen([])}
                      className="min-h-[44px] px-3 py-2 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Limpar
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Breakdown & reference after checking */}
          {checked && (
            <div className="space-y-4 pt-4 border-t border-[#e4e4e0] dark:border-[#282c29]">
              <div
                className={`flex items-start gap-2.5 text-sm font-medium ${
                  checked.correct
                    ? 'text-[#166534] dark:text-[#4ade80]'
                    : 'text-[#92400e] dark:text-[#fbbf24]'
                }`}
              >
                {checked.correct ? <Check className="w-4 h-4 mt-0.5 shrink-0" /> : <X className="w-4 h-4 mt-0.5 shrink-0" />}
                <span>{checked.message}</span>
              </div>

              <div className="p-4 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29]">
                <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a] mb-1">
                  Tradução de referência
                </div>
                <AramaicBlock
                  pointed={current.referenceAramaicPointed}
                  unpointed={current.referenceAramaicUnpointed}
                  transliteration={current.referenceTranslit}
                  translationPt={current.referencePt}
                  showVowels={showVowels}
                  size="lg"
                />
              </div>

              {/* Word-by-word explanation */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#e4e4e0] dark:border-[#282c29] text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                      <th className="py-2 pr-3 font-medium">Palavra</th>
                      <th className="py-2 px-3 font-medium">Translit.</th>
                      <th className="py-2 px-3 font-medium">Sentido</th>
                      <th className="py-2 pl-3 font-medium">Análise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                    {current.wordBreakdown.map((w, i) => (
                      <tr key={i}>
                        <td className="py-2 pr-3">
                          <AramaicText
                            pointed={w.aramaicPointed}
                            unpointed={w.aramaicUnpointed}
                            showVowels={showVowels}
                            size="sm"
                          />
                        </td>
                        <td className="py-2 px-3 font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">
                          {w.transliteration}
                        </td>
                        <td className="py-2 px-3 text-[#171816] dark:text-[#eceeeb]">{w.glossPt}</td>
                        <td className="py-2 pl-3 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                          {w.morphology}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a] space-y-1">
                <p>
                  <strong className="text-[#171816] dark:text-[#eceeeb]">Nota de incerteza / evidência: </strong>
                  {current.uncertaintyNote}
                </p>
                <p>Fonte: {current.sourceAttribution}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIdx((i) => i + 1);
                  resetLocal();
                }}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#171816] text-white dark:bg-[#eceeeb] dark:text-[#101211] text-sm font-medium cursor-pointer hover:opacity-90"
              >
                Próximo exercício
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
