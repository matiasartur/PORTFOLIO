import Reveal from './Reveal.jsx';
import { ContactList } from './ContactModal.jsx';
import { MTS_URL } from '../data/profile.js';

export default function Contact({ onHire }) {
  return (
    <section className="contact" id="contato" style={{ background: 'var(--bg-2)' }}>
      <div className="wrap">
        <Reveal as="h2">Let's build something <span className="grad">amazing</span>.</Reveal>
        <Reveal as="p">Have a project in mind? Talk to me or to MTS Studio.</Reveal>
        <Reveal className="contact-inline">
          <ContactList />
        </Reveal>
        <Reveal className="ctas">
          <button className="btn" onClick={onHire}>Hire me</button>
          <a className="btn ghost" href={MTS_URL} target="_blank" rel="noopener noreferrer">MTS Studio</a>
        </Reveal>
      </div>
    </section>
  );
}
