import BuildAnimation from './BuildAnimation.jsx';

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="grid-bg" />
      <div className="eyebrow">Artur Matias</div>
      <h1>Dev Pro.</h1>
      <p className="tagline">Fullstack. Criativo. Feito pra entregar.</p>
      <div className="ctas">
        <a className="btn" href="#repos">Ver projetos</a>
        <a className="btn ghost" href="#mts">Conhecer a MTS Studio</a>
      </div>
      <BuildAnimation />
    </header>
  );
}
