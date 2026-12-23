// Every link inside the built site has to lead somewhere.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const pages = Object.fromEntries(readdirSync('dist').filter(f => f.endsWith('.html')).map(f => [f, readFileSync(`dist/${f}`, 'utf8')]));
let broken = 0;
for (const [name, html] of Object.entries(pages)) for (const [, to] of html.matchAll(/href="([^"]+)"/g)) {
  const [path, id] = to.split('#');
  const file = !path ? name : path === '/' ? 'index.html' : path.slice(1);
  if (!existsSync(`dist/${file}`) || (id && !pages[file]?.includes(`id="${id}"`))) { broken++; console.error(`${name}: ${to} leads nowhere`); }
}
if (!Object.keys(pages).length || broken) process.exit(1);
console.log('Every link works.');
