import { useEffect, useState } from 'react';
import { FALLBACK_REPOS, GITHUB_USER, HIDDEN_REPOS, REPO_EXTRA } from '../data/profile.js';

const prepare = data =>
  data
    .filter(r => !r.fork && !r.private && !HIDDEN_REPOS.has(r.name))
    .sort(
      (a, b) =>
        (REPO_EXTRA[b.name]?.featured ? 1 : 0) - (REPO_EXTRA[a.name]?.featured ? 1 : 0) ||
        new Date(b.pushed_at) - new Date(a.pushed_at)
    );

// Mostra a lista salva na hora e depois atualiza com os dados ao vivo do GitHub
export function useGithubRepos() {
  const [repos, setRepos] = useState(() => prepare(FALLBACK_REPOS));

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, { signal: ctrl.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(data => Array.isArray(data) && data.length && setRepos(prepare(data)))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  return repos;
}
