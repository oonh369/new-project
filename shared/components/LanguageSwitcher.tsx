'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setLanguage('ru')}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
          language === 'ru'
            ? 'brand-gradient text-white shadow-brand'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
        }`}
      >
        RU
      </button>
      <button
        onClick={() => setLanguage('kz')}
        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
          language === 'kz'
            ? 'brand-gradient text-white shadow-brand'
            : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
        }`}
      >
        KZ
      </button>
    </div>
  );
}
