import { writeFile, rename } from 'node:fs/promises';

const snapshot = new URL('../app/github-projects.json', import.meta.url);
const projects = [];
try {
  for (let page = 1; ; page++) {
    const url = new URL('https://api.github.com/users/dan-delion-source/repos');
    url.search = new URLSearchParams({ per_page: '100', page: String(page), sort: 'full_name' }).toString();
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error('GitHub returned ' + response.status);
    const batch = await response.json();
    for (const repo of batch) {
      projects.push({ name: repo.name, repo: repo.name, category: repo.language || 'Repository', description: repo.description || '' });
    }
    if (batch.length < 100) break;
  }
  const temporary = new URL(snapshot.href + '.tmp-' + process.pid);
  await writeFile(temporary, JSON.stringify(projects, null, 2) + '\n');
  await rename(temporary, snapshot);
  console.log('Synced ' + projects.length + ' public repositories.');
} catch (error) {
  console.warn('Repository list unavailable. Using saved project catalog.', error.message);
}
