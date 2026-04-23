'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { translations, type Locale } from './translations';

interface LangState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof translations.en;
  dir: 'ltr' | 'rtl';
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      locale: 'en',
      t: translations.en,
      dir: 'ltr',
      setLocale: (locale) =>
        set({
          locale,
          t: translations[locale] as typeof translations.en,
          dir: locale === 'ar' ? 'rtl' : 'ltr',
        }),
    }),
    { name: 'darul-shifa-lang' },
  ),
);
