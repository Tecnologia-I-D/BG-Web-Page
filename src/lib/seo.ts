/**
 * Metadatos por ruta. Fuente única para RouteSeo (cliente) y para
 * scripts/prerender.mjs (build): título, descripción, URL canónica e imagen al compartir.
 */
import { findArea } from '../data/areas';
import { findMembresia } from '../data/membresias';
import { normalizePath } from './routes';
import { seoDeArea } from '../data/areasSeo';
import { findSituacion } from '../data/situaciones';
import { ARTICULOS, findArticulo } from './blog';

/**
 * Dirección pública del sitio. Hoy es la de Cloudflare Pages; cuando se conecte
 * el dominio de la firma, cambie SOLO esta línea: de aquí salen las URL
 * canónicas, las de las imágenes al compartir, el sitemap, robots.txt y llms.txt.
 */
export const SITE = 'https://bonilla-gonzalez-web.pages.dev';
export const MARCA = 'Bonilla González Abogados';

/** Imagen de 1.200 x 630 (og:image y twitter:image). Se generan con scripts/og.py. */
export interface ShareImage {
  path: string;
  alt: string;
}

export interface SeoInput {
  title: string;
  description: string;
  /** Ruta canónica, empezando por '/'. */
  path: string;
  noindex?: boolean;
  image: ShareImage;
}

const IMAGEN_INICIO: ShareImage = {
  path: '/og/inicio.jpg',
  alt: 'Los socios fundadores de Bonilla González Abogados. Lealtad y contundencia.',
};

const FIJAS: Record<string, { title: string; description: string; image?: ShareImage }> = {
  '/situaciones': {
    title: `Situaciones frecuentes: encuentre su caso · ${MARCA}`,
    description:
      'Una citación de la Fiscalía, un despido, un divorcio, una herencia, una deuda o una sanción del Estado: qué conviene hacer primero y qué área de la firma lo acompaña.',
  },
  '/': {
    title: `Abogados en Bogotá y Neiva · ${MARCA}`,
    description:
      'Firma de abogados en Bogotá y Neiva. Seis áreas de práctica, membresías mensuales y atención directa de los socios en toda Colombia.',
  },
  '/areas': {
    title: `Áreas de práctica en Bogotá y Neiva · ${MARCA}`,
    description:
      'Penal, administrativo y contratación estatal, comercial, familia, laboral y seguridad social, y civil. Conozca en qué lo acompaña la firma.',
    image: { path: '/og/areas.jpg', alt: `Áreas de práctica de ${MARCA}.` },
  },
  '/membresias': {
    title: `Asesoría jurídica por membresía mensual · ${MARCA}`,
    description:
      'BG Corporativo, BG Familiar y BG Personal: membresías mensuales para consultar con un abogado antes de decidir.',
    image: { path: '/og/membresias.jpg', alt: `Membresías BG de ${MARCA}: consulte antes de decidir.` },
  },
  '/firma': {
    title: `La firma · ${MARCA}`,
    description:
      'Quiénes somos, cómo trabajamos y a quién atendemos. Presencia en Bogotá y Neiva y atención en toda Colombia.',
  },
  '/equipo': {
    title: `Abogados de la firma · ${MARCA}`,
    description: 'Los socios que atienden su caso: formación, áreas a su cargo y cómo escribirles.',
  },
  '/blog': {
    title: `Blog jurídico: derecho explicado sin rodeos · ${MARCA}`,
    description: 'Artículos de la firma sobre las dudas más frecuentes en penal, laboral, familia, civil, comercial y administrativo: qué dice la ley y qué conviene hacer primero.',
  },
  '/politica-de-datos': {
    title: `Política de tratamiento de datos y cookies · ${MARCA}`,
    description: 'Qué datos trata la firma, para qué, con quién los comparte, qué cookies usa este sitio y cómo ejercer sus derechos (Ley 1581, GDPR y CCPA).',
  },
  '/contacto': {
    title: `Cuéntenos su caso · ${MARCA}`,
    description: 'Escríbanos por el formulario, por WhatsApp o por correo. Atención en Bogotá, Neiva y toda Colombia.',
  },
};

export function routeSeo(pathname: string): SeoInput {
  const path = normalizePath(pathname);
  const fija = FIJAS[path];
  // Sin artículos, el índice del blog existe pero no se indexa.
  if (fija) return { image: IMAGEN_INICIO, ...fija, path, ...(path === '/blog' && ARTICULOS.length === 0 ? { noindex: true } : {}) };

  const [, seccion, slug] = path.split('/');
  if (seccion === 'areas') {
    const area = findArea(slug);
    if (area) {
      return {
        // Con la búsqueda y las ciudades por delante: así lo escribe quien busca un abogado.
        title: `${seoDeArea(area.slug)?.busqueda ?? area.nombre} · ${MARCA}`,
        description: seoDeArea(area.slug)?.descripcion ?? `${area.resumen} ${area.asuntos.slice(0, 3).join(', ')} y más. Bogotá, Neiva y toda Colombia.`,
        path,
        image: { path: `/og/area-${area.slug}.jpg`, alt: `${area.nombre}: ${area.resumen}` },
      };
    }
  }
  if (seccion === 'situaciones') {
    const situacion = findSituacion(slug);
    if (situacion) {
      return { title: `${situacion.metaTitle} · ${MARCA}`, description: situacion.descripcion, path, image: IMAGEN_INICIO };
    }
  }
  if (seccion === 'blog') {
    const articulo = findArticulo(slug);
    if (articulo) {
      return { title: `${articulo.metaTitle} · ${MARCA}`, description: articulo.descripcion, path, image: IMAGEN_INICIO };
    }
  }
  if (seccion === 'membresias') {
    const membresia = findMembresia(slug);
    if (membresia) {
      return {
        title: `${membresia.nombre} · Membresías ${MARCA}`,
        description: `${membresia.para}: ${membresia.precio} al mes. ${membresia.resumen}`,
        path,
        image: { path: `/og/membresia-${membresia.slug}.jpg`, alt: `${membresia.nombre}: ${membresia.precio} al mes.` },
      };
    }
  }
  return {
    title: `Página no encontrada · ${MARCA}`,
    description: 'La página que busca no existe o cambió de dirección.',
    path: '/404',
    noindex: true,
    image: IMAGEN_INICIO,
  };
}
