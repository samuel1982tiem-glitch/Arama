import { useRef, useState } from 'react';
import { Check, X, RotateCcw, Keyboard } from 'lucide-react';
import { ExerciseItem } from '../data/types';
import { isAnswerAccepted } from '../lib/storage';
import { AramaicText } from './AramaicText';
import { AudioNotice } from './AudioNotice';
import { AramaicKeyboard, hasAramaicChars } from './AramaicKeyboard';

interface ExerciseRunnerProps {
  items: ExerciseItem[];
  showVowels: boolean;
  mode: 'practice' | 'assessment';
  onItemAnswered?: (item: ExerciseItem, isCorrect: boolean) => void;
  onComplete: (scorePercent: number, correctCount: number, total: number) => void;
}

export function ExerciseRunner({
  items,
  showVowels,
  mode,
  onItemAnswered,
  onComplete,
}: ExerciseRunnerProps) {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [fillTypingMode, setFillTypingMode] = useState(false);
  const [chosenTiles, setChosenTiles] = useState<string[]>([]);
  const [matchingLeft, setMatchingLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);
  const textInputRef = useRef<HTMLInputElement | null>(null);

  if (items.length === 0) {
    return null;
  }

  const item = items[index];
  const isLast = index === items.length - 1;

  const finishAnswer = (isCorrect: boolean, customMessage?: string) => {
    setFeedback({
      correct: isCorrect,
      message: customMessage ?? item.explanationPt,
    });
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }
    onItemAnswered?.(item, isCorrect);
  };

  const handleOptionCheck = (option: string) => {
    if (feedback) return;
    setSelectedOption(option);
    const isCorrect = option === item.correctAnswer;
    finishAnswer(
      isCorrect,
      isCorrect ? item.explanationPt : `Resposta esperada: ${item.correctAnswer}. ${item.explanationPt}`
    );
  };

  const handleTranslationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback || !textInput.trim()) return;
    const accepted = item.acceptedAnswers ?? (item.correctAnswer ? [item.correctAnswer] : []);
    const isCorrect = isAnswerAccepted(textInput, accepted);
    finishAnswer(
      isCorrect,
      isCorrect
        ? `Correto! ${item.explanationPt}`
        : `Resposta de referência: ${item.correctAnswer ?? accepted[0]}. ${item.explanationPt}`
    );
  };

  const handleTileToggle = (tile: string, adding: boolean) => {
    if (feedback) return;
    if (adding) {
      setChosenTiles((prev) => [...prev, tile]);
    } else {
      const idx = chosenTiles.indexOf(tile);
      if (idx !== -1) {
        setChosenTiles((prev) => prev.filter((_, i) => i !== idx));
      }
    }
  };

  const handleSequenceCheck = () => {
    if (feedback || !item.correctSequence) return;
    const isCorrect =
      chosenTiles.length === item.correctSequence.length &&
      chosenTiles.every((t, i) => t === item.correctSequence![i]);
    const refText = item.correctSequence.join(' · ');
    finishAnswer(
      isCorrect,
      isCorrect
        ? `Sequência correta! ${item.explanationPt}`
        : `Ordem esperada: ${refText}. ${item.explanationPt}`
    );
  };

  const handleMatchRight = (pairId: string) => {
    if (feedback || !matchingLeft || matchedIds.includes(pairId)) return;
    if (matchingLeft === pairId) {
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setMatchingLeft(null);
      setMatchError(null);
      if (item.pairs && next.length === item.pairs.length) {
        finishAnswer(true, `Todas as combinações corretas! ${item.explanationPt}`);
      }
    } else {
      setMatchError('Esses dois itens não correspondem. Tente novamente.');
      setMatchingLeft(null);
    }
  };

  const handleNext = () => {
    if (isLast) {
      const total = items.length;
      const pct = Math.round((correctCount / total) * 100);
      onComplete(pct, correctCount, total);
      return;
    }
    setIndex((i) => i + 1);
    setSelectedOption(null);
    setTextInput('');
    setFillTypingMode(false);
    setChosenTiles([]);
    setMatchingLeft(null);
    setMatchedIds([]);
    setMatchError(null);
    setFeedback(null);
  };

  const remainingTiles = (item.tiles ?? []).filter((t) => {
    const usedCount = chosenTiles.filter((x) => x === t).length;
    const totalCount = (item.tiles ?? []).filter((x) => x === t).length;
    return usedCount < totalCount;
  });

  // Deterministic shuffled right column for matching so it stays stable during clicks
  const rightPairs = item.pairs
    ? [...item.pairs].sort((a, b) => a.right.localeCompare(b.right, 'pt-BR'))
    : [];

  return (
    <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#e4e4e0] dark:border-[#282c29]">
        <div className="flex items-center gap-2 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
          <span className="font-medium text-[#171816] dark:text-[#eceeeb]">
            {mode === 'assessment' ? 'Avaliação' : 'Exercício'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {index + 1} de {items.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.topicTag}</span>
        </div>
        <span className="font-mono text-xs tabular-nums text-[#5b5e58] dark:text-[#9ba09a]">
          Acertos: {correctCount}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        <p className="text-base font-medium text-[#171816] dark:text-[#eceeeb] leading-relaxed">
          {item.prompt}
        </p>

        {item.aramaicPromptPointed && (
          <div className="py-4 px-5 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] flex flex-col items-center justify-center gap-1">
            <AramaicText
              pointed={item.aramaicPromptPointed}
              unpointed={item.aramaicPromptUnpointed ?? item.aramaicPromptPointed}
              showVowels={showVowels}
              size={item.type === 'letter_recognition' ? 'xl' : 'lg'}
            />
            {item.translitHint && (
              <span className="font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">
                {item.translitHint}
              </span>
            )}
          </div>
        )}

        {item.type === 'listening_phonetic' && item.audio && (
          <AudioNotice
            audio={item.audio}
            aramaicPointed={item.aramaicPromptPointed}
            aramaicUnpointed={item.aramaicPromptUnpointed}
            transliteration={item.translitHint}
            compact={false}
          />
        )}

        {/* Multiple choice / letter recognition / fill_blank / listening_phonetic */}
        {(item.type === 'multiple_choice' ||
          item.type === 'letter_recognition' ||
          (item.type === 'fill_blank' && !fillTypingMode) ||
          item.type === 'listening_phonetic') &&
          item.options && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.options.map((opt) => {
                  const isSelected = selectedOption === opt;
                  const isCorrectOpt = feedback && opt === item.correctAnswer;
                  const isWrongSelected = feedback && isSelected && !feedback.correct;

                  let cls =
                    'bg-[#f7f7f5] dark:bg-[#202421] border-[#e4e4e0] dark:border-[#2d322e] text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af] dark:hover:border-[#60a5fa]';
                  if (isCorrectOpt) {
                    cls =
                      'bg-[#ecfdf5] dark:bg-[#0f291e] border-[#166534] dark:border-[#4ade80] text-[#14532d] dark:text-[#bbf7d0]';
                  } else if (isWrongSelected) {
                    cls =
                      'bg-[#fef2f2] dark:bg-[#2a1414] border-[#991b1b] dark:border-[#f87171] text-[#7f1d1d] dark:text-[#fecaca]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => handleOptionCheck(opt)}
                      className={`min-h-[48px] px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer disabled:cursor-default ${cls} ${
                        item.optionsAreAramaic ? 'font-aramaic text-2xl text-right' : 'text-sm font-medium'
                      }`}
                      dir={item.optionsAreAramaic ? 'rtl' : 'ltr'}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {item.type === 'fill_blank' && !feedback && (
                <button
                  type="button"
                  onClick={() => {
                    setTextInput('');
                    setFillTypingMode(true);
                  }}
                  className="text-xs font-medium text-[#1e40af] dark:text-[#60a5fa] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Prefere digitar a resposta com o teclado aramaico?</span>
                </button>
              )}
            </div>
          )}

        {/* Fill-blank typing mode with virtual Aramaic keyboard */}
        {item.type === 'fill_blank' && fillTypingMode && (
          <form onSubmit={handleTranslationSubmit} className="space-y-3">
            <input
              ref={textInputRef}
              type="text"
              dir={hasAramaicChars(textInput) ? 'rtl' : 'ltr'}
              value={textInput}
              disabled={Boolean(feedback)}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Digite a palavra que completa a lacuna..."
              className={`w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-[#f7f7f5] dark:bg-[#121413] text-[#171816] dark:text-[#eceeeb] placeholder:text-[#7c807a] focus:border-[#1e40af] dark:focus:border-[#60a5fa] outline-none ${
                hasAramaicChars(textInput) ? 'font-aramaic text-2xl' : 'text-sm'
              }`}
            />
            {!feedback && (
              <AramaicKeyboard
                key={`kb-fill-${item.id}`}
                value={textInput}
                onChange={setTextInput}
                inputRef={textInputRef}
                disabled={Boolean(feedback)}
                defaultOpen
              />
            )}
            {!feedback && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={!textInput.trim()}
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
                >
                  Verificar resposta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTextInput('');
                    setFillTypingMode(false);
                  }}
                  className="min-h-[44px] px-3 py-2 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
                >
                  Voltar às opções
                </button>
              </div>
            )}
          </form>
        )}

        {/* Translation input */}
        {item.type === 'translation' && (
          <form onSubmit={handleTranslationSubmit} className="space-y-3">
            <input
              ref={textInputRef}
              type="text"
              dir={hasAramaicChars(textInput) ? 'rtl' : 'ltr'}
              value={textInput}
              disabled={Boolean(feedback)}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Digite sua resposta em português, transliteração ou aramaico..."
              className={`w-full min-h-[48px] px-4 py-2.5 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-[#f7f7f5] dark:bg-[#121413] text-[#171816] dark:text-[#eceeeb] placeholder:text-[#7c807a] focus:border-[#1e40af] dark:focus:border-[#60a5fa] outline-none ${
                hasAramaicChars(textInput) ? 'font-aramaic text-2xl' : 'text-sm'
              }`}
            />
            {!feedback && (
              <AramaicKeyboard
                key={`kb-tr-${item.id}`}
                value={textInput}
                onChange={setTextInput}
                inputRef={textInputRef}
                disabled={Boolean(feedback)}
                defaultOpen={item.prompt.toLowerCase().includes('para o aramaico')}
              />
            )}
            {!feedback && (
              <button
                type="submit"
                disabled={!textInput.trim()}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
              >
                Verificar resposta
              </button>
            )}
          </form>
        )}

        {/* Alphabet ordering / sentence building */}
        {(item.type === 'alphabet_order' || item.type === 'sentence_build') && item.tiles && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Sua montagem ({item.tilesAreAramaic ? 'da direita para a esquerda' : 'em ordem'}):
              </div>
              <div
                dir={item.tilesAreAramaic ? 'rtl' : 'ltr'}
                className="min-h-[60px] p-3 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-dashed border-[#c8c8c0] dark:border-[#363c38] flex flex-wrap gap-2 items-center"
              >
                {chosenTiles.length === 0 && (
                  <span className="text-xs text-[#7c807a]">
                    Toque nos blocos abaixo para montar a resposta.
                  </span>
                )}
                {chosenTiles.map((tile, idx) => (
                  <button
                    key={`${tile}-${idx}`}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => handleTileToggle(tile, false)}
                    className={`min-h-[44px] px-4 py-1.5 rounded-md bg-[#1e40af] text-white cursor-pointer hover:bg-[#1d4ed8] ${
                      item.tilesAreAramaic ? 'font-aramaic text-2xl' : 'text-sm font-medium'
                    }`}
                  >
                    {tile}
                  </button>
                ))}
              </div>
            </div>

            <div dir={item.tilesAreAramaic ? 'rtl' : 'ltr'} className="flex flex-wrap gap-2">
              {remainingTiles.map((tile, idx) => (
                <button
                  key={`${tile}-pool-${idx}`}
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => handleTileToggle(tile, true)}
                  className={`min-h-[44px] px-4 py-1.5 rounded-md border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#202421] text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af] dark:hover:border-[#60a5fa] cursor-pointer ${
                    item.tilesAreAramaic ? 'font-aramaic text-2xl' : 'text-sm font-medium'
                  }`}
                >
                  {tile}
                </button>
              ))}
            </div>

            {!feedback && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSequenceCheck}
                  disabled={chosenTiles.length !== (item.correctSequence?.length ?? 0)}
                  className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
                >
                  Verificar ordem
                </button>
                {chosenTiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setChosenTiles([])}
                    className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a] flex items-center gap-1 hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Limpar
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Word / Letter Matching */}
        {item.type === 'matching' && item.pairs && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                {item.pairs.map((p) => {
                  const isMatched = matchedIds.includes(p.id);
                  const isSelected = matchingLeft === p.id;
                  return (
                    <button
                      key={`l-${p.id}`}
                      type="button"
                      disabled={isMatched || Boolean(feedback)}
                      onClick={() => {
                        setMatchError(null);
                        setMatchingLeft(p.id);
                      }}
                      className={`w-full min-h-[48px] px-3 py-2 rounded-lg border text-center transition-colors cursor-pointer disabled:cursor-default ${
                        isMatched
                          ? 'bg-[#ecfdf5] dark:bg-[#0f291e] border-[#166534]/40 dark:border-[#4ade80]/40 text-[#14532d] dark:text-[#bbf7d0] opacity-75'
                          : isSelected
                          ? 'bg-[#eff6ff] dark:bg-[#172554] border-[#1e40af] dark:border-[#60a5fa] text-[#1e40af] dark:text-[#93c5fd]'
                          : 'bg-[#f7f7f5] dark:bg-[#202421] border-[#e4e4e0] dark:border-[#2d322e] text-[#171816] dark:text-[#eceeeb]'
                      } ${p.leftIsAramaic ? 'font-aramaic text-2xl' : 'text-sm font-medium'}`}
                    >
                      {p.left}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                {rightPairs.map((p) => {
                  const isMatched = matchedIds.includes(p.id);
                  return (
                    <button
                      key={`r-${p.id}`}
                      type="button"
                      disabled={isMatched || Boolean(feedback)}
                      onClick={() => handleMatchRight(p.id)}
                      className={`w-full min-h-[48px] px-3 py-2 rounded-lg border text-sm font-medium text-center transition-colors cursor-pointer disabled:cursor-default ${
                        isMatched
                          ? 'bg-[#ecfdf5] dark:bg-[#0f291e] border-[#166534]/40 dark:border-[#4ade80]/40 text-[#14532d] dark:text-[#bbf7d0] opacity-75'
                          : matchingLeft
                          ? 'bg-white dark:bg-[#202421] border-[#c8c8c0] dark:border-[#3b423d] text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af] dark:hover:border-[#60a5fa]'
                          : 'bg-[#f7f7f5] dark:bg-[#202421] border-[#e4e4e0] dark:border-[#2d322e] text-[#3d403b] dark:text-[#c7cbc5]'
                      }`}
                    >
                      {p.right}
                    </button>
                  );
                })}
              </div>
            </div>
            {matchError && (
              <p className="text-xs font-medium text-[#991b1b] dark:text-[#f87171]">
                {matchError}
              </p>
            )}
          </div>
        )}

        {/* Feedback Box */}
        {feedback && (
          <div
            className={`rounded-lg p-4 border ${
              feedback.correct
                ? 'bg-[#ecfdf5] dark:bg-[#0f291e] border-[#166534]/30 dark:border-[#4ade80]/30 text-[#14532d] dark:text-[#dcfce7]'
                : 'bg-[#fef2f2] dark:bg-[#2a1414] border-[#991b1b]/30 dark:border-[#f87171]/30 text-[#7f1d1d] dark:text-[#fee2e2]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {feedback.correct ? (
                <Check className="w-4 h-4 mt-0.5 shrink-0" />
              ) : (
                <X className="w-4 h-4 mt-0.5 shrink-0" />
              )}
              <div className="space-y-1 text-sm leading-relaxed">
                <div className="font-semibold">
                  {feedback.correct ? 'Correto' : 'Revise este ponto'}
                </div>
                <p className="text-xs sm:text-sm opacity-95">{feedback.message}</p>
              </div>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#171816] text-white dark:bg-[#eceeeb] dark:text-[#101211] text-sm font-medium cursor-pointer hover:opacity-90"
              >
                {isLast ? 'Concluir etapa' : 'Próximo item'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
