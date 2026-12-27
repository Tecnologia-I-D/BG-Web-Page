/**
 * Metadatos por ruta. Fuente única para RouteSeo (cliente) y para
 * scripts/prerender.mjs (build).
 */
import { findArea } from '../data/areas';
import { findMembresia } from '../data/membresias';
import { normalizePath } from './routes';

export const SITE = 'https://bonillagonzalezabogados.com';
const MARCA = 'Bonilla González Abogados';

export interface SeoInput {
  title: string;
  description: string;
  /** Ruta canónica, empezando por '/'. */
  path: string;
  noindex?: boolean;
}

const FIJAS: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${MARCA} · Lealtad y contundencia`,
    description:
      'Firma de abogados en Bogotá y Neiva. Seis áreas de práctica, membresías mensuales y atención directa de los socios en toda Colombia.',
  },
  '/areas': {
    title: `Áreas de práctica · ${MARCA}`,
    description:
      'Penal, administrativo y contratación estatal, comercial, familia, laboral y seguridad social, y civil. Conozca en qué lo acompaña la firma.',
  },
  '/membresias': {
    title: `Membresías BG · ${MARCA}`,
    description:
      'BG Corporativo, BG Familiar y BG Personal: membresías mensuales para consultar con un abogado antes de decidir.',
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
  if (fija) return { ...fija, path };

  const [, seccion, slug] = path.split('/');
  if (seccion === 'areas') {
    const area = findArea(slug);
    if (area) {
      return {
        title: `${area.nombre} · ${MARCA}`,
        description: `${area.resumen} ${area.asuntos.slice(0, 3).join(', ')} y más. Bogotá, Neiva y toda Colombia.`,
        path,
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
      };
    }
  }
  return {
    title: `Página no encontrada · ${MARCA}`,
    description: 'La página que busca no existe o cambió de dirección.',
    path: '/404',
    noindex: true,
  };
}
