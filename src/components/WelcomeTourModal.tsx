import { useEffect, useState } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';

interface WelcomeTourModalProps {
  onFinish: () => void;
}

const TOUR_STEPS = [
  {
    kicker: 'Bem-vindo ao ARAMA',
    title: 'Aprenda o aramaico da época de Jesus',
    description:
      'O curso está organizado em seis níveis progressivos, do alfabeto em escrita quadrada à leitura de expressões dos Evangelhos e textos históricos. Tudo funciona diretamente neste dispositivo, sem necessidade de internet.',
  },
  {
    kicker: 'Leitura e pronúncia',
    title: 'Vogais pedagógicas e transparência fonética',
    description:
      'Você pode alternar a exibição dos sinais vocálicos (niqqud) e da transliteração para treinar como nos manuscritos do século I. Onde não há gravação acadêmica incluída, exibimos o guia fonético escrito (AFI e aproximação em português).',
  },
  {
    kicker: 'Ferramentas de estudo',
    title: 'Dicionário, Prática e Gramática',
    description:
      'Consulte verbetes verificados com atribuição de fonte no Dicionário, reforce erros automaticamente na fila de revisão da aba Praticar e revise paradigmas e diferenças entre dialetos na aba Gramática.',
  },
  {
    kicker: 'Armazenamento local',
    title: 'Seu progresso fica salvo aqui',
    description:
      'Não há contas, assinaturas nem anúncios. Na aba Meu Progresso você acompanha seu avanço nos seis níveis, altera o tema claro ou escuro e pode exportar ou restaurar backups em JSON.',
  },
];

export function WelcomeTourModal({ onFinish }: WelcomeTourModalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = TOUR_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onFinish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onFinish]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-tour-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#181b19] border border-[#e4e4e0] dark:border-[#282c29] p-6 sm:p-7 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="text-xs font-medium text-[#1e40af] dark:text-[#60a5fa] tabular-nums">
            {step.kicker} · {stepIndex + 1} de {TOUR_STEPS.length}
          </div>
          <button
            type="button"
            onClick={onFinish}
            aria-label="Pular tour"
            className="min-w-[36px] min-h-[36px] -mt-1.5 -mr-2 flex items-center justify-center rounded-lg text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] hover:bg-[#f2f2ee] dark:hover:bg-[#222623] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <h2
            id="welcome-tour-title"
            className="font-display text-2xl font-semibold text-[#171816] dark:text-[#eceeeb] text-balance leading-snug"
          >
            {step.title}
          </h2>
          <p className="text-sm sm:text-base text-[#3d403b] dark:text-[#c7cbc5] leading-relaxed">
            {step.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          {TOUR_STEPS.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-colors ${
                idx === stepIndex
                  ? 'w-6 bg-[#1e40af] dark:bg-[#60a5fa]'
                  : 'w-2 bg-[#deded8] dark:bg-[#2f3430]'
              }`}
            />
          ))}
        </div>

        <div className="pt-2 border-t border-[#e4e4e0] dark:border-[#282c29] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onFinish}
            className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] transition-colors cursor-pointer whitespace-nowrap"
          >
            Pular tour
          </button>

          <div className="flex items-center gap-2">
            {!isFirst && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => i - 1)}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#d6d6d0] dark:border-[#343a36] text-sm font-medium text-[#171816] dark:text-[#eceeeb] inline-flex items-center gap-1.5 hover:bg-[#f2f2ee] dark:hover:bg-[#222623] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (isLast) {
                  onFinish();
                } else {
                  setStepIndex((i) => i + 1);
                }
              }}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-[#1e40af] text-white text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#1d4ed8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{isLast ? 'Começar' : 'Próximo'}</span>
              {!isLast && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
