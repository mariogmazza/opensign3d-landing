// Builds or checks the "Open this sample in the editor" links in index.html.
// Each link carries the sample's .os3d project in the address after #project=,
// which the editor reads in the browser (nothing is sent to a server).
//   node scripts/sample-links.mjs          check every link matches its .os3d file
//   node scripts/sample-links.mjs --write  rewrite the links from the .os3d files
import { readFileSync, writeFileSync, statSync } from 'node:fs';
const EDITOR = 'https://mariogmazza.github.io/opensign3d/';
const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const link = name => EDITOR + '#project=' + Buffer.from(JSON.stringify(JSON.parse(readFileSync(new URL('samples/' + name + '.os3d', root), 'utf8'))), 'utf8').toString('base64url');
const size = name => '~' + (statSync(new URL('samples/' + name + '.os3d', root)).size / 1024).toFixed(1).replace(/\.0$/, '') + ' KB';
let bad = 0, count = 0;
const next = html.replace(/<a class="([^"]*\bopen-sample\b[^"]*)" data-sample="([a-z0-9-]+)" href="[^"]*"/g, (m, cls, name) => {
  count++; const want = `<a class="${cls}" data-sample="${name}" href="${link(name)}"`;
  if (m !== want) { bad++; console.log('Out of date:', name); }
  return want;
}).replace(/(<a class="download" data-size="([a-z0-9-]+)"[^>]*>[^<]*\(\.os3d, )[^)]*\)/g, (m, start, name) => {
  const want = start + size(name) + ')'; if (m !== want) { bad++; console.log('Size label out of date:', name); } return want;
});
if (process.argv.includes('--write')) { writeFileSync(new URL('index.html', root), next); console.log(`Wrote ${count} sample links.`); }
else if (bad || !count) { console.error(count ? `${bad} sample link(s) need updating: run with --write.` : 'No sample links found.'); process.exit(1); }
else console.log(`All ${count} sample links match their project files.`);
