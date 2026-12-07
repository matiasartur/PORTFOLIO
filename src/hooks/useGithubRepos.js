import { useEffect, useState } from 'react';
import { FALLBACK_REPOS, GITHUB_USER, HIDDEN_REPOS, REPO_EXTRA } from '../data/profile.js';

const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;

const isFeatured = repo => (REPO_EXTRA[repo.name]?.featured ? 1 : 0);

const applyLanguageOverride = repo => {
  const language = REPO_EXTRA[repo.name]?.language;
  return language ? { ...repo, language } : repo;
};

const prepare = data =>
  data
    .filter(r => !r.fork && !r.private && !HIDDEN_REPOS.has(r.name))
    .map(applyLanguageOverride)
    .sort((a, b) => isFeatured(b) - isFeatured(a) || new Date(b.pushed_at) - new Date(a.pushed_at));

export function useGithubRepos() {
  const [repos, setRepos] = useState(() => prepare(FALLBACK_REPOS));

  useEffect(() => {
    const ctrl = new AbortController();

    fetch(REPOS_URL, { signal: ctrl.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(data => Array.isArray(data) && data.length && setRepos(prepare(data)))
      .catch(() => {});

    return () => ctrl.abort();
  }, []);

  return repos;
}
