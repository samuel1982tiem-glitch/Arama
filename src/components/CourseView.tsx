import { useState } from 'react';
import { CheckCircle2, Lock, ChevronRight, Award, X } from 'lucide-react';
import { COURSE_LEVELS } from '../data/curriculum';
import { PLACEMENT_QUESTIONS } from '../data/placement';
import { Lesson, StudentProgress } from '../data/types';
import { AramaicText } from './AramaicText';

interface CourseViewProps {
  progress: StudentProgress;
  onStartLesson: (lesson: Lesson) => void;
  showPlacementOnMount?: boolean;
  onPlacementFinished: (recommendedLevel: number, score: number, total: number) => void;
  onClosePlacement?: () => void;
}

export function CourseView({
  progress,
  onStartLesson,
  showPlacementOnMount = false,
  onPlacementFinished,
  onClosePlacement,
}: CourseViewProps) {
  const [placementOpen, setPlacementOpen] = useState(showPlacementOnMount);
  const [plIndex, setPlIndex] = useState(0);
  const [plScore, setPlScore] = useState(0);
  const [plSelected, setPlSelected] = useState<string | null>(null);
  const [plDone, setPlDone] = useState<{ score: number; level: number } | null>(null);

  const completedMap = progress.completedLessons;

  const resetPlacement = () => {
    setPlIndex(0);
    setPlScore(0);
    setPlSelected(null);
    setPlDone(null);
  };

  const closePlacement = () => {
    setPlacementOpen(false);
    resetPlacement();
    onClosePlacement?.();
  };

  const currentQ = PLACEMENT_QUESTIONS[plIndex];

  const handlePlacementNext = () => {
    const isRight = plSelected === currentQ.correctAnswer;
    const nextScore = plScore + (isRight ? 1 : 0);

    if (plIndex === PLACEMENT_QUESTIONS.length - 1) {
      let recommended = 1;
      if (nextScore >= 9) recommended = 6;
      else if (nextScore >= 7) recommended = 5;
      else if (nextScore >= 5) recommended = 4;
      else if (nextScore >= 3) recommended = 3;
      else if (nextScore >= 2) recommended = 2;

      setPlScore(nextScore);
      setPlDone({ score: nextScore, level: recommended });
      onPlacementFinished(recommended, nextScore, PLACEMENT_QUESTIONS.length);
      return;
    }

    setPlScore(nextScore);
    setPlIndex((i) => i + 1);
    setPlSelected(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#e4e4e0] dark:border-[#282c29]">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold text-[#171816] dark:text-[#eceeeb]">
            Curso completo em seis níveis
          </h1>
          <p className="text-sm sm:text-base text-[#5b5e58] dark:text-[#9ba09a]">
            Conclua as avaliações de cada nível (mínimo 70%) para liberar o próximo, ou realize o teste de nivelamento.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetPlacement();
            setPlacementOpen(true);
          }}
          className="min-h-[44px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#181b19] text-sm font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-2 hover:bg-[#f2f2ee] dark:hover:bg-[#222623] shrink-0 cursor-pointer"
        >
          <Award className="w-4 h-4 text-[#1e40af] dark:text-[#60a5fa]" />
          <span>Teste de nivelamento</span>
        </button>
      </header>

      {/* Inline Placement Test Panel */}
      {placementOpen && (
        <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#1e40af]/40 dark:border-[#60a5fa]/40 p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                Teste de nivelamento
              </h2>
              <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                10 questões rápidas para identificar o nível ideal para você começar.
              </p>
            </div>
            <button
              type="button"
              onClick={closePlacement}
              aria-label="Fechar teste de nivelamento"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!plDone ? (
            <div className="space-y-4">
              <div className="text-xs font-mono tabular-nums text-[#5b5e58] dark:text-[#9ba09a]">
                Questão {plIndex + 1} de {PLACEMENT_QUESTIONS.length} · Nível avaliado: {currentQ.levelTested}
              </div>

              <p className="text-base font-medium text-[#171816] dark:text-[#eceeeb]">
                {currentQ.prompt}
              </p>

              {currentQ.aramaicPointed && (
                <div className="py-3 px-4 rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] flex justify-center">
                  <AramaicText
                    pointed={currentQ.aramaicPointed}
                    unpointed={currentQ.aramaicUnpointed ?? currentQ.aramaicPointed}
                    showVowels={progress.preferences.showVowels}
                    size="lg"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentQ.options.map((opt) => {
                  const selected = plSelected === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPlSelected(opt)}
                      className={`min-h-[48px] px-4 py-3 rounded-lg border text-sm font-medium text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#eff6ff] dark:bg-[#172554] border-[#1e40af] dark:border-[#60a5fa] text-[#1e40af] dark:text-[#bfdbfe]'
                          : 'bg-[#f7f7f5] dark:bg-[#202421] border-[#e4e4e0] dark:border-[#2d322e] text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af]/60'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={!plSelected}
                onClick={handlePlacementNext}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 cursor-pointer"
              >
                {plIndex === PLACEMENT_QUESTIONS.length - 1 ? 'Ver resultado' : 'Próxima questão'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-lg font-semibold text-[#171816] dark:text-[#eceeeb] tabular-nums">
                Resultado: {plDone.score} de {PLACEMENT_QUESTIONS.length} acertos
              </div>
              <p className="text-sm text-[#3d403b] dark:text-[#c7cbc5]">
                Os níveis de 1 até <strong>{plDone.level}</strong> foram desbloqueados automaticamente para você.
              </p>
              <button
                type="button"
                onClick={closePlacement}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-[#171816] text-white dark:bg-[#eceeeb] dark:text-[#101211] text-sm font-medium cursor-pointer"
              >
                Continuar para o curso
              </button>
            </div>
          )}
        </section>
      )}

      {/* Levels */}
      <div className="space-y-8">
        {COURSE_LEVELS.map((level) => {
          const unlocked = level.id <= progress.unlockedMaxLevel;
          return (
            <section
              key={level.id}
              className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] overflow-hidden"
            >
              <div className="p-5 sm:p-6 border-b border-[#e4e4e0] dark:border-[#282c29] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]">
                    {level.code} · {level.lessons.length} lições
                  </div>
                  {!unlocked && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]">
                      <Lock className="w-3.5 h-3.5" /> Conclua o nível anterior
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                  {level.title}
                </h2>
                <p className="text-sm text-[#3d403b] dark:text-[#c7cbc5] leading-relaxed">
                  {level.description}
                </p>
              </div>

              <div className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                {level.lessons.map((lesson) => {
                  const rec = completedMap[lesson.id];
                  const passed = Boolean(rec?.passed);

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onStartLesson(lesson)}
                      className={`w-full text-left p-4 sm:px-6 flex items-center justify-between gap-4 transition-colors ${
                        unlocked
                          ? 'hover:bg-[#f7f7f5] dark:hover:bg-[#1f2320] cursor-pointer'
                          : 'opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                          <span>Lição {lesson.order}</span>
                          <span aria-hidden="true">·</span>
                          <span>{lesson.estimatedMinutes} min</span>
                          <span aria-hidden="true">·</span>
                          <span>{lesson.dialectBasis}</span>
                          {passed && rec && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#166534] dark:text-[#4ade80] font-medium tabular-nums inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> {rec.bestScorePercent}%
                              </span>
                            </>
                          )}
                        </div>
                        <div className="text-sm sm:text-base font-medium text-[#171816] dark:text-[#eceeeb] truncate">
                          {lesson.title}
                        </div>
                        <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a] truncate">
                          {lesson.subtitle}
                        </div>
                      </div>

                      {unlocked ? (
                        <ChevronRight className="w-4 h-4 text-[#8e928b] shrink-0" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#8e928b] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
