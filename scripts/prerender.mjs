/**
 * Prerender (SSG) post-build. Toma dist/index.html (build del cliente) como
 * plantilla y, por cada página (src/lib/routes.ts), escribe un HTML con su
 * propio <title>, description, canonical, og/twitter (con su imagen) y el contenido ya
 * renderizado dentro de #root, que React hidrata después (src/main.tsx).
 * También escribe dist/sitemap.xml, dist/robots.txt, dist/llms.txt y dist/llms-full.txt.
 *
 * Lo ejecuta `npm run build` tras compilar src/entry-server.tsx a dist-ssr/.
 * No es repetible sobre el mismo dist/: index.html ya no es plantilla.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, pages, SITE, llmsTxt, llmsFullTxt } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Reemplaza exactamente una coincidencia; si la plantilla cambió, falla el build. */
function replaceOne(html, pattern, replacement, label) {
  const matches = html.match(new RegExp(pattern.source, `${pattern.flags}g`));
  if (matches?.length !== 1) {
    throw new Error(`prerender: se esperaba 1 "${label}" en index.html y hay ${matches?.length ?? 0}`);
  }
  return html.replace(pattern, replacement);
}

function setMeta(html, attr, key, value) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return replaceOne(html, pattern, (_, open, close) => open + escapeAttr(value) + close, `${attr}=${key}`);
}

/** La foto de portada es lo primero que se ve en el inicio: se precarga solo ahí. */
const PRELOAD_INICIO =
  '<link rel="preload" as="image" href="/img/hero-socios-1536.webp" imagesrcset="/img/hero-socios-768.webp 768w, /img/hero-socios-1536.webp 1536w" imagesizes="100vw" fetchpriority="high" />';

function buildPage({ html, seo }) {
  const url = SITE + seo.path;
  let page = template;
  page = replaceOne(page, /<title>[^<]*<\/title>/, () => `<title>${escapeAttr(seo.title)}</title>`, 'title');
  page = setMeta(page, 'name', 'description', seo.description);
  page = setMeta(page, 'name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow');
  page = setMeta(page, 'property', 'og:title', seo.title);
  page = setMeta(page, 'property', 'og:description', seo.description);
  page = setMeta(page, 'name', 'twitter:title', seo.title);
  page = setMeta(page, 'name', 'twitter:description', seo.description);
  page = setMeta(page, 'property', 'og:image', SITE + seo.image.path);
  page = setMeta(page, 'property', 'og:image:alt', seo.image.alt);
  page = setMeta(page, 'name', 'twitter:image', SITE + seo.image.path);
  if (seo.noindex) {
    page = replaceOne(page, /\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '', 'canonical');
    page = replaceOne(page, /\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, '', 'og:url');
  } else {
    page = replaceOne(page, /<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${escapeAttr(url)}" />`, 'canonical');
    page = setMeta(page, 'property', 'og:url', url);
  }
  if (seo.path === '/') page = replaceOne(page, /<\/head>/, () => `  ${PRELOAD_INICIO}\n  </head>`, '</head>');
  page = replaceOne(page, /<div id="root"><\/div>/, () => `<div id="root">${html}</div>`, 'div#root');
  // index.html escribe las URL absolutas con el marcador __SITIO__: aquí toma la dirección real.
  return page.replaceAll('__SITIO__', SITE);
}

for (const { url, file } of pages) {
  const result = await render(url);
  if (!result.html.trim()) throw new Error(`prerender: ${url} salió vacío`);
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, buildPage(result));
  console.log(`prerender: ${url.padEnd(46)} -> ${file.padEnd(48)} "${result.seo.title}"`);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages
    .filter(({ url }) => url !== '/404')
    .map(({ url }) => `  <url><loc>${SITE}${url === '/' ? '/' : url}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n') +
  '\n</urlset>\n';
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`prerender: sitemap.xml con ${pages.length - 1} URL`);

// robots.txt (plantilla en public/, con el marcador __SITIO__) y llms.txt (desde los datos del sitio).
writeFileSync(join(dist, 'robots.txt'), readFileSync(join(root, 'public', 'robots.txt'), 'utf8').replaceAll('__SITIO__', SITE));
writeFileSync(join(dist, 'llms.txt'), llmsTxt());
writeFileSync(join(dist, 'llms-full.txt'), llmsFullTxt());
console.log('prerender: robots.txt, llms.txt y llms-full.txt');

rmSync(ssrDir, { recursive: true, force: true });
