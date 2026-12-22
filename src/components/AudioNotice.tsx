import { useEffect, useMemo, useState } from 'react';
import { Square, Volume2, ChevronDown, ChevronUp } from 'lucide-react';
import { AudioMetadata, CONFIDENCE_LABELS } from '../data/types';
import {
  getBundledAudioUrl,
  playOfflinePronunciation,
  stopAllAramaicAudio,
} from '../lib/aramaicSpeech';

interface AudioNoticeProps {
  audio: AudioMetadata;
  aramaicPointed?: string;
  aramaicUnpointed?: string;
  transliteration?: string;
  compact?: boolean;
}

export function AudioNotice({
  audio,
  aramaicPointed,
  aramaicUnpointed,
  transliteration,
  compact = false,
}: AudioNoticeProps) {
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [showMeta, setShowMeta] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasExplicitBundledAudio = Boolean(audio.bundledAudioUrl);

  const audioUrl = useMemo(() => {
    if (audio.bundledAudioUrl) return audio.bundledAudioUrl;
    return getBundledAudioUrl({
      aramaicPointed,
      aramaicUnpointed,
      transliteration,
      ipa: audio.ipa,
      dialect: audio.dialect,
    });
  }, [audio.bundledAudioUrl, audio.ipa, audio.dialect, aramaicPointed, aramaicUnpointed, transliteration]);

  useEffect(() => {
    setPlaying(false);
    setErrorMsg(null);
    return () => {
      stopAllAramaicAudio();
    };
  }, [audioUrl]);

  const togglePlay = async () => {
    if (!audioUrl) return;
    if (playing) {
      stopAllAramaicAudio();
      setPlaying(false);
      return;
    }

    setErrorMsg(null);
    await playOfflinePronunciation(audioUrl, {
      slow,
      onStart: () => setPlaying(true),
      onEnd: () => setPlaying(false),
      onError: (msg) => {
        setPlaying(false);
        setErrorMsg(msg);
      },
    });
  };

  return (
    <div className="rounded-lg bg-[#f2f2ee] dark:bg-[#1e221f] border border-[#e4e4e0] dark:border-[#2d322e] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {audioUrl && (
            <>
              <button
                type="button"
                onClick={() => void togglePlay()}
                title="Ouvir pronúncia offline"
                className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                  playing
                    ? 'bg-[#171816] text-white dark:bg-[#eceeeb] dark:text-[#101211]'
                    : 'bg-[#1e40af] text-white hover:bg-[#1d4ed8]'
                }`}
              >
                {playing ? (
                  <Square className="w-3 h-3 fill-current" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>{playing ? 'Parar' : 'Ouvir offline'}</span>
              </button>

              <button
                type="button"
                onClick={() => setSlow((v) => !v)}
                aria-pressed={slow}
                title="Alternar velocidade lenta para estudo"
                className={`min-h-[36px] px-2.5 py-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  slow
                    ? 'border-[#1e40af] bg-[#eff6ff] text-[#1e40af] dark:bg-[#172554] dark:border-[#60a5fa] dark:text-[#bfdbfe]'
                    : 'border-[#d6d6d0] dark:border-[#343a36] bg-transparent text-[#5b5e58] dark:text-[#9ba09a] hover:bg-[#e7e7e2] dark:hover:bg-[#282d29]'
                }`}
              >
                {slow ? '0.7×' : '1.0×'}
              </button>

              {!compact && (
                <span className="text-[11px] text-[#5b5e58] dark:text-[#9ba09a]">
                  Áudio offline
                </span>
              )}
            </>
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

      {errorMsg && (
        <p className="mt-2 text-xs text-[#b45309] dark:text-[#fbbf24] leading-relaxed">
          {errorMsg}
        </p>
      )}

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
          {audioUrl && !hasExplicitBundledAudio && (
            <div className="sm:col-span-2 pt-1 text-[#5b5e58] dark:text-[#9ba09a] leading-relaxed">
              Áudio local empacotado para reprodução 100% offline (reconstrução pré-gerada a partir da escrita aramaica vocalizada, transliteração acadêmica e dialeto histórico — não é uma gravação histórica original).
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
