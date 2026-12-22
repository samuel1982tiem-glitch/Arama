import { useState, RefObject } from 'react';
import { Delete, Keyboard, ChevronDown, ChevronUp, Space, RotateCcw } from 'lucide-react';

interface KeyDef {
  char: string;
  hint: string;
  label?: string;
}

const ROW_1: KeyDef[] = [
  { char: 'א', hint: 'ʾ' },
  { char: 'ב', hint: 'b' },
  { char: 'ג', hint: 'g' },
  { char: 'ד', hint: 'd' },
  { char: 'ה', hint: 'h' },
  { char: 'ו', hint: 'w' },
  { char: 'ז', hint: 'z' },
  { char: 'ח', hint: 'ḥ' },
  { char: 'ט', hint: 'ṭ' },
  { char: 'י', hint: 'y' },
  { char: 'כ', hint: 'k' },
];

const ROW_2: KeyDef[] = [
  { char: 'ל', hint: 'l' },
  { char: 'מ', hint: 'm' },
  { char: 'נ', hint: 'n' },
  { char: 'ס', hint: 's' },
  { char: 'ע', hint: 'ʿ' },
  { char: 'פ', hint: 'p' },
  { char: 'צ', hint: 'ṣ' },
  { char: 'ק', hint: 'q' },
  { char: 'ר', hint: 'r' },
  { char: 'ש', hint: 'š' },
  { char: 'ת', hint: 't' },
];

const FINAL_KEYS: KeyDef[] = [
  { char: 'ך', hint: 'k fin.' },
  { char: 'ם', hint: 'm fin.' },
  { char: 'ן', hint: 'n fin.' },
  { char: 'ף', hint: 'p fin.' },
  { char: 'ץ', hint: 'ṣ fin.' },
];

const VOWEL_KEYS: KeyDef[] = [
  { char: '\u05B8', label: '◌ָ', hint: 'ā' },
  { char: '\u05B7', label: '◌ַ', hint: 'a' },
  { char: '\u05B5', label: '◌ֵ', hint: 'ē' },
  { char: '\u05B6', label: '◌ֶ', hint: 'e' },
  { char: '\u05B4', label: '◌ִ', hint: 'i' },
  { char: '\u05B9', label: '◌ֹ', hint: 'ō' },
  { char: '\u05BB', label: '◌ֻ', hint: 'u' },
  { char: '\u05B0', label: '◌ְ', hint: 'ə' },
  { char: '\u05B2', label: '◌ֲ', hint: 'ă' },
  { char: '\u05BC', label: '◌ּ', hint: 'dag.' },
];

export function hasAramaicChars(text: string): boolean {
  return /[\u0590-\u05FF]/.test(text);
}

interface AramaicKeyboardProps {
  value: string;
  onChange: (nextValue: string) => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  disabled?: boolean;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export function AramaicKeyboard({
  value,
  onChange,
  inputRef,
  disabled = false,
  defaultOpen = true,
  collapsible = true,
}: AramaicKeyboardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [showVowelsRow, setShowVowelsRow] = useState(false);

  const insertAtCursor = (text: string) => {
    if (disabled) return;
    const el = inputRef?.current;
    if (el && el.selectionStart !== null && el.selectionEnd !== null) {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = value.slice(0, start) + text + value.slice(end);
      const nextPos = start + text.length;
      onChange(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(nextPos, nextPos);
      });
    } else {
      onChange(value + text);
      if (el) {
        requestAnimationFrame(() => el.focus());
      }
    }
  };

  const handleBackspace = () => {
    if (disabled || value.length === 0) return;
    const el = inputRef?.current;
    if (el && el.selectionStart !== null && el.selectionEnd !== null) {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      if (start !== end) {
        const next = value.slice(0, start) + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          el.focus();
          el.setSelectionRange(start, start);
        });
        return;
      }
      if (start > 0) {
        // Delete one code point before the cursor so combining marks can be removed cleanly
        const before = Array.from(value.slice(0, start));
        const removed = before.pop() ?? '';
        const newStart = start - removed.length;
        const next = before.join('') + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          el.focus();
          el.setSelectionRange(newStart, newStart);
        });
        return;
      }
      return;
    }

    const chars = Array.from(value);
    chars.pop();
    onChange(chars.join(''));
    if (el) {
      requestAnimationFrame(() => el.focus());
    }
  };

  const handleClear = () => {
    if (disabled || !value) return;
    onChange('');
    const el = inputRef?.current;
    if (el) {
      requestAnimationFrame(() => el.focus());
    }
  };

  const keepFocus = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };

  const keyBase =
    'rounded-md border border-[#d6d6d0] dark:border-[#343a36] bg-white dark:bg-[#202421] text-[#171816] dark:text-[#eceeeb] hover:border-[#1e40af] dark:hover:border-[#60a5fa] active:scale-95 transition-transform disabled:opacity-40 cursor-pointer disabled:cursor-default select-none flex flex-col items-center justify-center';

  return (
    <div className="rounded-lg bg-[#f2f2ee] dark:bg-[#141715] border border-[#e4e4e0] dark:border-[#282c29]">
      <div className="px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Keyboard className="w-4 h-4 text-[#1e40af] dark:text-[#60a5fa] shrink-0" />
          <span className="text-xs font-medium text-[#171816] dark:text-[#eceeeb] truncate">
            Teclado aramaico
          </span>
          {open && (
            <button
              type="button"
              onMouseDown={keepFocus}
              onClick={() => setShowVowelsRow((v) => !v)}
              className="text-[11px] font-medium text-[#1e40af] dark:text-[#60a5fa] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showVowelsRow ? 'Ocultar vogais' : '+ Vogais (niqqud)'}
            </button>
          )}
        </div>

        {collapsible && (
          <button
            type="button"
            onMouseDown={keepFocus}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="min-h-[32px] px-2 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a] hover:text-[#171816] dark:hover:text-[#eceeeb] inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>{open ? 'Ocultar' : 'Abrir'}</span>
            {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {open && (
        <div className="px-2.5 pb-3 pt-1.5 border-t border-[#e4e4e0] dark:border-[#282c29] space-y-1.5">
          {/* Row 1 (RTL order: Alef starts on the right) */}
          <div dir="rtl" className="grid grid-cols-6 sm:grid-cols-11 gap-1">
            {ROW_1.map((k) => (
              <button
                key={k.char}
                type="button"
                disabled={disabled}
                onMouseDown={keepFocus}
                onClick={() => insertAtCursor(k.char)}
                title={`${k.char} (${k.hint})`}
                aria-label={`Inserir letra ${k.char} (${k.hint})`}
                className={`${keyBase} min-h-[44px] py-1`}
              >
                <span lang="arc" dir="rtl" className="font-aramaic text-xl leading-none">
                  {k.char}
                </span>
                <span dir="ltr" className="font-mono text-[10px] text-[#5b5e58] dark:text-[#9ba09a] leading-tight mt-0.5">
                  {k.hint}
                </span>
              </button>
            ))}
          </div>

          {/* Row 2 (RTL order) */}
          <div dir="rtl" className="grid grid-cols-6 sm:grid-cols-11 gap-1">
            {ROW_2.map((k) => (
              <button
                key={k.char}
                type="button"
                disabled={disabled}
                onMouseDown={keepFocus}
                onClick={() => insertAtCursor(k.char)}
                title={`${k.char} (${k.hint})`}
                aria-label={`Inserir letra ${k.char} (${k.hint})`}
                className={`${keyBase} min-h-[44px] py-1`}
              >
                <span lang="arc" dir="rtl" className="font-aramaic text-xl leading-none">
                  {k.char}
                </span>
                <span dir="ltr" className="font-mono text-[10px] text-[#5b5e58] dark:text-[#9ba09a] leading-tight mt-0.5">
                  {k.hint}
                </span>
              </button>
            ))}
          </div>

          {/* Optional pedagogical vowel points (niqqud) */}
          {showVowelsRow && (
            <div dir="rtl" className="grid grid-cols-5 sm:grid-cols-10 gap-1 pt-0.5">
              {VOWEL_KEYS.map((k) => (
                <button
                  key={k.char}
                  type="button"
                  disabled={disabled}
                  onMouseDown={keepFocus}
                  onClick={() => insertAtCursor(k.char)}
                  title={`Vogal ${k.hint}`}
                  aria-label={`Inserir sinal vocálico ${k.hint}`}
                  className={`${keyBase} min-h-[40px] py-1 bg-[#eff3fb] dark:bg-[#192233] border-[#cfd9ec] dark:border-[#2a3954]`}
                >
                  <span lang="arc" dir="rtl" className="font-aramaic text-lg leading-none">
                    {k.label}
                  </span>
                  <span dir="ltr" className="font-mono text-[10px] text-[#1e40af] dark:text-[#93c5fd] leading-tight mt-0.5">
                    {k.hint}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Row 3: 5 Final letters + controls */}
          <div className="pt-0.5 flex flex-wrap items-center gap-1.5 justify-between">
            <div dir="rtl" className="flex items-center gap-1 flex-wrap">
              <span dir="ltr" className="text-[10px] font-medium text-[#5b5e58] dark:text-[#9ba09a] ml-1 mr-0.5">
                Finais:
              </span>
              {FINAL_KEYS.map((k) => (
                <button
                  key={k.char}
                  type="button"
                  disabled={disabled}
                  onMouseDown={keepFocus}
                  onClick={() => insertAtCursor(k.char)}
                  title={`${k.char} (${k.hint})`}
                  aria-label={`Inserir forma final ${k.char}`}
                  className={`${keyBase} min-w-[38px] min-h-[40px] px-1.5 py-0.5`}
                >
                  <span lang="arc" dir="rtl" className="font-aramaic text-xl leading-none">
                    {k.char}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 ml-auto">
              <button
                type="button"
                disabled={disabled}
                onMouseDown={keepFocus}
                onClick={() => insertAtCursor(' ')}
                aria-label="Inserir espaço"
                className={`${keyBase} min-h-[40px] px-3 flex-row gap-1 text-xs font-medium`}
              >
                <Space className="w-3.5 h-3.5" />
                <span>Espaço</span>
              </button>
              <button
                type="button"
                disabled={disabled || value.length === 0}
                onMouseDown={keepFocus}
                onClick={handleBackspace}
                aria-label="Apagar último caractere"
                className={`${keyBase} min-h-[40px] px-3 flex-row gap-1 text-xs font-medium`}
              >
                <Delete className="w-3.5 h-3.5" />
                <span>Apagar</span>
              </button>
              <button
                type="button"
                disabled={disabled || value.length === 0}
                onMouseDown={keepFocus}
                onClick={handleClear}
                aria-label="Limpar campo"
                className={`${keyBase} min-h-[40px] px-2.5 flex-row gap-1 text-xs font-medium text-[#5b5e58] dark:text-[#9ba09a]`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Limpar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
