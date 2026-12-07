import { useLang, LangToggle } from '../i18n/LangContext.jsx';

export default function Nav({ onHire }) {
  const { t } = useLang();

  return (
    <>
      <nav className="globalnav">
        <div className="wrap">
          <a href="#top" className="logo">
            Artur<b>.</b>
          </a>
          <div className="globalnav-right">
            <ul>
              {t.nav.links.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
            <LangToggle />
          </div>
        </div>
      </nav>

      <div className="localnav">
        <div className="wrap">
          <h2>Artur Matias</h2>
          <div className="right">
            <a className="link" href="#sobre">
              {t.nav.overview}
            </a>
            <a className="link" href="#repos">
              {t.nav.projects}
            </a>
            <button className="btn sm" onClick={onHire}>
              {t.nav.hire}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
