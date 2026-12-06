import { useEffect, useRef } from 'react';

// Um site sendo "montado" bloco a bloco dentro de uma janela de navegador.
// Os blocos nascem em sequência, ficam um tempo e somem, em loop (só CSS).
// A janela inclina levemente seguindo o mouse.
const T = '7s';
const d = s => ({ '--d': `${s}s`, '--T': T });

const CHIPS = [
  ['f1', 'React', '#6FBF9A'],
  ['f2', 'Node.js', '#E3D3AC'],
  ['f3', 'Angular', '#C9726A'],
  ['f4', 'Java', '#A69E8C'],
];

export default function BuildAnimation() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const win = el.querySelector('.build-window');
    let frame = 0;
    const onMove = e => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;  // -0.5..0.5
        const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        win.style.setProperty('--ry', `${-8 + nx * 14}deg`);
        win.style.setProperty('--rx', `${10 - ny * 10}deg`);
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className="build" ref={ref} aria-hidden="true">
      <div className="build-window">
        <div className="build-bar">
          <i style={{ background: '#5A1C1C' }} />
          <i style={{ background: '#544A3F' }} />
          <i style={{ background: '#1F6F54' }} />
          <span className="build-url">mtsstudio.io</span>
        </div>

        <div className="build-page">
          <div className="b-nav">
            <span className="b b-logo" style={d(0)} />
            <span className="links">
              <span className="b b-link" style={d(0.15)} />
              <span className="b b-link" style={d(0.25)} />
              <span className="b b-link" style={d(0.35)} />
            </span>
          </div>

          <div className="b-hero">
            <span className="b b-title t1" style={d(0.6)} />
            <span className="b b-title t2" style={d(0.85)} />
            <span className="b b-text x1" style={d(1.1)} />
            <span className="b b-text x2" style={d(1.2)} />
            <div className="b-btns">
              <span className="b b-btn" style={d(1.45)} />
              <span className="b b-btn ghost" style={d(1.6)} />
            </div>
          </div>

          <div className="b-cards">
            <span className="b b-card c1" style={d(1.95)} />
            <span className="b b-card c2" style={d(2.15)} />
            <span className="b b-card c3" style={d(2.35)} />
          </div>
        </div>

        <svg className="b-cursor" style={{ '--T': T }} viewBox="0 0 24 24">
          <path d="M4 2l16 9.5-7 1.6-3.6 6.9z" fill="#F1E9D6" stroke="#06261D" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>

      {CHIPS.map(([cls, label, color]) => (
        <span key={label} className={`chip-float ${cls}`}>
          <i style={{ '--dot': color }} />{label}
        </span>
      ))}
    </div>
  );
}
