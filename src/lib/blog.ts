/**
 * Blog de la firma. Cada artículo es un archivo JSON de blog/publicados/ (uno
 * por artículo, con su fecha). Los que esperan turno están en blog/cola/ y no
 * entran al sitio: los pasa a publicados `npm run blog:publicar`, uno por vez
 * (blog/LEEME.md). Aquí no se escribe contenido.
 *
 * El texto admite dos marcas en línea: [texto](/ruta) para enlaces y **texto**
 * para negrita. Nada de HTML: se pinta como nodos de React.
 */
import type { Pregunta } from '../data/areasSeo';

/** Párrafo (texto), lista de viñetas o tabla. */
export type Bloque =
  | string
  | { lista: string[] }
  | { tabla: { titulo: string; columnas: string[]; filas: string[][] } };

export interface Seccion {
  /** Ancla de la sección (#id), estable entre versiones. */
  id: string;
  titulo: string;
  bloques: Bloque[];
}

export interface Articulo {
  slug: string;
  /** Título de la página (h1). */
  titulo: string;
  /** Título para el buscador: hasta 60 caracteres, sin el nombre de la firma. */
  metaTitle: string;
  /** Descripción para el buscador: hasta 155 caracteres. */
  descripcion: string;
  /** Texto de la tarjeta en el índice. */
  resumen: string;
  etiqueta: string;
  /** Área de práctica que atiende el tema (slug de data/areas.ts). Vacía en un artículo general. */
  area: string;
  /** Fecha de publicación y de última revisión, AAAA-MM-DD. Las pone el script al publicar. */
  fecha: string;
  actualizado: string;
  lead: string;
  secciones: Seccion[];
  preguntas: Pregunta[];
}

const archivos = import.meta.glob<Articulo>('../../blog/publicados/*.json', { eager: true, import: 'default' });

/** Del más reciente al más antiguo. */
export const ARTICULOS: Articulo[] = Object.values(archivos).sort(
  (a, b) => b.fecha.localeCompare(a.fecha) || a.slug.localeCompare(b.slug),
);

export const BLOG_PATH = '/blog';
export const articuloPath = (slug: string): string => `${BLOG_PATH}/${slug}`;
export const findArticulo = (slug: string | undefined): Articulo | undefined => ARTICULOS.find((a) => a.slug === slug);

/** [texto](href) | **negrita** */
export const MARCAS = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** El texto sin marcas, para los datos estructurados y el conteo de palabras. */
export function textoPlano(texto: string): string {
  return texto.replace(MARCAS, (_, etiqueta: string | undefined, _href, negrita: string | undefined) => etiqueta ?? textoPlano(negrita ?? ''));
}

const textosDe = (bloque: Bloque): string[] =>
  typeof bloque === 'string' ? [bloque] : 'lista' in bloque ? bloque.lista : [bloque.tabla.titulo, ...bloque.tabla.columnas, ...bloque.tabla.filas.flat()];

/** Todo el texto del artículo, en orden de lectura. */
export const textosDelArticulo = (a: Articulo): string[] => [
  a.lead,
  ...a.secciones.flatMap((s) => [s.titulo, ...s.bloques.flatMap(textosDe)]),
  ...a.preguntas.flatMap((p) => [p.pregunta, p.respuesta]),
];

/** Minutos de lectura a 200 palabras por minuto (mínimo 1). */
export function minutosDeLectura(a: Articulo): number {
  const palabras = textosDelArticulo(a).reduce((total, t) => total + textoPlano(t).split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.round(palabras / 200));
}

/** «15 de octubre de 2026». En UTC, para que el prerender y el navegador coincidan. */
export function fechaLarga(iso: string): string {
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
