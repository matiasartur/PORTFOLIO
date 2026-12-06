import Reveal from './Reveal.jsx';
import CodeWindow from './CodeWindow.jsx';

export default function About({ repoCount }) {
  return (
    <section id="sobre">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          Sobre mim. <span>Código com propósito, design com atitude.</span>
        </Reveal>

        <div className="about-grid">
          <Reveal className="tile about-code">
            <span className="badge">👋 Olá, eu sou o Artur</span>
            <CodeWindow />
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Reveal className="tile">
              <h4>Quem sou</h4>
              <p>
                Sou <strong>Artur Matias</strong>, desenvolvedor <strong>fullstack</strong> apaixonado por código,
                novas tecnologias e desafios. Trabalho com <strong>React, Angular e Node.js</strong> no front e no
                back, e tenho uma base forte em <strong>Java</strong> construída na faculdade.
              </p>
            </Reveal>
            <Reveal className="tile">
              <h4>O que me move</h4>
              <p>
                Acredito que um bom site não é só bonito: ele é rápido, claro e resolve o problema de quem usa. Foi
                com essa ideia que fundei a <strong>MTS Studio</strong>, onde transformo ideias em produtos digitais
                com acabamento de primeira.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="tile" style={{ marginTop: 24 }}>
          <div className="stats">
            <div className="stat"><div className="n grad">{repoCount}</div><div className="l">Repositórios públicos</div></div>
            <div className="stat"><div className="n">3+</div><div className="l">Frameworks no dia a dia</div></div>
            <div className="stat"><div className="n">1</div><div className="l">Estúdio fundado</div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
