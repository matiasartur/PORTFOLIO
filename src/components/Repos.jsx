import { useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';
import { GITHUB_URL, LANG_COLORS, REPO_EXTRA } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

const ALL = '__all__'; // filtro "todos" (o rótulo muda com o idioma)

const prettyName = n => n.replace(/[-_]/g, ' ');
const fmtDate = (d, locale) => new Date(d).toLocaleDateString(locale, { month: 'short', year: 'numeric' });

// No celular a barra de filtros rola para o lado: centraliza o botão tocado (sem mexer na página)
const centerInBar = btn => {
  const bar = btn.parentElement;
  bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
};

function RepoCard({ repo, featured }) {
  const { t } = useLang();
  const r = t.repos;
  const extra = REPO_EXTRA[repo.name] || {};
  // descrição no idioma escolhido; se não houver, usa a do GitHub
  const desc = r.desc[repo.name] || repo.description || r.personal;
  const demo = repo.homepage || extra.demo;
  const color = LANG_COLORS[repo.language] || '#6FBF9A';

  return (
    <Reveal as="article" className={`repo ${featured ? 'featured' : ''}`} style={{ '--c': color, '--glow': `${color}40` }}>
      <span className="lang">{repo.language || r.project}</span>
      <h3>{prettyName(repo.name)}</h3>
      <p>{desc}</p>
      <div className="meta">
        <span>★ {repo.stargazers_count}</span>
        <span>{r.updated} {fmtDate(repo.pushed_at, r.dateLocale)}</span>
      </div>
      <div className="links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">{r.code}</a>
        {demo && <a href={demo} target="_blank" rel="noopener noreferrer">{r.live}</a>}
      </div>
    </Reveal>
  );
}

export default function Repos({ repos }) {
  const { t } = useLang();
  const [filter, setFilter] = useState(ALL);

  const langs = useMemo(() => [ALL, ...new Set(repos.map(r => r.language).filter(Boolean))], [repos]);
  const list = filter === ALL ? repos : repos.filter(r => r.language === filter);

  return (
    <section id="repos">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          {t.repos.head} <span>{t.repos.headSub}</span>
        </Reveal>

        <Reveal className="repos-bar">
          <div className="filters">
            {langs.map(l => (
              <button key={l} className={l === filter ? 'on' : ''} onClick={e => { setFilter(l); centerInBar(e.currentTarget); }}>
                {l === ALL ? t.repos.all : l}
              </button>
            ))}
          </div>
          <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">github.com/matiasartur ↗</a>
        </Reveal>

        <div className="repo-grid">
          {list.map(r => (
            <RepoCard key={r.name} repo={r} featured={filter === ALL && REPO_EXTRA[r.name]?.featured} />
          ))}
        </div>
      </div>
    </section>
  );
}
