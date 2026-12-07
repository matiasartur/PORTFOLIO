import { useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';
import { GITHUB_URL, LANG_COLORS, REPO_EXTRA } from '../data/profile.js';
import { useLang } from '../i18n/LangContext.jsx';

const ALL = '__all__';

const prettyName = name =>
  REPO_EXTRA[name]?.title ||
  name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const fmtDate = (date, locale) =>
  new Date(date).toLocaleDateString(locale, { month: 'short', year: 'numeric' });

const centerInBar = button => {
  const bar = button.parentElement;
  const left = button.offsetLeft - (bar.clientWidth - button.offsetWidth) / 2;
  bar.scrollTo({ left, behavior: 'smooth' });
};

function RepoCard({ repo, featured }) {
  const { t } = useLang();
  const r = t.repos;
  const extra = REPO_EXTRA[repo.name] || {};
  const desc = r.desc[repo.name] || repo.description || r.personal;
  const demo = extra.demo || repo.homepage;
  const color = LANG_COLORS[repo.language] || '#6FBF9A';

  return (
    <Reveal
      as="article"
      className={`repo ${featured ? 'featured' : ''}`}
      style={{ '--c': color, '--glow': `${color}40` }}
    >
      <span className="lang">{repo.language || r.project}</span>
      <h3>{prettyName(repo.name)}</h3>
      <p>{desc}</p>

      <div className="meta">
        <span>★ {repo.stargazers_count}</span>
        <span>
          {r.updated} {fmtDate(repo.pushed_at, r.dateLocale)}
        </span>
      </div>

      <div className="links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          {r.code}
        </a>
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer">
            {r.live}
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function Repos({ repos }) {
  const { t } = useLang();
  const [filter, setFilter] = useState(ALL);

  const langs = useMemo(
    () => [ALL, ...new Set(repos.map(r => r.language).filter(Boolean))],
    [repos]
  );
  const list = filter === ALL ? repos : repos.filter(r => r.language === filter);

  const selectFilter = (lang, button) => {
    setFilter(lang);
    centerInBar(button);
  };

  return (
    <section id="repos">
      <div className="wrap">
        <Reveal as="h2" className="section-head">
          {t.repos.head} <span>{t.repos.headSub}</span>
        </Reveal>

        <Reveal className="repos-bar">
          <div className="filters">
            {langs.map(lang => (
              <button
                key={lang}
                className={lang === filter ? 'on' : ''}
                onClick={e => selectFilter(lang, e.currentTarget)}
              >
                {lang === ALL ? t.repos.all : lang}
              </button>
            ))}
          </div>
          <a className="btn ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            github.com/matiasartur ↗
          </a>
        </Reveal>

        <div className="repo-grid">
          {list.map(r => (
            <RepoCard
              key={r.name}
              repo={r}
              featured={filter === ALL && REPO_EXTRA[r.name]?.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
