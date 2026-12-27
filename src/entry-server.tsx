/**
 * Entrada de prerender (SSG). Solo se usa en build: `vite build --ssr` la
 * compila y scripts/prerender.mjs llama a render() por cada URL de `pages`.
 */
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import Root from './Root';
import { ALL_PATHS } from './lib/routes';
import { SITE, routeSeo, type SeoInput } from './lib/seo';
import { llmsFullTxt, llmsTxt } from './lib/llms';

export { SITE, llmsFullTxt, llmsTxt };

/** URL a prerenderizar -> archivo en dist/. */
export interface PrerenderPage {
  url: string;
  file: string;
}

/** /areas -> areas.html, /areas/penal -> areas/penal.html (Cloudflare Pages los sirve sin extensión). */
export const pages: PrerenderPage[] = [
  ...ALL_PATHS.map((url) => ({ url, file: url === '/' ? 'index.html' : `${url.slice(1)}.html` })),
  { url: '/404', file: '404.html' },
];

export interface RenderResult {
  /** Marcado de la app para el interior de <div id="root">. */
  html: string;
  seo: SeoInput;
}

/** Renderiza `url` esperando a que resuelvan las rutas lazy. */
export async function render(url: string): Promise<RenderResult> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <Root />
      </StaticRouter>
    </StrictMode>,
    {
      // Sin límite: cada página sale completa y en orden, sin <script> inline.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onError(error) {
        errors.push(error);
      },
    },
  );
  const html = await new Response(prelude).text();
  if (errors.length > 0) throw errors[0];
  return { html, seo: routeSeo(url) };
}
