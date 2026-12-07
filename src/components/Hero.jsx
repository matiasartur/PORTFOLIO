import BuildAnimation from './BuildAnimation.jsx';
import { useLang } from '../i18n/LangContext.jsx';

export default function Hero() {
  const { t } = useLang();

  return (
    <header className="hero" id="top">
      <div className="grid-bg" />
      <div className="eyebrow">Artur Matias</div>
      <h1>Dev Pro.</h1>
      <p className="tagline">{t.hero.tagline}</p>
      <div className="ctas">
        <a className="btn" href="#repos">
          {t.hero.viewProjects}
        </a>
        <a className="btn ghost" href="#mts">
          {t.hero.discover}
        </a>
      </div>
      <BuildAnimation />
    </header>
  );
}
