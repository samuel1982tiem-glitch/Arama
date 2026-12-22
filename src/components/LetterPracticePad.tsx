import { useEffect, useRef, useState, PointerEvent } from 'react';
import { Eraser, Eye, EyeOff, Volume2, Loader2 } from 'lucide-react';
import { ARAMAIC_ALPHABET } from '../data/alphabet';
import { playAiPronunciation, stopAllAramaicAudio } from '../lib/aramaicSpeech';

export function LetterPracticePad() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showGuide, setShowGuide] = useState(true);
  const [hasInk, setHasInk] = useState(false);
  const [audioStatus, setAudioStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [audioError, setAudioError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const letter = ARAMAIC_ALPHABET[selectedIndex];

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedIndex]);

  const getCoords = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getCoords(e);
    setHasInk(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pt = getCoords(e);
    const prev = lastPointRef.current ?? pt;
    const isDark = document.documentElement.classList.contains('dark');

    ctx.strokeStyle = isDark ? '#eceeeb' : '#171816';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  return (
    <div className="rounded-xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-base font-semibold text-[#171816] dark:text-[#eceeeb]">
            Caderno de escrita guiada
          </h4>
          <p className="text-xs text-[#5b5e58] dark:text-[#9ba09a]">
            Escolha uma letra abaixo e trace com o dedo ou mouse seguindo a direção indicada.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] text-[#3d403b] dark:text-[#c7cbc5] flex items-center gap-1.5 hover:bg-[#f2f2ee] dark:hover:bg-[#222623] cursor-pointer"
          >
            {showGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showGuide ? 'Ocultar guia' : 'Mostrar guia'}</span>
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            disabled={!hasInk}
            className="min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg border border-[#e4e4e0] dark:border-[#2d322e] text-[#3d403b] dark:text-[#c7cbc5] flex items-center gap-1.5 hover:bg-[#f2f2ee] dark:hover:bg-[#222623] disabled:opacity-40 cursor-pointer disabled:cursor-default"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Limpar</span>
          </button>
        </div>
      </div>

      {/* Letter Selector (RTL order visually represented right-to-left) */}
      <div
        dir="rtl"
        className="flex flex-wrap gap-1.5 pb-4 border-b border-[#e4e4e0] dark:border-[#282c29]"
      >
        {ARAMAIC_ALPHABET.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className={`min-w-[40px] h-10 rounded-md font-aramaic text-xl flex items-center justify-center transition-colors cursor-pointer ${
              idx === selectedIndex
                ? 'bg-[#1e40af] text-white dark:bg-[#3b82f6]'
                : 'bg-[#f2f2ee] dark:bg-[#222623] text-[#171816] dark:text-[#eceeeb] hover:bg-[#e7e7e2] dark:hover:bg-[#2b302c]'
            }`}
            title={item.namePt}
          >
            {item.glyph}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Canvas */}
        <div className="md:col-span-6 relative rounded-lg bg-[#f7f7f5] dark:bg-[#121413] border border-[#e4e4e0] dark:border-[#282c29] overflow-hidden select-none touch-none">
          {/* Baseline guidelines */}
          <div className="pointer-events-none absolute inset-x-0 top-1/4 border-t border-dashed border-[#d8d8d2] dark:border-[#2a2e2b]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-1/4 border-t border-[#d8d8d2] dark:border-[#2a2e2b]" />
          {showGuide && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span
                lang="arc"
                dir="rtl"
                className="font-aramaic text-[160px] leading-none text-[#171816]/[0.09] dark:text-[#eceeeb]/[0.09]"
              >
                {letter.glyph}
              </span>
            </div>
          )}
          <canvas
            ref={canvasRef}
            width={420}
            height={260}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-[220px] sm:h-[250px] block cursor-crosshair relative z-10"
          />
        </div>

        {/* Letter reference details */}
        <div className="md:col-span-6 space-y-3 text-sm">
          <div className="flex items-baseline gap-3">
            <span lang="arc" dir="rtl" className="font-aramaic text-4xl text-[#171816] dark:text-[#eceeeb]">
              {letter.glyph}
              {letter.finalGlyph ? ` / ${letter.finalGlyph}` : ''}
            </span>
            <div>
              <div className="font-semibold text-[#171816] dark:text-[#eceeeb]">
                {letter.order}. {letter.namePt}
              </div>
              <div className="font-mono text-xs text-[#1e40af] dark:text-[#60a5fa]">
                {letter.nameTranslit} · {letter.soundIpa}
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
            <strong className="text-[#171816] dark:text-[#eceeeb]">Som: </strong>
            {letter.soundPt}
          </p>

          <p className="text-xs leading-relaxed text-[#3d403b] dark:text-[#c7cbc5]">
            <strong className="text-[#171816] dark:text-[#eceeeb]">Traçado: </strong>
            {letter.strokeDirection}
          </p>

          <p className="text-xs leading-relaxed text-[#5b5e58] dark:text-[#9ba09a]">
            {letter.galileanNote}
          </p>

          <div className="pt-2 border-t border-[#e4e4e0] dark:border-[#282c29] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <span className="text-[#5b5e58] dark:text-[#9ba09a]">Exemplo:</span>
            <span lang="arc" dir="rtl" className="font-aramaic text-xl text-[#171816] dark:text-[#eceeeb]">
              {letter.exampleAramaicPointed}
            </span>
            <span className="font-mono text-[#1e40af] dark:text-[#60a5fa]">{letter.exampleTranslit}</span>
            <span className="text-[#3d403b] dark:text-[#c7cbc5]">({letter.exampleMeaning})</span>
            <button
              type="button"
              onClick={() => {
                if (audioStatus === 'playing' || audioStatus === 'loading') {
                  stopAllAramaicAudio();
                  setAudioStatus('idle');
                  return;
                }
                setAudioError(null);
                void playAiPronunciation(
                  {
                    aramaicPointed: letter.exampleAramaicPointed,
                    aramaicUnpointed: letter.exampleAramaicUnpointed,
                    transliteration: letter.exampleTranslit,
                    ipa: letter.audio.ipa,
                    dialect: letter.audio.dialect,
                  },
                  {
                    onLoading: () => setAudioStatus('loading'),
                    onStart: () => setAudioStatus('playing'),
                    onEnd: () => setAudioStatus('idle'),
                    onError: (msg) => {
                      setAudioStatus('idle');
                      setAudioError(msg);
                    },
                  }
                );
              }}
              title="Ouvir pronúncia por IA (requer internet na 1ª vez)"
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#d6d6d0] dark:border-[#343a36] bg-[#f7f7f5] dark:bg-[#1e221f] text-[#1e40af] dark:text-[#60a5fa] hover:bg-[#eff6ff] dark:hover:bg-[#172554] transition-colors cursor-pointer"
            >
              {audioStatus === 'loading' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>
                {audioStatus === 'loading'
                  ? 'Gerando...'
                  : audioStatus === 'playing'
                  ? 'Parar'
                  : 'Ouvir (IA)'}
              </span>
            </button>
          </div>
          {audioError && (
            <p className="text-[11px] text-[#b45309] dark:text-[#fbbf24] leading-relaxed">
              {audioError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
