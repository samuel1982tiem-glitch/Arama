import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Lesson, ExerciseItem } from '../data/types';
import { AramaicBlock, AramaicText } from './AramaicText';
import { AudioNotice } from './AudioNotice';
import { LetterPracticePad } from './LetterPracticePad';
import { ExerciseRunner } from './ExerciseRunner';

interface LessonPlayerProps {
  lesson: Lesson;
  showVowels: boolean;
  showTransliteration: boolean;
  onToggleVowels: () => void;
  onBack: () => void;
  onItemAnswered: (item: ExerciseItem, isCorrect: boolean) => void;
  onAssessmentComplete: (lesson: Lesson, scorePercent: number, passed: boolean) => void;
  nextLessonTitle?: string;
  onGoToNextLesson?: () => void;
}

type Stage = 'study' | 'practice' | 'assessment' | 'summary';

export function LessonPlayer({
  lesson,
  showVowels,
  showTransliteration,
  onToggleVowels,
  onBack,
  onItemAnswered,
  onAssessmentComplete,
  nextLessonTitle,
  onGoToNextLesson,
}: LessonPlayerProps) {
  const [stage, setStage] = useState<Stage>('study');
  const [assessmentResult, setAssessmentResult] = useState<{
    scorePercent: number;
    correct: number;
    total: number;
    passed: boolean;
  } | null>(null);

  useEffect(() => {
    setStage('study');
    setAssessmentResult(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [lesson.id]);

  const handleAssessmentDone = (pct: number, correct: number, total: number) => {
    const passed = pct >= lesson.passingScorePercent;
    setAssessmentResult({ scorePercent: pct, correct, total, passed });
    onAssessmentComplete(lesson, pct, passed);
    setStage('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top navigation & study controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao curso</span>
        </button>

        <button
          type="button"
          onClick={onToggleVowels}
          className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] bg-white dark:bg-[#181b19] text-xs font-medium text-[#3d403b] dark:text-[#c7cbc5] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#f2f2ee] dark:hover:bg-[#222623]"
        >
          {showVowels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showVowels ? 'Vogais pedagógicas' : 'Sem vogais (séc. I)'}</span>
        </button>
      </div>

      {/* Lesson header */}
      <header className="space-y-2 pb-5 border-b border-[#e4e4e0] dark:border-[#282c29]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
          <span>Nível {lesson.levelId} · Lição {lesson.order}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.estimatedMinutes} min</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.dialectBasis}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.historicalPeriod}</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#171816] dark:text-[#eceeeb] text-balance">
          {lesson.title}
        </h1>
        <p className="text-sm sm:text-base text-[#5b5e58] dark:text-[#9ba09a]">
          {lesson.subtitle}
        </p>

        {/* Stage switcher */}
        <div className="pt-3 flex items-center gap-1 p-1 bg-[#ededeb] dark:bg-[#1d211e] rounded-lg w-fit">
          {[
            { id: 'study', label: '1. Conteúdo' },
            { id: 'practice', label: '2. Exercícios' },
            { id: 'assessment', label: '3. Avaliação' },
          ].map((tab) => {
            const active = stage === tab.id || (stage === 'summary' && tab.id === 'assessment');
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStage(tab.id as Stage)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-[#2a2f2b] text-[#171816] dark:text-[#eceeeb] shadow-xs'
                    : 'text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* STAGE 1: Study */}
      {stage === 'study' && (
        <div className="space-y-8">
          <p className="text-base leading-relaxed text-[#2b2e2a] dark:text-[#d5d8d3]">
            {lesson.introduction}
          </p>

          {/* Explanation sections */}
          <div className="space-y-6">
            {lesson.explanationSections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#171816] dark:text-[#eceeeb]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
                  {sec.body}
                </p>
                {sec.keyPoint && (
                  <p className="text-sm font-medium text-[#1e40af] dark:text-[#60a5fa] pt-1">
                    Nota: {sec.keyPoint}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Letter Writing Pad for Level 1 Lesson 2 */}
          {lesson.includeLetterPad && <LetterPracticePad />}

          {/* Dialogue block */}
          {lesson.dialogue && (
            <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-[#171816] dark:text-[#eceeeb]">
                  {lesson.dialogue.title}
                </h3>
                <p className="text-xs text-[#92400e] dark:text-[#fbbf24]">
                  {lesson.dialogue.reconstructionNotice}
                </p>
              </div>
              <div className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                {lesson.dialogue.lines.map((line, i) => (
                  <div key={i} className="py-3.5 space-y-1">
                    <div className="text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]">
                      {line.speaker}
                    </div>
                    <AramaicBlock
                      pointed={line.aramaicPointed}
                      unpointed={line.aramaicUnpointed}
                      transliteration={line.transliteration}
                      translationPt={line.translationPt}
                      showVowels={showVowels}
                      showTransliteration={showTransliteration}
                      size="md"
                    />
                    {line.note && (
                      <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a] pt-1">
                        {line.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Word-by-word analysis */}
          {lesson.wordByWord && (
            <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-[#171816] dark:text-[#eceeeb]">
                  {lesson.wordByWord.title}
                </h3>
                <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                  {lesson.wordByWord.sourceNote}
                </p>
                <p className="text-sm font-medium text-[#171816] dark:text-[#eceeeb] pt-1">
                  Tradução: “{lesson.wordByWord.translationPt}”
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#e4e4e0] dark:border-[#282c29] text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                      <th className="py-2 pr-3 font-medium">Aramaico</th>
                      <th className="py-2 px-3 font-medium">Transliteração</th>
                      <th className="py-2 px-3 font-medium">Glosa</th>
                      <th className="py-2 pl-3 font-medium">Morfologia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                    {lesson.wordByWord.words.map((w, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 pr-3">
                          <AramaicText
                            pointed={w.aramaicPointed}
                            unpointed={w.aramaicUnpointed}
                            showVowels={showVowels}
                            size="sm"
                          />
                        </td>
                        <td className="py-2.5 px-3 font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">
                          {w.transliteration}
                        </td>
                        <td className="py-2.5 px-3 text-sm text-[#171816] dark:text-[#eceeeb]">
                          {w.glossPt}
                        </td>
                        <td className="py-2.5 pl-3 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                          {w.morphology}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Dialect comparison table */}
          {lesson.dialectTable && (
            <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 space-y-3 overflow-x-auto">
              <h3 className="font-display text-lg font-semibold text-[#171816] dark:text-[#eceeeb]">
                Comparação entre dialetos aramaicos
              </h3>
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-[#e4e4e0] dark:border-[#282c29] text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                    <th className="py-2 pr-3 font-medium">Conceito</th>
                    <th className="py-2 px-3 font-medium">Galileu / JPA</th>
                    <th className="py-2 px-3 font-medium">Bíblico (Imperial)</th>
                    <th className="py-2 px-3 font-medium">Siríaco (Edessa)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
                  {lesson.dialectTable.map((row) => (
                    <tr key={row.meaningPt}>
                      <td className="py-2.5 pr-3 font-medium text-[#171816] dark:text-[#eceeeb]">
                        {row.meaningPt}
                      </td>
                      <td className="py-2.5 px-3 text-[#171816] dark:text-[#eceeeb]">{row.galilean}</td>
                      <td className="py-2.5 px-3 text-[#3d403b] dark:text-[#c7cbc5]">{row.biblical}</td>
                      <td className="py-2.5 px-3 text-[#3d403b] dark:text-[#c7cbc5]">{row.syriac}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* Examples with audio/pronunciation metadata */}
          {lesson.examples.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#171816] dark:text-[#eceeeb]">
                Exemplos e pronúncia
              </h2>
              <div className="space-y-3">
                {lesson.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-4 sm:p-5 space-y-3"
                  >
                    <AramaicBlock
                      pointed={ex.aramaicPointed}
                      unpointed={ex.aramaicUnpointed}
                      transliteration={ex.transliteration}
                      translationPt={ex.translationPt}
                      showVowels={showVowels}
                      showTransliteration={showTransliteration}
                      size="lg"
                    />
                    {ex.literalPt && (
                      <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                        Literalmente: {ex.literalPt}
                      </p>
                    )}
                    {ex.grammarNote && (
                      <p className="text-xs text-[#3d403b] dark:text-[#c7cbc5]">
                        {ex.grammarNote}
                      </p>
                    )}
                    <AudioNotice
                      audio={ex.audio}
                      aramaicPointed={ex.aramaicPointed}
                      aramaicUnpointed={ex.aramaicUnpointed}
                      transliteration={ex.transliteration}
                      compact
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setStage(lesson.exercises.length > 0 ? 'practice' : 'assessment');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[48px] px-6 py-2.5 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] transition-colors cursor-pointer"
            >
              {lesson.exercises.length > 0 ? 'Ir para os exercícios' : 'Ir para a avaliação'}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: Interactive Exercises */}
      {stage === 'practice' && (
        <div className="space-y-4">
          <ExerciseRunner
            key={`practice-${lesson.id}`}
            items={lesson.exercises}
            showVowels={showVowels}
            mode="practice"
            onItemAnswered={onItemAnswered}
            onComplete={() => {
              setStage('assessment');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <button
            type="button"
            onClick={() => setStage('assessment')}
            className="text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] underline cursor-pointer"
          >
            Pular para a avaliação da lição
          </button>
        </div>
      )}

      {/* STAGE 3: Short Assessment */}
      {stage === 'assessment' && (
        <div className="space-y-4">
          <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
            Acerte pelo menos {lesson.passingScorePercent}% para concluir esta lição e avançar no curso.
          </p>
          <ExerciseRunner
            key={`assessment-${lesson.id}`}
            items={lesson.assessment}
            showVowels={showVowels}
            mode="assessment"
            onItemAnswered={onItemAnswered}
            onComplete={handleAssessmentDone}
          />
        </div>
      )}

      {/* STAGE 4: Summary */}
      {stage === 'summary' && assessmentResult && (
        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-6 space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className={`w-6 h-6 shrink-0 mt-0.5 ${
                assessmentResult.passed
                  ? 'text-[#166534] dark:text-[#4ade80]'
                  : 'text-[#92400e] dark:text-[#fbbf24]'
              }`}
            />
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                {assessmentResult.passed ? 'Lição concluída' : 'Quase lá — vale revisar'}
              </h2>
              <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a] tabular-nums">
                Resultado: {assessmentResult.correct} de {assessmentResult.total} ({assessmentResult.scorePercent}%) · Mínimo: {lesson.passingScorePercent}%
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
            {assessmentResult.passed
              ? 'Seu progresso foi salvo localmente neste dispositivo. Questões que precisaram de revisão foram enviadas automaticamente para a área Praticar.'
              : 'Releia os exemplos da lição e refaça a avaliação quando estiver pronto para desbloquear o próximo passo.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {assessmentResult.passed && onGoToNextLesson && nextLessonTitle && (
              <button
                type="button"
                onClick={onGoToNextLesson}
                className="min-h-[48px] px-5 py-2.5 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] cursor-pointer"
              >
                Próxima lição: {nextLessonTitle}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setAssessmentResult(null);
                setStage('study');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[48px] px-4 py-2.5 rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] text-sm font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#f2f2ee] dark:hover:bg-[#222623]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Rever lição</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="min-h-[48px] px-4 py-2.5 rounded-lg text-sm font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] cursor-pointer"
            >
              Ver todos os níveis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
