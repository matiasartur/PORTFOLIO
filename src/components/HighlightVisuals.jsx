const d = s => ({ '--d': `${s}s` });

function Browser() {
  return (
    <div className="v-browser">
      <div className="v-bar">
        <i />
        <i />
        <i />
        <span className="v-url" />
      </div>
      <div className="v-page">
        <div className="v-block v-block-nav" style={d(0.15)} />
        <div className="v-block v-block-hero" style={d(0.35)} />
        <div className="v-block-row">
          <div className="v-block v-block-col" style={d(0.6)} />
          <div className="v-block v-block-col" style={d(0.72)} />
          <div className="v-block v-block-col" style={d(0.84)} />
        </div>
        <div className="v-block v-block-btn" style={d(1.1)} />
      </div>
      <span className="v-spark" style={d(1.35)} />
    </div>
  );
}

const TERM = [
  { n: 13, d: 0.2, html: <><span className="t-p">$</span> npm run dev</> },
  { n: 24, d: 0.9, html: <><span className="t-ok">✓</span> client  React · Angular</> },
  { n: 17, d: 1.35, html: <><span className="t-ok">✓</span> server  Node.js</> },
  { n: 24, d: 1.8, html: <><span className="t-go">➜</span> ready   localhost:5173</> },
];

function Terminal() {
  return (
    <div className="v-term">
      <div className="v-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="v-lines">
        {TERM.map(l => (
          <div key={l.n + '-' + l.d} className="ln" style={{ '--n': l.n, '--d': `${l.d}s` }}>
            {l.html}
          </div>
        ))}
        <span className="v-caret" />
      </div>
    </div>
  );
}

function Cube() {
  return (
    <div className="v-cube-scene">
      <div className="v-cube">
        {['front', 'back', 'right', 'left', 'top', 'bottom'].map(f => (
          <span key={f} className={`face ${f}`} />
        ))}
      </div>
      <span className="v-cube-shadow" />
    </div>
  );
}

const CLASSES = [
  { x: 0, y: 0, name: 'User', fields: ['- id: Long', '- name: String', '+ login()'], d: 0.15 },
  { x: 156, y: 72, name: 'Order', fields: ['- items: List', '- total: double', '+ checkout()'], d: 0.4 },
  { x: 0, y: 144, name: 'Product', fields: ['- sku: String', '- price: double', '+ stock()'], d: 0.65 },
];

function Diagram() {
  return (
    <svg className="v-uml" viewBox="0 0 282 224">
      <path className="link" pathLength="1" d="M124 39 H218 V72" style={d(1)} />
      <path className="link" pathLength="1" d="M124 183 H218 V152" style={d(1.25)} />
      <text className="mult" x="222" y="64" style={d(1.5)}>1..*</text>
      <text className="mult" x="222" y="168" style={d(1.6)}>1..*</text>
      {CLASSES.map(c => (
        <g key={c.name} className="cls" transform={`translate(${c.x + 1} ${c.y + 1})`}>
          <g className="cls-in" style={d(c.d)}>
            <rect width="124" height="78" rx="7" />
            <text className="cls-name" x="62" y="18">{c.name}</text>
            <line x1="0" x2="124" y1="26" y2="26" />
            {c.fields.map((f, i) => (
              <text key={f} x="10" y={42 + i * 14}>{f}</text>
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}

const VISUALS = [Browser, Terminal, Cube, Diagram];

export default function HighlightVisual({ index }) {
  const V = VISUALS[index];
  if (!V) return null;
  return (
    <div className="hl-visual" aria-hidden="true">
      <V />
    </div>
  );
}
