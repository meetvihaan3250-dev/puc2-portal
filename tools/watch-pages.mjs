// Daily check of the official exam websites (runs on GitHub automatically).
// It does NOT change any dates. When the text of an official page changes, it opens (or adds to) a GitHub Issue,
// so you get an email and can check the page yourself before editing data/exams.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const LIST = JSON.parse(readFileSync('data/watch-list.json', 'utf8'));
const DIR = '.watch-state', FILE = DIR + '/state.json';
const state = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const first = !Object.keys(state).length;
// keep only lines that look like exam news, so menus, counters and adverts do not trigger alerts
const KEEP = /(20(2[6-9]|3\d))|notif|admit|hall ticket|result|registr|schedule|counsel|apply|application|last date|deadline|allot|answer key|exam date|brochure/i;
// lines that change every day without news: "Last updated", visitor counters, bare dates and clocks
const NOISE = /last updated|visitor (no|count)|^\W*\d{1,2}[.\/-]\d{1,2}[.\/-]\d{2,4}\W*$|\d{1,2}:\d{2}:\d{2}|as on \d/i;
const text = html => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<(br|p|div|li|tr|h\d|a)\b[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#\d+;|&\w+;/g, ' ')
  .split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(l => l.length > 3 && l.length < 400 && KEEP.test(l) && !NOISE.test(l))
  .filter((l, i, a) => a.indexOf(l) === i).sort().join('\n');
const changed = [], failed = [];
for (const w of LIST) {
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 25000);
    const r = await fetch(w.url, { signal: ctl.signal, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (PUC 2 Portal page-change check; once a day)' } });
    clearTimeout(t);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const body = text(await r.text());
    const h = createHash('sha256').update(body).digest('hex');
    const old = state[w.url];
    if (old && old.h !== h) {
      const before = new Set((old.lines || []).slice(0, 400)), now = body.split('\n');
      changed.push({ ...w, added: now.filter(l => !before.has(l)).slice(0, 6) });
    }
    state[w.url] = { h, lines: body.split('\n').slice(0, 400), ok: new Date().toISOString() };
  } catch (e) { failed.push({ ...w, why: e.name === 'AbortError' ? 'timed out' : e.message }); }
}
mkdirSync(DIR, { recursive: true }); writeFileSync(FILE, JSON.stringify(state));
console.log(`Checked ${LIST.length} pages: ${changed.length} changed, ${failed.length} could not be opened.`);
failed.forEach(f => console.log(`  could not open ${f.name}: ${f.url} (${f.why})`));
if (first) { console.log('First run: saved how each page looks today. Changes will be reported from the next run.'); process.exit(0); }
if (!changed.length) process.exit(0);
// open or update the issue
const repo = process.env.GITHUB_REPOSITORY, token = process.env.GITHUB_TOKEN, owner = process.env.GITHUB_REPOSITORY_OWNER;
if (!repo || !token) { console.log(changed.map(c => c.name + ' ' + c.url).join('\n')); process.exit(0); }
const api = (p, opt = {}) => fetch('https://api.github.com/repos/' + repo + p, { ...opt, headers: { authorization: 'Bearer ' + token, accept: 'application/vnd.github+json', 'content-type': 'application/json' } });
const LABEL = 'official-page-changed';
await api('/labels', { method: 'POST', body: JSON.stringify({ name: LABEL, color: 'fbca04', description: 'An official exam page changed — check it' }) }).catch(() => {});
const day = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });
const list = changed.map(c => `- **${c.name}** — ${c.url}` + (c.added.length ? '\n' + c.added.map(l => '  - new text: ' + l.slice(0, 160).replace(/[<>]/g, '')).join('\n') : '')).join('\n');
const body = `${owner ? '@' + owner + ' ' : ''}these official pages changed on ${day}:\n\n${list}\n\n**What to do:** open each link and look for new dates. If a date really changed, edit \`data/exams.json\` (see HOW-TO-EDIT-EXAM-DATES.md). Many changes are only news items or menus — then you can ignore them.\n\nClose this issue when you have checked everything.`;
const open = await (await api(`/issues?state=open&labels=${LABEL}&per_page=1`)).json();
if (Array.isArray(open) && open.length) await api(`/issues/${open[0].number}/comments`, { method: 'POST', body: JSON.stringify({ body }) });
else await api('/issues', { method: 'POST', body: JSON.stringify({ title: `Official exam pages changed (${day})`, body, labels: [LABEL] }) });
