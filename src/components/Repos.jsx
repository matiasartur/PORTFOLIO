import { useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';
import { GITHUB_URL, LANG_COLORS, REPO_EXTRA } from '../data/profile.js';

const prettyName = n => n.replace(/[-_]/g, ' ');
const fmtDate = d => new Date(d).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });

function RepoCard({ repo, featured }) {
  const extra = REPO_EXTRA[repo.name] || {};
  const desc = repo.description || extra.desc || 'Projeto pessoal.';
  const demo = repo.homepage || extra.demo;
  const color = LANG_COLORS[repo.language] || '#6FBF9A';

  return (
    <Reveal as="article" className={`repo ${featured ? 'featured' : ''}`} style={{ '--c': color, '--glow': `${color}40` }}>
      <span className="lang">{repo.language || 'Projeto'}</span>
      <h3>{prettyName(repo.name)}</h3>
      <p>{desc}</p>
      <div className="meta">
        <span>★ {repo.stargazers_count}</span>
        <span>Atualizado em {fmtDate(repo.pushed_at)}</span>
      </div>
      <div className="links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">Código ›</a>
        {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Ver ao vivo ›</a>}
      </div>
    </Reveal>
  );
}

export default function Repos({ repos }) {
  const [filter, setFilter] = useState('Todos');

  const langs = useMemo(() => ['Todos', ...new Set(repos.map(r => r.language).filter(Boolean))], [repos]);
  const list = filter === 'Todos' ? repos : repos.filter(r => r.language === filter);

  return (
    <section id="repos">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          Repositórios. <span>Direto do meu GitHub.</span>
        </Reveal>

        <Reveal className="repos-bar">
          <div className="filters">
            {langs.map(l => (
              <button key={l} className={l === filter ? 'on' : ''} onClick={() => setFilter(l)}>{l}</button>
            ))}
          </div>
          <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">github.com/matiasartur ↗</a>
        </Reveal>

        <div className="repo-grid">
          {list.map(r => (
            <RepoCard key={r.name} repo={r} featured={filter === 'Todos' && REPO_EXTRA[r.name]?.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
