import Reveal from './Reveal.jsx';
import { STACK } from '../data/profile.js';

export default function Stack() {
  return (
    <section id="stack" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          Stack. <span>As ferramentas por trás de tudo.</span>
        </Reveal>
        <Reveal className="stack-list">
          {STACK.map(([name, color]) => (
            <span key={name} className="pill"><i style={{ background: color }} />{name}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
