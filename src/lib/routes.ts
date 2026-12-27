import { AREAS } from '../data/areas';
import { MEMBRESIAS } from '../data/membresias';
import { POLITICA_PATH } from '../data/legal';
import { SITUACIONES } from '../data/situaciones';
import { ARTICULOS, BLOG_PATH, articuloPath } from './blog';

export const areaPath = (slug: string): string => `/areas/${slug}`;
export const membresiaPath = (slug: string): string => `/membresias/${slug}`;
export const SITUACIONES_PATH = '/situaciones';
export const situacionPath = (slug: string): string => `${SITUACIONES_PATH}/${slug}`;

/** Todas las URL del sitio: las recorre el prerender y de aquí sale el sitemap. */
export const ALL_PATHS: string[] = [
  '/',
  '/areas',
  ...AREAS.map((area) => areaPath(area.slug)),
  SITUACIONES_PATH,
  ...SITUACIONES.map((s) => situacionPath(s.slug)),
  '/membresias',
  ...MEMBRESIAS.map((m) => membresiaPath(m.slug)),
  // El blog entra al sitio (y al sitemap) cuando hay al menos un artículo publicado.
  ...(ARTICULOS.length > 0 ? [BLOG_PATH, ...ARTICULOS.map((a) => articuloPath(a.slug))] : []),
  '/firma',
  '/equipo',
  '/contacto',
  POLITICA_PATH,
];

/** Sin barra final (salvo la raíz), para comparar rutas. */
export const normalizePath = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
