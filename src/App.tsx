import { useEffect, useState } from 'react';
import {
  AppView,
  ExerciseItem,
  Lesson,
  RevisionItem,
  StudentProgress,
} from './data/types';
import { ALL_LESSONS, COURSE_LEVELS } from './data/curriculum';
import {
  createInitialProgress,
  loadProgress,
  saveProgress,
  upsertRevisionItem,
} from './lib/storage';
import { TopBar } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { CourseView } from './components/CourseView';
import { LessonPlayer } from './components/LessonPlayer';
import { DictionaryView } from './components/DictionaryView';
import { PracticeView } from './components/PracticeView';
import { GrammarView } from './components/GrammarView';
import { ProgressView } from './components/ProgressView';
import { WelcomeTourModal } from './components/WelcomeTourModal';

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(createInitialProgress);
  const [hydrated, setHydrated] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [openPlacementOnCourse, setOpenPlacementOnCourse] = useState(false);

  // Hydrate offline progress from IndexedDB / localStorage
  useEffect(() => {
    let active = true;
    loadProgress().then((loaded) => {
      if (!active) return;
      setProgress(loaded);
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Apply light/dark theme to <html> and meta theme-color
  useEffect(() => {
    const isDark = progress.preferences.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#101211' : '#F7F7F5');
    }
  }, [progress.preferences.theme]);

  // Persist updates locally
  useEffect(() => {
    if (!hydrated) return;
    void saveProgress(progress);
  }, [progress, hydrated]);

  const updatePreferences = (patch: Partial<StudentProgress['preferences']>) => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        ...patch,
      },
    }));
  };

  const handleToggleTheme = () => {
    updatePreferences({
      theme: progress.preferences.theme === 'dark' ? 'light' : 'dark',
    });
  };

  const handleStartLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setActiveView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemAnswered = (item: ExerciseItem, isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      revisionQueue: upsertRevisionItem(
        prev.revisionQueue,
        {
          id: item.id,
          prompt: item.prompt,
          answer:
            item.correctAnswer ??
            (item.correctSequence ? item.correctSequence.join(' · ') : '') ??
            '',
          aramaicPointed: item.aramaicPromptPointed,
          aramaicUnpointed: item.aramaicPromptUnpointed,
          translit: item.translitHint,
          topicTag: item.topicTag,
          explanationPt: item.explanationPt,
        },
        isCorrect
      ),
    }));
  };

  const handleAssessmentComplete = (lesson: Lesson, scorePercent: number, passed: boolean) => {
    setProgress((prev) => {
      const existing = prev.completedLessons[lesson.id];
      const nextCompleted = {
        ...prev.completedLessons,
        [lesson.id]: {
          lessonId: lesson.id,
          completedAt: Date.now(),
          bestScorePercent: Math.max(existing?.bestScorePercent ?? 0, scorePercent),
          attempts: (existing?.attempts ?? 0) + 1,
          passed: Boolean(existing?.passed || passed),
        },
      };

      // Check if all lessons in this level are now passed -> unlock next level
      let nextUnlocked = prev.unlockedMaxLevel;
      const level = COURSE_LEVELS.find((l) => l.id === lesson.levelId);
      if (level) {
        const allLevelPassed = level.lessons.every((l) => nextCompleted[l.id]?.passed);
        if (allLevelPassed && level.id < 6) {
          nextUnlocked = Math.max(nextUnlocked, level.id + 1);
        }
      }

      return {
        ...prev,
        completedLessons: nextCompleted,
        unlockedMaxLevel: nextUnlocked,
      };
    });
  };

  const handleRevisionAnswer = (item: RevisionItem, wasCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      revisionQueue: upsertRevisionItem(
        prev.revisionQueue,
        {
          id: item.id,
          prompt: item.prompt,
          answer: item.answer,
          aramaicPointed: item.aramaicPointed,
          aramaicUnpointed: item.aramaicUnpointed,
          translit: item.translit,
          topicTag: item.topicTag,
          explanationPt: item.explanationPt,
        },
        wasCorrect
      ),
    }));
  };

  const handleToggleDictionaryBookmark = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.dictionaryIds.includes(id);
      return {
        ...prev,
        bookmarks: {
          ...prev.bookmarks,
          dictionaryIds: exists
            ? prev.bookmarks.dictionaryIds.filter((x) => x !== id)
            : [...prev.bookmarks.dictionaryIds, id],
        },
      };
    });
  };

  const handleToggleGrammarBookmark = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.grammarIds.includes(id);
      return {
        ...prev,
        bookmarks: {
          ...prev.bookmarks,
          grammarIds: exists
            ? prev.bookmarks.grammarIds.filter((x) => x !== id)
            : [...prev.bookmarks.grammarIds, id],
        },
      };
    });
  };

  const handlePlacementFinished = (recommendedLevel: number, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      unlockedMaxLevel: Math.max(prev.unlockedMaxLevel, recommendedLevel),
      placementResult: {
        completedAt: Date.now(),
        score,
        total,
        recommendedLevel,
      },
    }));
  };

  const nextLessonAfterActive = (() => {
    if (!activeLesson) return undefined;
    const idx = ALL_LESSONS.findIndex((l) => l.id === activeLesson.id);
    if (idx === -1 || idx >= ALL_LESSONS.length - 1) return undefined;
    const candidate = ALL_LESSONS[idx + 1];
    return candidate.levelId <= progress.unlockedMaxLevel ? candidate : undefined;
  })();

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f5] dark:bg-[#101211] text-[#171816] dark:text-[#eceeeb]">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          if (view !== 'course') setOpenPlacementOnCourse(false);
        }}
        theme={progress.preferences.theme}
        onToggleTheme={handleToggleTheme}
        onResetLessonView={() => setActiveLesson(null)}
      />

      <main className="flex-1 pb-20 md:pb-12">
        {activeLesson && activeView === 'course' ? (
          <LessonPlayer
            key={activeLesson.id}
            lesson={activeLesson}
            showVowels={progress.preferences.showVowels}
            showTransliteration={progress.preferences.showTransliteration}
            onToggleVowels={() =>
              updatePreferences({ showVowels: !progress.preferences.showVowels })
            }
            onBack={() => {
              setActiveLesson(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onItemAnswered={handleItemAnswered}
            onAssessmentComplete={handleAssessmentComplete}
            nextLessonTitle={nextLessonAfterActive?.title}
            onGoToNextLesson={
              nextLessonAfterActive
                ? () => {
                    setActiveLesson(nextLessonAfterActive);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }
                : undefined
            }
          />
        ) : activeView === 'home' ? (
          <HomeView
            progress={progress}
            onStartLesson={handleStartLesson}
            onNavigate={setActiveView}
            onOpenPlacement={() => {
              setOpenPlacementOnCourse(true);
              setActiveView('course');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeView === 'course' ? (
          <CourseView
            progress={progress}
            onStartLesson={handleStartLesson}
            showPlacementOnMount={openPlacementOnCourse}
            onPlacementFinished={handlePlacementFinished}
            onClosePlacement={() => setOpenPlacementOnCourse(false)}
          />
        ) : activeView === 'dictionary' ? (
          <DictionaryView
            showVowels={progress.preferences.showVowels}
            bookmarkedIds={progress.bookmarks.dictionaryIds}
            onToggleBookmark={handleToggleDictionaryBookmark}
          />
        ) : activeView === 'practice' ? (
          <PracticeView
            showVowels={progress.preferences.showVowels}
            revisionQueue={progress.revisionQueue}
            onRevisionAnswer={handleRevisionAnswer}
          />
        ) : activeView === 'grammar' ? (
          <GrammarView
            showVowels={progress.preferences.showVowels}
            onToggleVowels={() =>
              updatePreferences({ showVowels: !progress.preferences.showVowels })
            }
            bookmarkedIds={progress.bookmarks.grammarIds}
            onToggleBookmark={handleToggleGrammarBookmark}
          />
        ) : (
          <ProgressView
            progress={progress}
            onUpdatePreferences={updatePreferences}
            onRestoreBackup={(next) => setProgress(next)}
            onResetAll={() => setProgress(createInitialProgress())}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#e4e4e0] dark:border-[#282c29] py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
          <span>ARAMA — Aramaico Antigo · Aprenda a Língua da Época de Jesus</span>
          <span>Referências principais: CAL (Comprehensive Aramaic Lexicon) · Sokoloff DJPA · Beyer</span>
        </div>
      </footer>

      {hydrated && !progress.hasCompletedTour && (
        <WelcomeTourModal
          onFinish={() =>
            setProgress((prev) => ({
              ...prev,
              hasCompletedTour: true,
            }))
          }
        />
      )}
    </div>
  );
}
