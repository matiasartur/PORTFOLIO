import { useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';
import { GITHUB_URL, LANG_COLORS, REPO_EXTRA } from '../data/profile.js';

const prettyName = n => n.replace(/[-_]/g, ' ');
// No celular a barra de filtros rola para o lado: centraliza o botão tocado (sem mexer na página)
const centerInBar = btn => {
  const bar = btn.parentElement;
  bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
};
const fmtDate =d => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

function RepoCard({ repo, featured }) {
  const extra = REPO_EXTRA[repo.name] || {};
  const desc = extra.desc || repo.description || 'Personal project.';
  const demo = repo.homepage || extra.demo;
  const color = LANG_COLORS[repo.language] || '#6FBF9A';

  return (
    <Reveal as="article" className={`repo ${featured ? 'featured' : ''}`} style={{ '--c': color, '--glow': `${color}40` }}>
      <span className="lang">{repo.language || 'Project'}</span>
      <h3>{prettyName(repo.name)}</h3>
      <p>{desc}</p>
      <div className="meta">
        <span>★ {repo.stargazers_count}</span>
        <span>Updated {fmtDate(repo.pushed_at)}</span>
      </div>
      <div className="links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">Code ›</a>
        {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Live demo ›</a>}
      </div>
    </Reveal>
  );
}

export default function Repos({ repos }) {
  const [filter, setFilter] = useState('All');

  const langs = useMemo(() => ['All', ...new Set(repos.map(r => r.language).filter(Boolean))], [repos]);
  const list = filter === 'All' ? repos : repos.filter(r => r.language === filter);

  return (
    <section id="repos">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          Repositories. <span>Straight from my GitHub.</span>
        </Reveal>

        <Reveal className="repos-bar">
          <div className="filters">
            {langs.map(l => (
              <button key={l} className={l === filter ? 'on' : ''} onClick={e => { setFilter(l); centerInBar(e.currentTarget); }}>{l}</button>
            ))}
          </div>
          <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">github.com/matiasartur ↗</a>
        </Reveal>

        <div className="repo-grid">
          {list.map(r => (
            <RepoCard key={r.name} repo={r} featured={filter === 'All' && REPO_EXTRA[r.name]?.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
