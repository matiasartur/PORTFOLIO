import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { useLang } from '../i18n/LangContext.jsx';

const INTERVAL = 3000; // 3 segundos em cada card

export default function Highlights() {
  const { t } = useLang();
  const HIGHLIGHTS = t.highlights.cards;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0); // reinicia a barrinha de progresso

  // Rola só o carrossel (sem mexer na rolagem da página)
  const goTo = useCallback(i => {
    const track = trackRef.current;
    const card = track.children[i];
    const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
    setActive(i);
    setCycle(c => c + 1);
  }, []);

  // Descobre qual card está no centro quando o usuário arrasta/rola
  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;
    let settle = 0;
    const update = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      [...track.children].forEach((c, i) => {
        const dd = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
        if (dd < dist) { dist = dd; best = i; }
      });
      setActive(prev => (prev === best ? prev : best));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      // só atualiza quando a rolagem para, para não "pular" cards durante a animação
      settle = setTimeout(() => { frame = requestAnimationFrame(update); }, 120);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); clearTimeout(settle); };
  }, []);

  // Só roda quando a seção está visível na tela
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Avança sozinho a cada 3 s (pausa com o mouse em cima)
  const paused = hovered || !inView;
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => goTo((active + 1) % HIGHLIGHTS.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, cycle, paused, goTo]);

  return (
    <section className="highlights" id="destaques" ref={sectionRef}>
      <div className="wrap">
        <Reveal as="h2" className="section-head">{t.highlights.head}</Reveal>
      </div>
      <div
        className="hl-track"
        ref={trackRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={() => setHovered(true)}
        onTouchEnd={() => setTimeout(() => setHovered(false), 1500)}
      >
        {HIGHLIGHTS.map((h, i) => (
          <article key={h.big} className={`hl-card hl-${i + 1} ${i === active ? 'on' : ''}`}>
            <div className="art" />
            <div className={`big ${h.grad ? 'grad' : ''}`}>{h.big}</div>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </article>
        ))}
      </div>
      {/* Setas + pontinhos. As setas dão a volta (do último vai para o primeiro e vice-versa) */}
      <div className="hl-controls">
        <button className="hl-arrow" aria-label={t.highlights.prev} onClick={() => goTo((active - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>

        <div className={`hl-dots ${paused ? 'paused' : ''}`} style={{ '--hl-ms': `${INTERVAL}ms` }}>
          {HIGHLIGHTS.map((h, i) => (
            <button
              key={h.big}
              className={i === active ? 'on' : ''}
              aria-label={t.highlights.item(i + 1)}
              onClick={() => goTo(i)}
            >
              {/* some durante a pausa e recomeça do zero quando volta a rodar */}
              {i === active && !paused && <span className="fill" key={`${active}-${cycle}`} />}
            </button>
          ))}
        </div>

        <button className="hl-arrow" aria-label={t.highlights.next} onClick={() => goTo((active + 1) % HIGHLIGHTS.length)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}
