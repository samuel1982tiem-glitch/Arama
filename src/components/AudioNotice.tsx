import { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { AudioMetadata, CONFIDENCE_LABELS } from '../data/types';

interface AudioNoticeProps {
  audio: AudioMetadata;
  compact?: boolean;
}

export function AudioNotice({ audio, compact = false }: AudioNoticeProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [showMeta, setShowMeta] = useState(false);

  const hasBundledAudio = Boolean(audio.bundledAudioUrl);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <div className="rounded-lg bg-[#f2f2ee] dark:bg-[#1e221f] border border-[#e4e4e0] dark:border-[#2d322e] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          {hasBundledAudio ? (
            <>
              <audio
                ref={audioRef}
                src={audio.bundledAudioUrl ?? undefined}
                onEnded={() => setPlaying(false)}
                preload="none"
              />
              <button
                type="button"
                onClick={togglePlay}
                className="min-h-[40px] px-3 py-1.5 rounded-md bg-[#1e40af] text-white text-xs font-medium flex items-center gap-1.5 hover:bg-[#1d4ed8] transition-colors cursor-pointer shrink-0"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? 'Pausar' : 'Ouvir offline'}</span>
              </button>
              <Volume2 className="w-3.5 h-3.5 text-[#5b5e58] dark:text-[#9ba09a] shrink-0" />
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]">
              <VolumeX className="w-3.5 h-3.5 shrink-0" />
              <span>Áudio acadêmico ainda não incluído</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowMeta((v) => !v)}
          className="text-xs font-medium text-[#1e40af] dark:text-[#60a5fa] flex items-center gap-1 hover:underline cursor-pointer shrink-0"
        >
          <span>{showMeta ? 'Ocultar metadados' : 'Base fonética'}</span>
          {showMeta ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
        <span className="font-mono text-xs text-[#171816] dark:text-[#eceeeb]">
          AFI: {audio.ipa}
        </span>
        <span className="text-[#9ba09a]" aria-hidden="true">·</span>
        <span className="text-xs text-[#3d403b] dark:text-[#c7cbc5]">
          Guia aproximado: <strong className="font-semibold text-[#171816] dark:text-[#eceeeb]">{audio.portugueseGuide}</strong>
        </span>
      </div>

      {!compact && audio.articulationNotes && (
        <p className="mt-1.5 text-xs text-[#5b5e58] dark:text-[#9ba09a] leading-relaxed">
          {audio.articulationNotes}
        </p>
      )}

      {showMeta && (
        <dl className="mt-3 pt-2.5 border-t border-[#e4e4e0] dark:border-[#2d322e] grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
          <div>
            <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Dialeto</dt>
            <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{audio.dialect}</dd>
          </div>
          <div>
            <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Período histórico</dt>
            <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{audio.historicalPeriod}</dd>
          </div>
          <div>
            <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Confiança</dt>
            <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">
              {CONFIDENCE_LABELS[audio.confidenceLevel]}
            </dd>
          </div>
          <div>
            <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Base</dt>
            <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">{audio.pronunciationBasis}</dd>
          </div>
          {!hasBundledAudio && (
            <div className="sm:col-span-2 pt-1 text-[#5b5e58] dark:text-[#9ba09a]">
              Nenhuma voz moderna de hebraico, árabe ou siríaco é substituída como se fosse aramaico galileu do século I.
            </div>
          )}
          {audio.speakerAttribution && (
            <div className="sm:col-span-2">
              <dt className="text-[#5b5e58] dark:text-[#9ba09a]">Gravação / licença</dt>
              <dd className="font-medium text-[#171816] dark:text-[#eceeeb]">
                {audio.speakerAttribution} {audio.license ? `· ${audio.license}` : ''}
              </dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}
