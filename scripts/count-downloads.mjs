// Reads from GitHub how often the installers of TexFarm were downloaded, and keeps it in src/data/downloads.json.
// GitHub counts a file from zero again when it is replaced, so the last count of each file stays here.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/data/downloads.json', import.meta.url);
const repo = process.env.GITHUB_REPOSITORY ?? 'SciFarmers/SciFarmers.github.io';
const token = process.env.GITHUB_TOKEN;
const system = (name) => (/_aarch64\.(dmg|app\.tar\.gz)$/.test(name) ? 'Mac' : /_x64-setup\.exe$/.test(name) ? 'Windows' : null);

const data = JSON.parse(readFileSync(FILE, 'utf8'));
for (let page = 1; ; page++) {
  const r = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, {
    headers: { accept: 'application/vnd.github+json', ...(token && { authorization: `Bearer ${token}` }) },
  });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  const releases = await r.json();
  for (const { id, name, download_count } of releases.flatMap((x) => x.assets)) {
    const on = name.startsWith('TexFarm_') && system(name);
    if (on) data.files[id] = { system: on, name, count: Math.max(download_count, data.files[id]?.count ?? 0) };
  }
  if (releases.length < 100) break;
}
writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
for (const on of ['Mac', 'Windows']) console.log(on, Object.values(data.files).filter((f) => f.system === on).reduce((n, f) => n + f.count, 0));
