import { useEffect, useRef, useState } from 'react';

// Linhas do "código" — cada trecho tem um tipo para a cor (syntax highlight)
const CODE = [
  [['k', 'const '], ['v', 'artur'], ['p', ' = {']],
  [['p', '  '], ['a', 'name'], ['p', ': '], ['s', "'Artur Matias'"], ['p', ',']],
  [['p', '  '], ['a', 'role'], ['p', ': '], ['s', "'Fullstack Developer'"], ['p', ',']],
  [['p', '  '], ['a', 'company'], ['p', ': '], ['s', "'MTS Studio'"], ['p', ',']],
  [['p', '  '], ['a', 'stack'], ['p', ': ['], ['s', "'React'"], ['p', ', '], ['s', "'Angular'"], ['p', ', '], ['s', "'Node'"], ['p', ', '], ['s', "'Java'"], ['p', '],']],
  [['p', '  '], ['a', 'passion'], ['p', ': '], ['s', "'code, technology & challenges'"], ['p', ',']],
  [['p', '  '], ['f', 'build'], ['p', '(idea) {']],
  [['p', '    '], ['k', 'return '], ['v', 'idea'], ['p', '.'], ['f', 'toWebsite'], ['p', '({ '], ['a', 'fast'], ['p', ': '], ['n', 'true'], ['p', ', '], ['a', 'beautiful'], ['p', ': '], ['n', 'true'], ['p', ' });']],
  [['p', '  }']],
  [['p', '};']],
];

const TOTAL = CODE.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0) + 1, 0);

// Mostra só os primeiros `chars` caracteres do código, mantendo as cores
// O cursor (caret) fica no fim da linha que está sendo digitada
function renderUpTo(chars, caret) {
  let left = chars;
  const lines = [];
  for (let i = 0; i < CODE.length && (i === 0 || left >= 0); i++) {
    const parts = [];
    for (const [type, text] of CODE[i]) {
      if (left <= 0) break;
      const slice = text.slice(0, left);
      left -= slice.length;
      parts.push(<span key={parts.length} className={`tk-${type}`}>{slice}</span>);
    }
    lines.push(parts);
    left -= 1; // quebra de linha
  }
  return lines.map((parts, i) => (
    <div className="code-line" key={i}>
      <span className="ln">{i + 1}</span>
      <span>{parts}{i === lines.length - 1 && caret}</span>
    </div>
  ));
}

export default function CodeWindow() {
  const ref = useRef(null);
  const [chars, setChars] = useState(0);
  const [started, setStarted] = useState(false);

  // Começa a digitar quando a janela aparece na tela
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setChars(TOTAL); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || chars >= TOTAL) return;
    const id = setTimeout(() => setChars(c => c + 1), 22 + Math.random() * 40);
    return () => clearTimeout(id);
  }, [started, chars]);

  return (
    <div className="code-window" ref={ref}>
      <div className="code-bar">
        <i style={{ background: '#5A1C1C' }} />
        <i style={{ background: '#544A3F' }} />
        <i style={{ background: '#1F6F54' }} />
        <span>artur.js</span>
      </div>
      <pre className="code-body">
        {renderUpTo(chars, <span className="caret" />)}
      </pre>
    </div>
  );
}
