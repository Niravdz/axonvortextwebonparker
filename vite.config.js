import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import {
  getCanonicalUrl,
  SEO_ROUTES
} from './src/data/seoRoutes.js';

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const replaceMetaContent = (html, selectorPattern, content) =>
  html.replace(
    new RegExp(`(<meta\\s+${selectorPattern}\\s+content=")[^"]*("\\s*\\/?>)`, 'i'),
    `$1${escapeHtml(content)}$2`
  );

const renderSeoHead = (template, seo) => {
  const canonicalUrl = getCanonicalUrl(seo.path);
  let html = template
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/i,
      `$1${escapeHtml(seo.desc)}$2`
    )
    .replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/i,
      `$1${canonicalUrl}$2`
    );

  html = replaceMetaContent(html, 'property="og:title"', seo.title);
  html = replaceMetaContent(html, 'property="og:description"', seo.desc);
  html = replaceMetaContent(html, 'property="og:url"', canonicalUrl);
  html = replaceMetaContent(html, 'name="twitter:title"', seo.title);
  html = replaceMetaContent(html, 'name="twitter:description"', seo.desc);

  return html;
};

const routeSeoHtmlPlugin = () => ({
  name: 'axonvortex-route-seo-html',
  apply: 'build',
  async closeBundle() {
    const distDir = resolve(process.cwd(), 'dist');
    const rootIndexPath = resolve(distDir, 'index.html');
    const template = await readFile(rootIndexPath, 'utf8');

    await Promise.all(
      SEO_ROUTES.map(async (seo) => {
        const outputPath =
          seo.path === '/'
            ? rootIndexPath
            : resolve(distDir, `${seo.path.slice(1)}.html`);

        await mkdir(dirname(outputPath), { recursive: true });
        await writeFile(outputPath, renderSeoHead(template, seo));
      })
    );
  }
});

export default defineConfig({
  plugins: [react(), routeSeoHtmlPlugin()],
  server: {
    port: 5175,
    host: true
  }
});
