import Reveal from './Reveal.jsx';
import { MTS_URL, GITHUB_URL } from '../data/profile.js';

export default function Contact() {
  return (
    <section className="contact" id="contato" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <Reveal as="h2">Vamos criar algo <span className="grad">incrível</span>.</Reveal>
        <Reveal as="p">Tem um projeto em mente? Fale comigo ou com a MTS Studio.</Reveal>
        <Reveal className="ctas">
          <a className="btn" href={MTS_URL} target="_blank" rel="noopener noreferrer">MTS Studio</a>
          <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
        </Reveal>
      </div>
    </section>
  );
}
