import Reveal from './Reveal.jsx';
import { STACK } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

export default function Stack() {
  const { t } = useLang();

  return (
    <section id="stack" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          {t.stack.head} <span>{t.stack.headSub}</span>
        </Reveal>
        <Reveal className="stack-list">
          {STACK.map(([name, color]) => (
            <span key={name} className="pill">
              <i style={{ background: color }} />
              {name}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
