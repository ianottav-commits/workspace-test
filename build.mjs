import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const part = name => readFileSync('src/' + name, 'utf8');
mkdirSync('dist');
writeFileSync('dist/index.html', part('page.html').replace('<!-- parts -->', () => part('hero.html') + part('archive.html') + part('contact.html')));
writeFileSync('dist/about.html', part('about.html').replace('<!-- work -->', () => part('work.html')));
cpSync('src/site.css', 'dist/site.css');
