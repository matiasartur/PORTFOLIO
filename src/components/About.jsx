import Reveal from './Reveal.jsx';
import CodeWindow from './CodeWindow.jsx';
import { useLang } from '../i18n/LangContext.jsx';

export default function About({ repoCount }) {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="sobre">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          {a.head} <span>{a.headSub}</span>
        </Reveal>

        <div className="about-grid">
          <Reveal className="tile about-code">
            <span className="badge">{a.badge}</span>
            <CodeWindow />
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal className="tile">
              <h4>{a.whoTitle}</h4>
              <p>{a.who}</p>
            </Reveal>
            <Reveal className="tile">
              <h4>{a.driveTitle}</h4>
              <p>{a.drive}</p>
            </Reveal>
          </div>
        </div>

        <Reveal className="tile" style={{ marginTop: 24 }}>
          <div className="stats">
            <div className="stat">
              <div className="n grad">{repoCount}</div>
              <div className="l">{a.stats[0]}</div>
            </div>
            <div className="stat">
              <div className="n">3+</div>
              <div className="l">{a.stats[1]}</div>
            </div>
            <div className="stat">
              <div className="n">1</div>
              <div className="l">{a.stats[2]}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
