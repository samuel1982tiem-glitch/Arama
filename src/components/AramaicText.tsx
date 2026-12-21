interface AramaicBlockProps {
  pointed: string;
  unpointed: string;
  transliteration?: string;
  translationPt?: string;
  showVowels: boolean;
  showTransliteration?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'right' | 'center';
}

const SIZE_CLASSES: Record<NonNullable<AramaicBlockProps['size']>, string> = {
  sm: 'text-xl leading-relaxed',
  md: 'text-2xl leading-relaxed',
  lg: 'text-3xl sm:text-4xl leading-snug',
  xl: 'text-5xl sm:text-6xl leading-none',
};

export function AramaicText({
  pointed,
  unpointed,
  showVowels,
  size = 'md',
  className = '',
}: {
  pointed: string;
  unpointed: string;
  showVowels: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  return (
    <span
      dir="rtl"
      lang="arc"
      className={`font-aramaic font-normal text-[#171816] dark:text-[#f2f4f0] ${SIZE_CLASSES[size]} ${className}`}
    >
      {showVowels ? pointed : unpointed}
    </span>
  );
}

export function AramaicBlock({
  pointed,
  unpointed,
  transliteration,
  translationPt,
  showVowels,
  showTransliteration = true,
  size = 'lg',
  align = 'left',
}: AramaicBlockProps) {
  const alignClass =
    align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-1 ${alignClass}`}>
      <AramaicText pointed={pointed} unpointed={unpointed} showVowels={showVowels} size={size} />
      {showTransliteration && transliteration && (
        <span className="font-mono text-sm text-[#1e40af] dark:text-[#60a5fa] tracking-tight">
          {transliteration}
        </span>
      )}
      {translationPt && (
        <span className="text-sm sm:text-base text-[#3d403b] dark:text-[#c7cbc5]">
          {translationPt}
        </span>
      )}
    </div>
  );
}
