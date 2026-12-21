import { ArrowRight, CheckCircle2, Lock, RotateCcw } from 'lucide-react';
import { COURSE_LEVELS, ALL_LESSONS, getNextLesson } from '../data/curriculum';
import { StudentProgress, AppView, Lesson } from '../data/types';

interface HomeViewProps {
  progress: StudentProgress;
  onStartLesson: (lesson: Lesson) => void;
  onNavigate: (view: AppView) => void;
  onOpenPlacement: () => void;
}

export function HomeView({
  progress,
  onStartLesson,
  onNavigate,
  onOpenPlacement,
}: HomeViewProps) {
  const completedIds = new Set(
    Object.values(progress.completedLessons)
      .filter((c) => c.passed)
      .map((c) => c.lessonId)
  );
  const totalLessons = ALL_LESSONS.length;
  const completedCount = completedIds.size;
  const overallPercent = Math.round((completedCount / totalLessons) * 100);
  const nextLesson = getNextLesson(completedIds, progress.unlockedMaxLevel);
  const dueRevisions = Object.values(progress.revisionQueue).filter(
    (item) => item.dueAt <= Date.now()
  ).length;

  const currentLevel =
    COURSE_LEVELS.find((l) => l.id === (nextLesson?.levelId ?? progress.unlockedMaxLevel)) ??
    COURSE_LEVELS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Hero / Current Focus */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]">
            Aramaico Antigo · Aprenda a Língua da Época de Jesus
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#171816] dark:text-[#eceeeb] text-balance leading-[1.12]">
            Leia, escreva e compreenda o aramaico da Galileia do século I.
          </h1>

          <p className="text-base text-[#3d403b] dark:text-[#c7cbc5] leading-relaxed max-w-2xl">
            Curso estruturado em seis níveis para falantes de português brasileiro, com base acadêmica transparente, escrita quadrada histórica e funcionamento integralmente offline.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {nextLesson && (
              <button
                type="button"
                onClick={() => onStartLesson(nextLesson)}
                className="min-h-[48px] px-6 py-2.5 rounded-lg bg-[#1e40af] text-white text-sm font-medium hover:bg-[#1d4ed8] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {completedCount === 0
                    ? 'Começar pelo Nível 1'
                    : `Continuar: ${nextLesson.title}`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPlacement}
              className="min-h-[48px] px-5 py-2.5 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-sm font-medium text-[#171816] dark:text-[#eceeeb] hover:bg-[#efefec] dark:hover:bg-[#1f2320] transition-colors cursor-pointer"
            >
              Já sei um pouco — fazer nivelamento
            </button>
          </div>
        </div>

        {/* Focal study card */}
        <aside className="lg:col-span-5 rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-6 space-y-5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Nível atual</div>
              <div className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb]">
                {currentLevel.code} — {currentLevel.title}
              </div>
            </div>
            <div className="font-mono text-lg font-medium tabular-nums text-[#1e40af] dark:text-[#60a5fa]">
              {overallPercent}%
            </div>
          </div>

          <div className="h-2 rounded-full bg-[#ecece7] dark:bg-[#252926] overflow-hidden">
            <div
              className="h-full bg-[#1e40af] dark:bg-[#60a5fa] transition-transform origin-left duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#e4e4e0] dark:border-[#282c29] text-sm">
            <div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Lições concluídas</div>
              <div className="font-mono text-lg font-medium tabular-nums text-[#171816] dark:text-[#eceeeb]">
                {completedCount} / {totalLessons}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Revisões pendentes</div>
              <div className="font-mono text-lg font-medium tabular-nums text-[#171816] dark:text-[#eceeeb]">
                {dueRevisions}
              </div>
            </div>
          </div>

          {dueRevisions > 0 ? (
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="w-full min-h-[44px] px-4 py-2 rounded-lg bg-[#f2f2ee] dark:bg-[#222623] text-sm font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center justify-center gap-2 hover:bg-[#e7e7e2] dark:hover:bg-[#2b302c] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Revisar {dueRevisions} {dueRevisions === 1 ? 'item' : 'itens'}</span>
            </button>
          ) : (
            <div className="pt-2 border-t border-[#e4e4e0] dark:border-[#282c29] flex items-center justify-between gap-3">
              <span className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Dicionário offline e prática de tradução sempre acessíveis.
              </span>
              <button
                type="button"
                onClick={() => onNavigate('dictionary')}
                className="text-xs font-medium text-[#1e40af] dark:text-[#60a5fa] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Abrir dicionário
              </button>
            </div>
          )}
        </aside>
      </section>

      {/* Six-level roadmap list (clean hairline dividers, no pill clutter) */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb]">
            Estrutura do curso em seis níveis
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('course')}
            className="text-sm font-medium text-[#1e40af] dark:text-[#60a5fa] hover:underline cursor-pointer whitespace-nowrap"
          >
            Ver todas as lições
          </button>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
          {COURSE_LEVELS.map((level) => {
            const unlocked = level.id <= progress.unlockedMaxLevel;
            const doneInLevel = level.lessons.filter((l) => completedIds.has(l.id)).length;
            const allDone = doneInLevel === level.lessons.length;
            const firstIncomplete =
              level.lessons.find((l) => !completedIds.has(l.id)) ?? level.lessons[0];

            return (
              <div
                key={level.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                    <span className="font-medium text-[#171816] dark:text-[#eceeeb]">
                      {level.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {doneInLevel} de {level.lessons.length} lições
                    </span>
                    {!unlocked && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Bloqueado
                        </span>
                      </>
                    )}
                    {allDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#166534] dark:text-[#4ade80]">
                          <CheckCircle2 className="w-3 h-3" /> Concluído
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#171816] dark:text-[#eceeeb]">
                    {level.title}
                  </h3>
                  <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
                    {level.subtitle}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onStartLesson(firstIncomplete)}
                    className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      unlocked
                        ? 'bg-[#f2f2ee] dark:bg-[#222623] text-[#171816] dark:text-[#eceeeb] hover:bg-[#e5e5df] dark:hover:bg-[#2b302c] cursor-pointer'
                        : 'text-[#8e928b] dark:text-[#5c615b] cursor-not-allowed'
                    }`}
                  >
                    {allDone ? 'Rever nível' : unlocked ? 'Estudar' : 'Conclua o anterior'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Historical honesty note */}
      <section className="pt-4 border-t border-[#e4e4e0] dark:border-[#282c29] grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="space-y-1.5">
          <div className="font-semibold text-[#171816] dark:text-[#eceeeb]">
            Rigor histórico
          </div>
          <p className="text-xs sm:text-sm text-[#5b5e58] dark:text-[#9ba09a] leading-relaxed">
            Diferenciamos claramente aramaico palestinense do século I, Qumran, JPA tardio, Aramaico Bíblico e Siríaco.
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="font-semibold text-[#171816] dark:text-[#eceeeb]">
            Pronúncia transparente
          </div>
          <p className="text-xs sm:text-sm text-[#5b5e58] dark:text-[#9ba09a] leading-relaxed">
            Não substituímos vozes modernas de outras línguas semíticas. Onde não há áudio acadêmico licenciado, exibimos guia fonético detalhado.
          </p>
        </div>
        <div className="space-y-1.5">
          <div className="font-semibold text-[#171816] dark:text-[#eceeeb]">
            100% local e offline
          </div>
          <p className="text-xs sm:text-sm text-[#5b5e58] dark:text-[#9ba09a] leading-relaxed">
            Sem contas, sem anúncios, sem assinaturas e sem dependência de internet ou IA em tempo de execução.
          </p>
        </div>
      </section>
    </div>
  );
}
