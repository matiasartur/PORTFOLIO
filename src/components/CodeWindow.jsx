import { useEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '../i18n/LangContext.jsx';

// Linhas do "código" no idioma escolhido — cada trecho tem um tipo para a cor (syntax highlight)
const buildCode = ({ role, passion, keys: k }) => [
  [['k', 'const '], ['v', 'artur'], ['p', ' = {']],
  [['p', '  '], ['a', k.name], ['p', ': '], ['s', "'Artur Matias'"], ['p', ',']],
  [['p', '  '], ['a', k.role], ['p', ': '], ['s', role], ['p', ',']],
  [['p', '  '], ['a', k.company], ['p', ': '], ['s', "'MTS Studio'"], ['p', ',']],
  [['p', '  '], ['a', 'stack'], ['p', ': ['], ['s', "'React'"], ['p', ', '], ['s', "'Angular'"], ['p', ', '], ['s', "'Node'"], ['p', ', '], ['s', "'Java'"], ['p', '],']],
  [['p', '  '], ['a', k.passion], ['p', ': '], ['s', passion], ['p', ',']],
  [['p', '  '], ['f', k.build], ['p', `(${k.idea}) {`]],
  [['p', '    '], ['k', 'return '], ['v', k.idea], ['p', '.'], ['f', k.toWebsite], ['p', '({ '], ['a', k.fast], ['p', ': '], ['n', 'true'], ['p', ', '], ['a', k.beautiful], ['p', ': '], ['n', 'true'], ['p', ' });']],
  [['p', '  }']],
  [['p', '};']],
];

const countChars = code => code.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0) + 1, 0);

// Mostra só os primeiros `chars` caracteres do código, mantendo as cores
// O cursor (caret) fica no fim da linha que está sendo digitada
function renderUpTo(code, chars, caret) {
  let left = chars;
  const lines = [];
  for (let i = 0; i < code.length && (i === 0 || left >= 0); i++) {
    const parts = [];
    for (const [type, text] of code[i]) {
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
  const { t } = useLang();
  const code = useMemo(() => buildCode(t.code), [t]);
  const total = countChars(code);

  const ref = useRef(null);
  const [chars, setChars] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  // Começa a digitar quando a janela aparece na tela
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setFinished(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setStarted(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    if (chars >= total) { setFinished(true); return; }
    const id = setTimeout(() => setChars(c => c + 1), 22 + Math.random() * 40);
    return () => clearTimeout(id);
  }, [started, finished, chars, total]);

  // Se trocar o idioma depois de terminar, mostra o código novo inteiro
  const shown = finished ? total : Math.min(chars, total);

  return (
    <div className="code-window" ref={ref}>
      <div className="code-bar">
        <i style={{ background: '#5A1C1C' }} />
        <i style={{ background: '#544A3F' }} />
        <i style={{ background: '#1F6F54' }} />
        <span>artur.js</span>
      </div>
      <pre className="code-body">
        {renderUpTo(code, shown, <span className="caret" />)}
      </pre>
    </div>
  );
}
