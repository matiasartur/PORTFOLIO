import BuildAnimation from './BuildAnimation.jsx';

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="grid-bg" />
      <div className="eyebrow">Artur Matias</div>
      <h1>Dev Pro.</h1>
      <p className="tagline">Fullstack. Creative. Built to deliver.</p>
      <div className="ctas">
        <a className="btn" href="#repos">View projects</a>
        <a className="btn ghost" href="#mts">Discover MTS Studio</a>
      </div>
      <BuildAnimation />
    </header>
  );
}
