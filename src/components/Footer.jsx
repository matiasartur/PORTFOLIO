import { useLang } from '../i18n/LangContext.jsx';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap">
        <span>Copyright © {new Date().getFullYear()} Artur Matias · MTS Studio. {t.footer.rights}</span>
        <span><a href="#top">{t.footer.top}</a></span>
      </div>
    </footer>
  );
}
