import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import HighlightVisual from './HighlightVisuals.jsx';
import { useLang } from '../i18n/LangContext.jsx';

const INTERVAL = 5000;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ArrowIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

export default function Highlights() {
  const { t } = useLang();
  const HIGHLIGHTS = t.highlights.cards;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0);

  const goTo = useCallback(i => {
    const track = trackRef.current;
    const card = track.children[i];
    const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
    setActive(i);
    setCycle(c => c + 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;
    let settle = 0;

    const update = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      [...track.children].forEach((card, i) => {
        const cardDist = Math.abs(card.offsetLeft + card.clientWidth / 2 - mid);
        if (cardDist < dist) {
          dist = cardDist;
          best = i;
        }
      });
      setActive(prev => (prev === best ? prev : best));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      settle = setTimeout(() => {
        frame = requestAnimationFrame(update);
      }, 120);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const paused = hovered || !inView;

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => goTo((active + 1) % HIGHLIGHTS.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, cycle, paused, goTo]);

  const onCardMove = e => {
    const card = e.currentTarget;
    if (e.pointerType !== 'mouse' || reducedMotion() || !card.classList.contains('on')) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    card.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3));
    card.style.setProperty('--py', ((y - 0.5) * 2).toFixed(3));
    card.dataset.tilt = '';
  };

  const onCardLeave = e => {
    const card = e.currentTarget;
    delete card.dataset.tilt;
    card.style.removeProperty('--px');
    card.style.removeProperty('--py');
  };

  const goPrev = () => goTo((active - 1 + HIGHLIGHTS.length) % HIGHLIGHTS.length);
  const goNext = () => goTo((active + 1) % HIGHLIGHTS.length);

  return (
    <section className="highlights" id="destaques" ref={sectionRef}>
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          {t.highlights.head}
        </Reveal>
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
          <article
            key={h.big}
            className={`hl-card hl-${i + 1} ${i === active ? 'on' : ''}`}
            onPointerMove={onCardMove}
            onPointerLeave={onCardLeave}
          >
            <div className="art" />
            <HighlightVisual index={i} />
            <div className={`big ${h.grad ? 'grad' : ''}`}>{h.big}</div>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </article>
        ))}
      </div>

      <div className="hl-controls">
        <button className="hl-arrow" aria-label={t.highlights.prev} onClick={goPrev}>
          <ArrowIcon path="M15 5l-7 7 7 7" />
        </button>

        <div
          className={`hl-dots ${paused ? 'paused' : ''}`}
          style={{ '--hl-ms': `${INTERVAL}ms` }}
        >
          {HIGHLIGHTS.map((h, i) => (
            <button
              key={h.big}
              className={i === active ? 'on' : ''}
              aria-label={t.highlights.item(i + 1)}
              onClick={() => goTo(i)}
            >
              {i === active && !paused && <span className="fill" key={`${active}-${cycle}`} />}
            </button>
          ))}
        </div>

        <button className="hl-arrow" aria-label={t.highlights.next} onClick={goNext}>
          <ArrowIcon path="M9 5l7 7-7 7" />
        </button>
      </div>
    </section>
  );
}
