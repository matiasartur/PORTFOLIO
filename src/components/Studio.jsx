import Reveal from './Reveal.jsx';
import { MTS_URL, GITHUB_URL } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

const split = (text, offset = 0, className = '') =>
  [...text].map((ch, i) => (
    <span key={i} className={`ch ${className}`} style={{ '--i': i + offset }}>
      {ch === ' ' ? ' ' : ch}
    </span>
  ));

export default function Studio() {
  const { t } = useLang();
  const STUDIO_CARDS = t.studio.cards;

  return (
    <section className="studio" id="mts">
      <div className="grid-bg" />
      <div className="wrap">
        <Reveal as="span" className="chip">
          {t.studio.chip}
        </Reveal>
        <Reveal as="h2" className="split" aria-label="MTS Studio.">
          {split('MTS', 0, 'grad')}
          {split(' Studio.', 3)}
        </Reveal>
        <Reveal as="p" className="lead">
          {t.studio.lead}
        </Reveal>

        <Reveal className="pipeline" aria-hidden="true">
          <div className="pipe-line">
            <span className="pipe-dot" />
          </div>
          {STUDIO_CARDS.map((c, i) => (
            <div key={c.icon} className="pipe-node" style={{ '--n': i }}>
              <span className="pipe-num">0{i + 1}</span>
              <span className="pipe-label">{c.title}</span>
            </div>
          ))}
        </Reveal>

        <div className="studio-cards">
          {STUDIO_CARDS.map((c, i) => (
            <Reveal key={c.icon} className="tile step" style={{ '--n': i }}>
              <div className="ic">{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="ctas">
          <a className="btn" href={MTS_URL} target="_blank" rel="noopener noreferrer">
            {t.studio.visit}
          </a>
          <a
            className="btn ghost"
            href={`${GITHUB_URL}/MTS_Studio`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.studio.viewCode}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
