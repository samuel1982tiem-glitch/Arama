import { useRef, useState } from 'react';
import {
  Download,
  Upload,
  Sun,
  Moon,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { COURSE_LEVELS, ALL_LESSONS } from '../data/curriculum';
import { DICTIONARY_ENTRIES } from '../data/dictionary';
import { StudentProgress } from '../data/types';
import { exportProgressJson, parseBackupJson, downloadTextFile } from '../lib/storage';

interface ProgressViewProps {
  progress: StudentProgress;
  onUpdatePreferences: (patch: Partial<StudentProgress['preferences']>) => void;
  onRestoreBackup: (next: StudentProgress) => void;
  onResetAll: () => void;
}

export function ProgressView({
  progress,
  onUpdatePreferences,
  onRestoreBackup,
  onResetAll,
}: ProgressViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const passedIds = new Set(
    Object.values(progress.completedLessons)
      .filter((c) => c.passed)
      .map((c) => c.lessonId)
  );
  const scores = Object.values(progress.completedLessons).map((c) => c.bestScorePercent);
  const avgScore =
    scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const dueRevisions = Object.values(progress.revisionQueue).filter(
    (item) => item.dueAt <= Date.now()
  ).length;
  const savedEntries = DICTIONARY_ENTRIES.filter((e) =>
    progress.bookmarks.dictionaryIds.includes(e.id)
  );

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`arama-progresso-${stamp}.json`, json);
    setStatusMsg({ type: 'ok', text: 'Backup local exportado com sucesso.' });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const restored = parseBackupJson(text);
      if (!restored) {
        setStatusMsg({ type: 'err', text: 'Arquivo de backup inválido ou incompatível.' });
      } else {
        onRestoreBackup(restored);
        setStatusMsg({ type: 'ok', text: 'Progresso restaurado a partir do backup.' });
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Não foi possível ler o arquivo selecionado.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <header className="space-y-1.5">
        <h1 className="font-display text-3xl font-semibold text-[#171816] dark:text-[#eceeeb]">
          Meu Progresso
        </h1>
        <p className="text-sm text-[#5b5e58] dark:text-[#9ba09a]">
          Todos os dados permanecem salvos localmente neste dispositivo (IndexedDB / armazenamento local).
        </p>
      </header>

      {/* Summary metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-4">
          <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Lições concluídas</div>
          <div className="font-mono text-2xl font-medium tabular-nums text-[#171816] dark:text-[#eceeeb] mt-1">
            {passedIds.size}/{ALL_LESSONS.length}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-4">
          <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Nível desbloqueado</div>
          <div className="font-mono text-2xl font-medium tabular-nums text-[#171816] dark:text-[#eceeeb] mt-1">
            {progress.unlockedMaxLevel}/6
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-4">
          <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Média nas avaliações</div>
          <div className="font-mono text-2xl font-medium tabular-nums text-[#171816] dark:text-[#eceeeb] mt-1">
            {scores.length > 0 ? `${avgScore}%` : '—'}
          </div>
        </div>
        <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-4">
          <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">Fila de revisão</div>
          <div className="font-mono text-2xl font-medium tabular-nums text-[#171816] dark:text-[#eceeeb] mt-1">
            {dueRevisions}
          </div>
        </div>
      </section>

      {/* Progress by level */}
      <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
          Progresso por nível
        </h2>
        <div className="space-y-4">
          {COURSE_LEVELS.map((level) => {
            const done = level.lessons.filter((l) => passedIds.has(l.id)).length;
            const pct = Math.round((done / level.lessons.length) * 100);
            return (
              <div key={level.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#171816] dark:text-[#eceeeb]">
                    {level.code} — {level.title}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#5b5e58] dark:text-[#9ba09a]">
                    {done}/{level.lessons.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#ecece7] dark:bg-[#252926] overflow-hidden">
                  <div
                    className="h-full bg-[#1e40af] dark:bg-[#60a5fa]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved dictionary words */}
      {savedEntries.length > 0 && (
        <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
            Verbetes salvos no dicionário ({savedEntries.length})
          </h2>
          <div className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
            {savedEntries.map((entry) => (
              <div key={entry.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                <div>
                  <span className="font-medium text-[#171816] dark:text-[#eceeeb]">
                    {entry.meaningPt}
                  </span>
                  <span className="ml-2 font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">
                    {entry.transliteration}
                  </span>
                </div>
                <span lang="arc" dir="rtl" className="font-aramaic text-2xl text-[#171816] dark:text-[#eceeeb]">
                  {progress.preferences.showVowels ? entry.aramaicPointed : entry.aramaicUnpointed}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Preferences */}
      <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
          Preferências de leitura e aparência
        </h2>

        <div className="divide-y divide-[#e4e4e0] dark:divide-[#282c29]">
          <div className="py-3 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-[#171816] dark:text-[#eceeeb]">
                Tema de cores
              </div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Alterne entre leitura clara e escura.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdatePreferences({
                  theme: progress.preferences.theme === 'dark' ? 'light' : 'dark',
                })
              }
              className="min-h-[42px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-xs font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-2 cursor-pointer hover:bg-[#f2f2ee] dark:hover:bg-[#222623]"
            >
              {progress.preferences.theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" /> Tema claro
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" /> Tema escuro
                </>
              )}
            </button>
          </div>

          <div className="py-3 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-[#171816] dark:text-[#eceeeb]">
                Sinais vocálicos pedagógicos (niqqud)
              </div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Oculte para praticar a leitura sem vogais, como nos manuscritos do século I.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdatePreferences({ showVowels: !progress.preferences.showVowels })
              }
              className="min-h-[42px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-xs font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-2 cursor-pointer hover:bg-[#f2f2ee] dark:hover:bg-[#222623]"
            >
              {progress.preferences.showVowels ? (
                <>
                  <Eye className="w-4 h-4" /> Visíveis
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4" /> Ocultos
                </>
              )}
            </button>
          </div>

          <div className="py-3 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-[#171816] dark:text-[#eceeeb]">
                Transliteração nos exemplos
              </div>
              <div className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
                Desative quando quiser testar a leitura direta da escrita aramaica.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdatePreferences({
                  showTransliteration: !progress.preferences.showTransliteration,
                })
              }
              className="min-h-[42px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-xs font-medium text-[#171816] dark:text-[#eceeeb] cursor-pointer hover:bg-[#f2f2ee] dark:hover:bg-[#222623]"
            >
              {progress.preferences.showTransliteration ? 'Visível' : 'Oculta'}
            </button>
          </div>
        </div>
      </section>

      {/* Local Backup & Restore */}
      <section className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-[#171816] dark:text-[#eceeeb]">
            Backup e restauração local
          </h2>
          <p className="text-xs sm:text-sm text-[#5b5e58] dark:text-[#9ba09a]">
            Como o aplicativo não usa contas nem servidores, exporte um arquivo JSON para guardar ou transferir seu progresso entre dispositivos.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[#1d4ed8] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Exportar backup (JSON)</span>
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="min-h-[44px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-sm font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-2 hover:bg-[#f2f2ee] dark:hover:bg-[#222623] cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Restaurar backup</span>
          </button>
        </div>

        {statusMsg && (
          <div
            className={`text-xs font-medium flex items-center gap-1.5 ${
              statusMsg.type === 'ok'
                ? 'text-[#166534] dark:text-[#4ade80]'
                : 'text-[#991b1b] dark:text-[#f87171]'
            }`}
          >
            {statusMsg.type === 'ok' && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="pt-4 border-t border-[#e4e4e0] dark:border-[#282c29]">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs font-medium text-[#991b1b] dark:text-[#f87171] inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Zerar todo o progresso local</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#991b1b] dark:text-[#f87171] font-medium">
                Tem certeza? Esta ação apaga lições concluídas e revisões.
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                  setStatusMsg({ type: 'ok', text: 'Progresso local reiniciado.' });
                }}
                className="px-3 py-1.5 rounded-md bg-[#991b1b] text-white font-medium cursor-pointer"
              >
                Confirmar exclusão
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-md border border-[#d6d6d0] dark:border-[#343a36] text-[#3d403b] dark:text-[#c7cbc5] cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      <footer className="pt-6 border-t border-[#e4e4e0] dark:border-[#282c29] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5b5e58] dark:text-[#9ba09a]">
        <span className="tabular-nums">Versão 1.0</span>
        <a
          href="mailto:samuel.tiem@proton.me"
          className="font-medium text-[#1e40af] dark:text-[#60a5fa] hover:underline"
        >
          Contato
        </a>
      </footer>
    </div>
  );
}
