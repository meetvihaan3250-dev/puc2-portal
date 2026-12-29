// Checks data/exams.json after every change (runs on GitHub automatically).
// If something is wrong, the check fails, GitHub emails you, and the website keeps using the last good data.
import { readFileSync } from 'node:fs';
const KINDS = ['exam','reg','admit','result','corr','couns','notice'], CONFS = ['official','tentative','awaiting'];
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const errs = [];
let o;
try { o = JSON.parse(readFileSync('data/exams.json', 'utf8')); }
catch (e) { console.error('data/exams.json is not valid JSON:\n  ' + e.message + '\nTip: look for a missing comma, a missing quote " or a missing bracket near that position.'); process.exit(1); }
const realDay = s => { if (!DAY.test(s)) return false; const d = new Date(s + 'T00:00:00Z'); return !isNaN(d) && d.toISOString().slice(0, 10) === s; };
if (!Array.isArray(o.E) || o.E.length < 10) errs.push('"E" (the list of exams) is missing or too short.');
if (!o.CATS || typeof o.CATS !== 'object') errs.push('"CATS" (the categories) is missing.');
if (typeof o.VERIFIED !== 'string' || !realDay(o.VERIFIED)) errs.push('"VERIFIED" at the top must be a date like "2027-01-15".');
const ids = new Set();
for (const [i, e] of (o.E || []).entries()) {
  const at = `exam #${i + 1} (${e && e.id || 'no id'})`;
  if (!e || typeof e.id !== 'string' || !e.id) { errs.push(`${at}: missing "id".`); continue; }
  if (ids.has(e.id)) errs.push(`${at}: the id "${e.id}" is used twice.`); ids.add(e.id);
  if (typeof e.name !== 'string' || !e.name) errs.push(`${at}: missing "name".`);
  if (o.CATS && !o.CATS[e.cat]) errs.push(`${at}: "cat" is "${e.cat}", which is not one of: ${Object.keys(o.CATS || {}).join(', ')}.`);
  if (e.verified != null && !realDay(e.verified)) errs.push(`${at}: "verified" must be a real date like "2027-01-15".`);
  if (!Array.isArray(e.dates)) { errs.push(`${at}: "dates" must be a list [ ... ].`); continue; }
  for (const [j, v] of e.dates.entries()) {
    const w = `${at}, date #${j + 1}`;
    if (!v || typeof v.ev !== 'string' || !v.ev) errs.push(`${w}: missing "ev" (what the date is).`);
    if (!KINDS.includes(v && v.kind)) errs.push(`${w}: "kind" must be one of ${KINDS.join(', ')}.`);
    if (!CONFS.includes(v && v.conf)) errs.push(`${w}: "conf" must be official, tentative or awaiting.`);
    if (v && v.d != null && !realDay(v.d)) errs.push(`${w}: "d" must be a real date like "2027-04-16".`);
    if (v && v.d2 != null && !realDay(v.d2)) errs.push(`${w}: "d2" must be a real date like "2027-04-17".`);
    if (v && v.d && v.d2 && v.d2 < v.d) errs.push(`${w}: "d2" (end) is before "d" (start).`);
    if (v && v.conf !== 'awaiting' && !v.d && v.kind !== 'notice' && !e.ondemand) errs.push(`${w}: has no "d" date, so "conf" should be "awaiting".`);
  }
}
if (errs.length) { console.error('Problems found in data/exams.json:\n- ' + errs.join('\n- ') + '\n\nThe website ignores a file with problems and keeps showing the last good data.'); process.exit(1); }
console.log(`data/exams.json looks good: ${o.E.length} exams, last checked ${o.VERIFIED}.`);
