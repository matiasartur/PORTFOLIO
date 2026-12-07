import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

const EXTERNAL_LINK = { target: '_blank', rel: 'noopener noreferrer' };

export function ContactList() {
  const { t } = useLang();
  const whatsappLink = `${CONTACT.whatsapp}?text=${encodeURIComponent(t.contact.whatsappText)}`;

  const items = [
    {
      icon: <PhoneIcon />,
      label: 'WhatsApp',
      value: t.contact.whatsapp,
      href: whatsappLink,
      external: true,
    },
    {
      icon: <MailIcon />,
      label: 'Email',
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: <LinkedInIcon />,
      label: 'LinkedIn',
      value: 'Artur Matias',
      href: CONTACT.linkedin,
      external: true,
    },
  ];

  return (
    <ul className="contact-list">
      {items.map(item => (
        <li key={item.label}>
          <a href={item.href} {...(item.external ? EXTERNAL_LINK : {})}>
            <span className="ci-icon">{item.icon}</span>
            <span className="ci-text">
              <span className="ci-label">{item.label}</span>
              <span className="ci-value">{item.value}</span>
            </span>
            <span className="ci-arrow">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ContactModal({ open, onClose }) {
  const { t } = useLang();
  const dialogRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const closeOnBackdropClick = e => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="contact-modal"
      aria-labelledby="contact-title"
      onClose={onClose}
      onClick={closeOnBackdropClick}
    >
      <div className="cm-box">
        <button className="cm-close" onClick={onClose} aria-label={t.contact.close}>
          ×
        </button>
        <span className="cm-chip">{t.contact.chip}</span>
        <h3 id="contact-title">{t.contact.modalTitle}</h3>
        <p>{t.contact.modalSub}</p>
        <ContactList />
        <div className="cm-copy">
          <button className="btn ghost sm" onClick={copyEmail}>
            {copied ? t.contact.copied : t.contact.copy}
          </button>
        </div>
      </div>
    </dialog>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z" />
    </svg>
  );
}
