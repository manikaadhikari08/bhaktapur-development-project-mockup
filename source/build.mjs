// Writes every HTML page from source/templates.js and js/data.js. No packages needed: node source/build.mjs
// Run it after changing the content or a template, or after adding pictures to img/.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const save = (file, text) => { mkdirSync(dirname(join(root, file)), { recursive: true }); writeFileSync(join(root, file), text); };

// 1. Which pictures named in the content are not in img/ yet
const names = read('js/data.js').match(/['"](cmp:)?book\/[\w-]+(:\d+\/\d+)?['"]/g).flatMap((q) => { const n = q.slice(1, -1), m = /^cmp:(.+):/.exec(n); return m ? [`${m[1]}-now`, `${m[1]}-then`] : [n]; });
const missing = [...new Set(names)].filter((n) => !existsSync(join(root, `img/${n}.jpg`))).sort();
save('js/missing.js', `// Written by source/build.mjs: pictures that are not in img/ yet. Their views are left out until they are.\nconst MISSING = ${JSON.stringify(missing, null, 1)};\n`);

// 2. The templates, run with the same content as the site
const site = vm.createContext({ encodeURIComponent });
vm.runInContext('var window = globalThis;', site);
const shared = `const icon = n => \`<span data-icon="\${n}" aria-hidden="true">\${ICONS[n] || ''}</span>\`;
const img = (n, alt = '', extra = '') => \`<img src="img/\${n.endsWith('.svg') ? n : n + '.jpg'}" alt="\${alt}" \${extra}>\`;
${read('js/site.js').match(/^const CREDIT(_ALL)? = .*$/gm).join('\n')}`;
const { HTML, imageHTML, lists, STORY_MAP } = vm.runInContext([read('js/icons.js'), read('js/tour-map.js'), read('js/missing.js'), read('js/data.js'), shared, read('source/templates.js'), '({ HTML, imageHTML, STORY_MAP, lists: { PHOTOS, ART, GALLERY } })'].join('\n'), site);
const icons = vm.runInContext('ICONS', site);

// 3. The frame around every page
const menu = [['index.html', 'Project'], ['exhibition.html', 'Exhibition'], ['resources.html', 'Resources'], ['gallery.html', 'Gallery'], ['visit.html', 'Plan Your Visit']];
const plain = (text) => text.replace(/<[^>]+>/g, '').replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
const ic = (n) => `<span data-icon="${n}" aria-hidden="true">${icons[n]}</span>`;
const imageFile = (id) => (id.startsWith('painting-') ? `paintings/${id.slice(9)}.html` : id.startsWith('archive-') ? `gallery/${id.slice(8)}.html` : `photographs/${id}.html`);
// In the templates a link is "#project", "#photo-taja" and so on, as in the prototype. Here it becomes a file
const links = { project: 'index.html', visit: 'visit.html', explore: 'visit.html' };
const toFiles = (html) => html.replace(/href="#([\w-]+)"/g, (m, id) => (id === 'main-content' ? m : `href="${id.startsWith('photo-') ? imageFile(id.slice(6)) : links[id] ?? `${id}.html`}"`));

function frame({ file, page, id = '', title, description, section = file, body, scripts = [] }) {
  const up = '../'.repeat(file.split('/').length - 1);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${plain(title)} | Bhaktapur Development Project</title>
<meta name="description" content="${plain(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,700&amp;family=Inter:ital,wght@0,400;0,500;1,400&amp;family=Playfair+Display:wght@700&amp;display=swap">
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="${page}" data-root="${up}"${id ? ` data-id="${id}"` : ''}>
<a class="skip" href="#main-content" id="skip">Skip to content</a>
<header class="top">
  <a class="brand" href="index.html" aria-label="Bhaktapur Development Project, start page">
    <!-- The Peacock Window of the Pujahari Math -->
    <svg class="mark" viewBox="0 0 48 44" aria-hidden="true"><path fill-rule="evenodd" d="M0 0H48V4H45.5Q43.5 8 43.5 12V32Q43.5 36.5 46.5 40H48V44H0V40H1.5Q4.5 36.5 4.5 32V12Q4.5 8 2.5 4H0zM7 22a17 17 0 1 0 34 0a17 17 0 1 0 -34 0zM16.01 27.08L11.59 29A2.15 2.15 0 0 1 11.82 24.71zM17.22 23.26L9.94 21.25A2.15 2.15 0 0 1 12.22 17.61zM18.76 18.05L13.57 13.13A2.15 2.15 0 0 1 17.34 11.04zM24 16.7L21.85 8.95A2.15 2.15 0 0 1 26.15 8.95zM29.24 18.05L30.66 11.04A2.15 2.15 0 0 1 34.43 13.13zM30.78 23.26L35.78 17.61A2.15 2.15 0 0 1 38.06 21.25zM31.99 27.08L36.18 24.71A2.15 2.15 0 0 1 36.41 29zM24.5 17.5a2.3 2.3 0 0 1 2.3 2.3c0 2.7.1 4.7 1.5 6.7a6 6 0 0 1 1.2 3.5c0 3.1-2.5 5.9-5.5 7.5-3-1.6-5.5-4.4-5.5-7.5 0-3.3 3.2-4.7 3.6-8.2L19.6 20.6 22.4 18.9A2.3 2.3 0 0 1 24.5 17.5z"/></svg>
    <img src="img/wordmark.svg" width="150" height="32" alt="">
  </a>
  <button class="burger" id="burger" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">
    ${menu.map(([href, label]) => `<a href="${href}"${href === section ? ` aria-current="${href === file ? 'page' : 'true'}"` : ''}>${label}</a>`).join('')}
  </nav>
</header>

<main id="main-content" tabindex="-1">${toFiles(body)}</main>

<footer>
  <div class="foot-top">
    <img src="img/logos.png" width="256" height="104" alt="German Cooperation, Deutsche Zusammenarbeit, and GIZ">
    <nav aria-label="Footer">${menu.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</nav>
  </div>
  <div class="foot-mid">
    <ul>
      <li>${ic('pin')}<span class="u">GIZ Office, Kathmandu, Shree Marg, Shree Durbar Tole, Pulchowk</span></li>
      <li>${ic('phone')}<a class="u" href="tel:+97715423228">01 5423228</a></li>
      <li>${ic('mail')}<a class="u" href="mailto:giz-nepal@giz.de">GIZ-NEPAL@GIZ.DE</a></li>
    </ul>
    <ul class="legal">
      <li><button class="u" data-soon="Privacy Policy">Privacy Policy</button></li>
      <li><button class="u" data-soon="Cookies Policies">Cookies Policies</button></li>
      <li><button class="u" data-soon="Terms &amp; Conditions">Terms &amp; Conditions</button></li>
    </ul>
  </div>
  <img class="roofs" src="img/bhaktapur-houses.svg" width="1280" height="174" alt="">
</footer>
<div id="toast" role="status" aria-live="polite"></div>
<div id="tip" aria-hidden="true"></div>
${['icons', ...scripts, 'missing', 'data', 'site', 'pages', 'bricks'].map((s) => `<script src="js/${s}.js"></script>`).join('\n')}
</body>
</html>
`;
  // Pages in a folder need ../ in front of every address inside the site
  return up ? html.replace(/(\s(?:href|src)=")(?!https?:|mailto:|tel:|#|data:)/g, `$1${up}`) : html;
}

// 4. The pages
const pages = [
  { file: 'index.html', page: 'project', title: 'The Project, 1974–1986', description: 'The history, phases and themes of the Bhaktapur Development Project, a Nepali-German initiative for heritage and urban development.' },
  { file: 'exhibition.html', page: 'exhibition', title: 'Exhibition: Every Brick Tells a Story', description: 'Photographs of Bhaktapur then and now, and thirty paintings by school students on their hopes for the city.' },
  { file: 'resources.html', page: 'resources', title: 'Publications', description: 'Books and reports about the Bhaktapur Development Project to download as PDF.' },
  { file: 'gallery.html', page: 'gallery', title: 'Gallery', description: 'Archive photographs of the restoration of Bhaktapur in the 1970s and 1980s.' },
  { file: 'visit.html', page: 'explore', title: 'Plan Your Visit', description: 'A 1.4 km guided walk through Bhaktapur, from Durbar Square to the Peacock Window, on an interactive map.', scripts: ['tour-map'] },
  { file: 'story.html', page: 'story', section: 'visit.html', title: 'Story Map of the Guided Tour', description: 'Scroll along the guided walk through Bhaktapur, stop by stop.', scripts: ['tour-map'] },
].filter((p) => STORY_MAP || p.page !== 'story').map((p) => ({ ...p, body: HTML[p.page]() }));
const images = [[lists.PHOTOS, 'exhibition.html', '#photographs'], [lists.ART, 'exhibition.html', '#paint'], [lists.GALLERY, 'gallery.html', '']].flatMap(([list, section, part]) => list.map((p) => ({
  file: imageFile(p.id), page: 'image', id: p.id, section, title: section === 'gallery.html' ? `${p.title}, archive photograph` : p.title, description: section === 'gallery.html' ? `${p.title}, photographed during the Bhaktapur Development Project.` : p.alt || p.text,
  body: imageHTML(p.id).replace('href="#exhibition" id="tophotos"', `href="exhibition.html${part}"`),
})));
for (const p of [...pages, ...images]) save(p.file, frame(p));
// While the Story Map is off, its old address opens the Explore Map
if (!STORY_MAP) save('story.html', '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Plan Your Visit | Bhaktapur Development Project</title>\n<meta http-equiv="refresh" content="0; url=visit.html">\n<link rel="canonical" href="visit.html">\n</head>\n<body><p><a href="visit.html">Plan Your Visit</a></p></body>\n</html>\n');
save('404.html', frame({ file: '404.html', page: 'none', title: 'Page not found', description: 'This page does not exist.', body: '<section class="page"><h1>Page not found</h1><p class="lost">The address may have changed.</p><a class="btn dark" href="index.html">Go to the start page</a></section>' }));
console.log(`${pages.length + images.length + 1 + !STORY_MAP} pages written, ${missing.length} pictures still to be added.`);
