/**
 * Metadatos por ruta. Fuente única para RouteSeo (cliente) y para
 * scripts/prerender.mjs (build): título, descripción, URL canónica e imagen al compartir.
 */
import { findArea } from '../data/areas';
import { findMembresia } from '../data/membresias';
import { normalizePath } from './routes';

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
  '/': {
    title: `${MARCA} · Lealtad y contundencia`,
    description:
      'Firma de abogados en Bogotá y Neiva. Seis áreas de práctica, membresías mensuales y atención directa de los socios en toda Colombia.',
  },
  '/areas': {
    title: `Áreas de práctica · ${MARCA}`,
    description:
      'Penal, administrativo y contratación estatal, comercial, familia, laboral y seguridad social, y civil. Conozca en qué lo acompaña la firma.',
    image: { path: '/og/areas.jpg', alt: `Áreas de práctica de ${MARCA}.` },
  },
  '/membresias': {
    title: `Membresías BG · ${MARCA}`,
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
    title: `Equipo · ${MARCA}`,
    description: 'Los socios que atienden su caso: formación, áreas a su cargo y cómo escribirles.',
  },
  '/contacto': {
    title: `Cuéntenos su caso · ${MARCA}`,
    description: 'Escríbanos por el formulario, por WhatsApp o por correo. Atención en Bogotá, Neiva y toda Colombia.',
  },
};

export function routeSeo(pathname: string): SeoInput {
  const path = normalizePath(pathname);
  const fija = FIJAS[path];
  if (fija) return { image: IMAGEN_INICIO, ...fija, path };

  const [, seccion, slug] = path.split('/');
  if (seccion === 'areas') {
    const area = findArea(slug);
    if (area) {
      return {
        title: `${area.nombre} · ${MARCA}`,
        description: `${area.resumen} ${area.asuntos.slice(0, 3).join(', ')} y más. Bogotá, Neiva y toda Colombia.`,
        path,
        image: { path: `/og/area-${area.slug}.jpg`, alt: `${area.nombre}: ${area.resumen}` },
      };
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
