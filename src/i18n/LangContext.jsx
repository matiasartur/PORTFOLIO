import { createContext, useContext, useEffect, useState } from 'react';
import { STRINGS } from './strings.jsx';

const KEY = 'portfolio-lang';
const LangContext = createContext(null);

const initialLang = () => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch {}
  return 'en';
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const t = STRINGS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(KEY, lang);
    } catch {}

    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
  }, [lang, t]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

export function LangToggle() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="lang-toggle" role="group" aria-label={t.langLabel}>
      {['en', 'pt'].map(l => (
        <button
          key={l}
          className={l === lang ? 'on' : ''}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
