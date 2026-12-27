import { AREAS } from '../data/areas';
import { MEMBRESIAS } from '../data/membresias';

export const areaPath = (slug: string): string => `/areas/${slug}`;
export const membresiaPath = (slug: string): string => `/membresias/${slug}`;

/** Todas las URL del sitio: las recorre el prerender y de aquí sale el sitemap. */
export const ALL_PATHS: string[] = [
  '/',
  '/areas',
  ...AREAS.map((area) => areaPath(area.slug)),
  '/membresias',
  ...MEMBRESIAS.map((m) => membresiaPath(m.slug)),
  '/firma',
  '/equipo',
  '/contacto',
];

/** Sin barra final (salvo la raíz), para comparar rutas. */
export const normalizePath = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
