import {
  Home,
  BookOpen,
  Search,
  PenTool,
  ScrollText,
  BarChart3,
  Sun,
  Moon,
} from 'lucide-react';
import { AppView } from '../data/types';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onResetLessonView?: () => void;
}

const CENTER_LINKS: { id: AppView; label: string; shortLabel: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Início', shortLabel: 'Início', icon: Home },
  { id: 'course', label: 'Curso', shortLabel: 'Curso', icon: BookOpen },
  { id: 'dictionary', label: 'Dicionário', shortLabel: 'Dicionário', icon: Search },
  { id: 'practice', label: 'Praticar', shortLabel: 'Praticar', icon: PenTool },
  { id: 'grammar', label: 'Gramática', shortLabel: 'Gramática', icon: ScrollText },
];

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Início',
  course: 'Curso',
  dictionary: 'Dicionário',
  practice: 'Praticar',
  grammar: 'Gramática',
  progress: 'Meu Progresso',
};

export function TopBar({
  activeView,
  onNavigate,
  theme,
  onToggleTheme,
  onResetLessonView,
}: TopBarProps) {
  const handleNav = (view: AppView) => {
    if (onResetLessonView) onResetLessonView();
    onNavigate(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Top Bar: strictly 3 zones separated by gap-8 */}
      <header className="hidden md:block sticky top-0 z-40 bg-[#f7f7f5]/95 dark:bg-[#101211]/95 backdrop-blur-md border-b border-[#e4e4e0] dark:border-[#282c29]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-xl font-bold tracking-tight text-[#171816] dark:text-[#eceeeb] whitespace-nowrap shrink-0 cursor-pointer"
          >
            ARAMA
          </button>

          <nav className="flex items-center gap-6" aria-label="Navegação principal">
            {CENTER_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#1e40af] dark:text-[#60a5fa] border-[#1e40af] dark:border-[#60a5fa]'
                      : 'text-[#5b5e58] dark:text-[#9ba09a] border-transparent hover:text-[#171816] dark:hover:text-[#eceeeb]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNav('progress')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'progress'
                  ? 'bg-[#1e40af] text-white dark:bg-[#3b82f6] dark:text-white'
                  : 'bg-[#171816] text-[#f7f7f5] hover:bg-[#2c2e2a] dark:bg-[#eceeeb] dark:text-[#101211] dark:hover:bg-[#d5d8d4]'
              }`}
            >
              Meu Progresso
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Bar (48px) */}
      <header className="md:hidden sticky top-0 z-40 h-12 bg-[#f7f7f5]/95 dark:bg-[#101211]/95 backdrop-blur-md border-b border-[#e4e4e0] dark:border-[#282c29] pt-safe">
        <div className="h-full px-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-base font-bold tracking-tight text-[#171816] dark:text-[#eceeeb] whitespace-nowrap shrink-0"
          >
            ARAMA
          </button>
          <span className="text-sm font-medium text-[#5b5e58] dark:text-[#9ba09a] truncate">
            {VIEW_TITLES[activeView]}
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation (6 items, 56px height) */}
      <nav
        aria-label="Navegação inferior"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 pb-safe bg-[#ffffff]/95 dark:bg-[#181b19]/95 backdrop-blur-md border-t border-[#e4e4e0] dark:border-[#282c29]"
      >
        <div className="h-full grid grid-cols-6 items-center">
          {[
            ...CENTER_LINKS,
            { id: 'progress' as AppView, label: 'Meu Progresso', shortLabel: 'Progresso', icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive
                    ? 'text-[#1e40af] dark:text-[#60a5fa]'
                    : 'text-[#5b5e58] dark:text-[#9ba09a]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[10px] font-medium leading-none truncate max-w-full px-0.5">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
