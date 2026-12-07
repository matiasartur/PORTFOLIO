import Reveal from './Reveal.jsx';
import { ContactList } from './ContactModal.jsx';
import { MTS_URL } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

export default function Contact({ onHire }) {
  const { t } = useLang();

  return (
    <section className="contact" id="contato" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <Reveal as="h2">{t.contact.head}</Reveal>
        <Reveal as="p">{t.contact.sub}</Reveal>
        <Reveal className="contact-inline">
          <ContactList />
        </Reveal>
        <Reveal className="ctas">
          <button className="btn" onClick={onHire}>
            {t.nav.hire}
          </button>
          <a className="btn ghost" href={MTS_URL} target="_blank" rel="noopener noreferrer">
            MTS Studio
          </a>
        </Reveal>
      </div>
    </section>
  );
}
