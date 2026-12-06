import Reveal from './Reveal.jsx';
import { MTS_URL, GITHUB_URL, STUDIO_CARDS } from '../data/profile.js';

// Quebra o texto em letras para animar uma a uma
const split = (text, offset = 0, className = '') =>
  [...text].map((ch, i) => (
    <span key={i} className={`ch ${className}`} style={{ '--i': i + offset }}>
      {ch === ' ' ? ' ' : ch}
    </span>
  ));

export default function Studio() {
  return (
    <section className="studio" id="mts">
      <div className="grid-bg" />
      <div className="wrap">
        <Reveal as="span" className="chip">Minha empresa</Reveal>
        <Reveal as="h2" className="split" aria-label="MTS Studio.">
          {split('MTS', 0, 'grad')}
          {split(' Studio.', 3)}
        </Reveal>
        <Reveal as="p" className="lead">
          Um estúdio de desenvolvimento web focado em criar sites modernos, rápidos e memoráveis para marcas que
          querem se destacar.
        </Reveal>

        {/* Linha do processo: um ponto de luz percorre as 3 etapas e acende cada uma */}
        <Reveal className="pipeline" aria-hidden="true">
          <div className="pipe-line"><span className="pipe-dot" /></div>
          {STUDIO_CARDS.map((c, i) => (
            <div key={c.title} className="pipe-node" style={{ '--n': i }}>
              <span className="pipe-num">0{i + 1}</span>
              <span className="pipe-label">{c.title}</span>
            </div>
          ))}
        </Reveal>

        <div className="studio-cards">
          {STUDIO_CARDS.map((c, i) => (
            <Reveal key={c.title} className="tile step" style={{ '--n': i }}>
              <div className="ic">{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="ctas">
          <a className="btn" href={MTS_URL} target="_blank" rel="noopener noreferrer">Visitar mtsstudio.io</a>
          <a className="btn ghost" href={`${GITHUB_URL}/MTS_Studio`} target="_blank" rel="noopener noreferrer">Ver código</a>
        </Reveal>
      </div>
    </section>
  );
}
