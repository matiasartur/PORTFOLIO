import Reveal from './Reveal.jsx';
import CodeWindow from './CodeWindow.jsx';

export default function About({ repoCount }) {
  return (
    <section id="sobre">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          About me. <span>Code with purpose, design with attitude.</span>
        </Reveal>

        <div className="about-grid">
          <Reveal className="tile about-code">
            <span className="badge">👋 Hi, I'm Artur</span>
            <CodeWindow />
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal className="tile">
              <h4>Who I am</h4>
              <p>
                I'm <strong>Artur Matias</strong>, a <strong>fullstack</strong> developer passionate about code, new
                technologies and challenges. I work with <strong>React, Angular and Node.js</strong> on the front and
                back end, backed by a strong foundation in <strong>Java</strong>.
              </p>
            </Reveal>
            <Reveal className="tile">
              <h4>What drives me</h4>
              <p>
                I believe a great website isn't just beautiful: it's fast, clear and solves the user's problem. That's
                why I founded <strong>MTS Studio</strong>, where I turn ideas into digital products with a premium
                finish.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="tile" style={{ marginTop: 24 }}>
          <div className="stats">
            <div className="stat"><div className="n grad">{repoCount}</div><div className="l">Public repositories</div></div>
            <div className="stat"><div className="n">3+</div><div className="l">Frameworks I use daily</div></div>
            <div className="stat"><div className="n">1</div><div className="l">Studio founded</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
