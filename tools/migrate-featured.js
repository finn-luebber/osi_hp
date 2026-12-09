/**
 * One-off: turns the old setting "featured: true" (featured on every page the news is shown on)
 * into the new "featured_on" list with exactly those pages, so nothing changes on the site.
 * "featured: false" lines are removed. All other lines of the files stay exactly as they are.
 *
 *   node tools/migrate-featured.js
 *
 * Running it again does no harm: files that already have "featured_on" are left alone.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';

const NEWS = path.join(process.cwd(), 'content', 'news');
const PLACES = ['home', 'open-science', 'citizen-science', 'metascience'];
const AREAS = PLACES.slice(1);

let changed = 0;
for (const name of fs.readdirSync(NEWS).filter((f) => f.endsWith('.md')).sort()) {
  const file = path.join(NEWS, name);
  const text = fs.readFileSync(file, 'utf8');
  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) continue;
  let meta;
  try { meta = yaml.load(m[1]) || {}; } catch (err) { console.warn(`  ! ${name}: cannot be read (${err.message}); left alone`); continue; }
  if (meta.featured === undefined) continue;
  if (meta.featured_on !== undefined && meta.featured_on !== null) {
    console.log(`  = ${name}: already has featured_on`);
    continue;
  }

  // the pages the news is shown on (same rule as the build)
  const chosen = (Array.isArray(meta.show_on) ? meta.show_on : meta.show_on ? [meta.show_on] : []).map(String).filter((p) => PLACES.includes(p));
  const areas = (Array.isArray(meta.areas) ? meta.areas : []).map(String).filter((a) => AREAS.includes(a));
  const places = chosen.length ? [...new Set(chosen)] : ['home', ...areas];

  const lines = text.split(nl);
  const end = lines.indexOf('---', 1);
  const at = lines.findIndex((l, i) => i > 0 && i < end && /^featured\s*:/.test(l));
  if (at < 0) continue;
  const replacement = meta.featured === true ? ['featured_on:', ...places.map((p) => `  - ${p}`)] : [];
  lines.splice(at, 1, ...replacement);
  fs.writeFileSync(file, lines.join(nl));
  changed += 1;
  console.log(`  + ${name}: ${meta.featured === true ? `featured on ${places.join(', ')}` : 'not featured (old line removed)'}`);
}
console.log(`Done: ${changed} news updated.`);
