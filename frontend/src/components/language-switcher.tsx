'use client';

import { useLangStore } from '@/lib/lang';
import type { Locale } from '@/lib/translations';
import { cn } from '@/lib/utils';

const languages: { code: Locale; label: string; native: string }[] = [
  { code: 'en', label: 'English',  native: 'English' },
  { code: 'ar', label: 'Arabic',   native: 'العربية' },
  { code: 'am', label: 'Amharic',  native: 'አማርኛ'   },
];

interface LanguageSwitcherProps {
  className?: string;
  variant?: 'pills' | 'dropdown';
}

export function LanguageSwitcher({ className, variant = 'pills' }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLangStore();

  if (variant === 'pills') {
    return (
      <div className={cn('flex items-center gap-1', className)}>
        {languages.map(({ code, native }) => (
          <button
            key={code}
            onClick={() => setLocale(code)}
            className={cn(
              'px-3 py-1 rounded-md text-xs font-medium transition-all',
              locale === code
                ? 'bg-teal-600 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/10',
            )}
            aria-label={`Switch to ${native}`}
          >
            {native}
          </button>
        ))}
      </div>
    );
  }

  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className={cn(
        'bg-transparent text-sm text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500',
        className,
      )}
    >
      {languages.map(({ code, native }) => (
        <option key={code} value={code}>
          {native}
        </option>
      ))}
    </select>
  );
}
