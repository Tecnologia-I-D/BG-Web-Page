/**
 * Datos estructurados (JSON-LD, schema.org) generados desde los mismos datos
 * del sitio, para buscadores y motores de IA. Solo lo que la firma publica:
 * sin dirección ni horarios mientras no los confirme.
 */
import { AREAS, type Area } from '../../data/areas';
import { MEMBRESIAS, type Membresia } from '../../data/membresias';
import { EQUIPO } from '../../data/equipo';
import { FIRMA, LEGAL_FIRMA, SEDES } from '../../data/firma';
import { SITE } from '../../lib/seo';
import { areaPath, membresiaPath } from '../../lib/routes';
import { seoDeArea, type Pregunta } from '../../data/areasSeo';
import type { Situacion } from '../../data/situaciones';
import { SITUACIONES_PATH, situacionPath } from '../../lib/routes';
import { ARTICULOS, BLOG_PATH, articuloPath, textoPlano, type Articulo } from '../../lib/blog';

const FIRMA_ID = `${SITE}/#firma`;
const WEB_ID = `${SITE}/#website`;
const COLOMBIA = { '@type': 'Country', name: 'Colombia' };

function JsonLd({ data }: { data: unknown }) {
  // «<» escapado: el contenido nunca puede cerrar la etiqueta <script>.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** «$599.900» -> «599900». */
const valor = (membresia: Membresia): string => membresia.precio.replace(/\D/g, '');

const servicio = (area: Area) => ({
  '@type': 'Service',
  '@id': `${SITE}${areaPath(area.slug)}#servicio`,
  name: area.nombre,
  serviceType: `Asesoría y representación legal: ${area.nombre}`,
  description: area.resumen,
  url: SITE + areaPath(area.slug),
  provider: { '@id': FIRMA_ID },
  areaServed: COLOMBIA,
});

const oferta = (membresia: Membresia) => ({
  '@type': 'Offer',
  '@id': `${SITE}${membresiaPath(membresia.slug)}#oferta`,
  name: membresia.nombre,
  description: `${membresia.para}. ${membresia.resumen}`,
  url: SITE + membresiaPath(membresia.slug),
  category: 'Membresía mensual',
  price: valor(membresia),
  priceCurrency: 'COP',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: valor(membresia),
    priceCurrency: 'COP',
    unitCode: 'MON',
    unitText: 'mes',
  },
  seller: { '@id': FIRMA_ID },
});

const migas = (items: { nombre: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ nombre: 'Inicio', path: '/' }, ...items].map(({ nombre, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: nombre,
    item: SITE + path,
  })),
});

/** Dirección de una sede para schema.org. */
const direccion = (sede: (typeof SEDES)[number]) => ({
  '@type': 'PostalAddress',
  streetAddress: sede.direccion,
  addressLocality: sede.ciudad,
  addressRegion: sede.region,
  addressCountry: 'CO',
});

/** Lunes a viernes, con el horario que informó la firma. */
const HORARIO = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: LEGAL_FIRMA.abre,
    closes: LEGAL_FIRMA.cierra,
  },
];

/** La firma y el sitio: va en todas las páginas (Layout). */
export function SchemaFirma() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LegalService',
            '@id': FIRMA_ID,
            name: FIRMA.nombre,
            slogan: FIRMA.lema,
            url: `${SITE}/`,
            logo: `${SITE}/icon-512.png`,
            image: `${SITE}/og/inicio.jpg`,
            telephone: FIRMA.telefono,
            email: FIRMA.correo,
            legalName: LEGAL_FIRMA.razonSocial,
            // Ficha de negocio: la sede principal va en la firma y la otra, como sede propia.
            address: direccion(SEDES[0]),
            openingHoursSpecification: HORARIO,
            department: SEDES.slice(1).map((sede) => ({
              '@type': 'LegalService',
              name: `${FIRMA.nombre} · ${sede.ciudad}`,
              url: `${SITE}/contacto`,
              image: `${SITE}/og/inicio.jpg`,
              telephone: FIRMA.telefono,
              address: direccion(sede),
              openingHoursSpecification: HORARIO,
            })),
            areaServed: COLOMBIA,
            knowsAbout: AREAS.map((area) => area.nombre),
            founder: EQUIPO.filter((abogado) => abogado.fundador).map((abogado) => ({ '@type': 'Person', name: abogado.nombre })),
            sameAs: [FIRMA.instagram, FIRMA.facebook, FIRMA.tiktok],
            contactPoint: [
              {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                telephone: FIRMA.telefono,
                email: FIRMA.correo,
                areaServed: 'CO',
                availableLanguage: ['Spanish'],
              },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Áreas de práctica y membresías',
              itemListElement: [
                ...AREAS.map((area) => ({ '@type': 'Offer', itemOffered: servicio(area) })),
                ...MEMBRESIAS.map(oferta),
              ],
            },
          },
          {
            '@type': 'WebSite',
            '@id': WEB_ID,
            url: `${SITE}/`,
            name: FIRMA.nombre,
            inLanguage: 'es-CO',
            publisher: { '@id': FIRMA_ID },
          },
        ],
      }}
    />
  );
}

/** Solo la ruta de migas: páginas de índice y de información. */
export function Migas({ items }: { items: { nombre: string; path: string }[] }) {
  return <JsonLd data={{ '@context': 'https://schema.org', ...migas(items) }} />;
}

/** Preguntas frecuentes de una página, para los resultados enriquecidos. */
const preguntas = (lista: Pregunta[]) => ({
  '@type': 'FAQPage',
  mainEntity: lista.map((p) => ({ '@type': 'Question', name: p.pregunta, acceptedAnswer: { '@type': 'Answer', text: p.respuesta } })),
});

/** Índice del blog: la lista de artículos publicados. */
export function SchemaBlog() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Blog',
            '@id': `${SITE}${BLOG_PATH}#blog`,
            name: `Blog de ${FIRMA.nombre}`,
            url: SITE + BLOG_PATH,
            inLanguage: 'es-CO',
            publisher: { '@id': FIRMA_ID },
            blogPost: ARTICULOS.map((a) => ({ '@type': 'BlogPosting', headline: a.titulo, url: SITE + articuloPath(a.slug), datePublished: a.fecha })),
          },
          migas([{ nombre: 'Blog', path: BLOG_PATH }]),
        ],
      }}
    />
  );
}

/** Un artículo: BlogPosting, sus preguntas y la ruta de migas. */
export function SchemaArticulo({ articulo }: { articulo: Articulo }) {
  const url = SITE + articuloPath(articulo.slug);
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': `${url}#articulo`,
            headline: articulo.titulo,
            description: articulo.descripcion,
            articleSection: articulo.etiqueta,
            inLanguage: 'es-CO',
            datePublished: articulo.fecha,
            dateModified: articulo.actualizado,
            author: { '@id': FIRMA_ID },
            publisher: { '@id': FIRMA_ID },
            image: `${SITE}/og/inicio.jpg`,
            url,
            mainEntityOfPage: url,
            isPartOf: { '@id': WEB_ID },
          },
          preguntas(articulo.preguntas.map((p) => ({ pregunta: p.pregunta, respuesta: textoPlano(p.respuesta) }))),
          migas([
            { nombre: 'Blog', path: BLOG_PATH },
            { nombre: articulo.titulo, path: articuloPath(articulo.slug) },
          ]),
        ],
      }}
    />
  );
}

export function SchemaSituacion({ situacion }: { situacion: Situacion }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          preguntas(situacion.preguntas),
          migas([
            { nombre: 'Situaciones frecuentes', path: SITUACIONES_PATH },
            { nombre: situacion.nombre, path: situacionPath(situacion.slug) },
          ]),
        ],
      }}
    />
  );
}

export function SchemaArea({ area }: { area: Area }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          servicio(area),
          ...(seoDeArea(area.slug) ? [preguntas(seoDeArea(area.slug)!.preguntas)] : []),
          migas([
            { nombre: 'Áreas de práctica', path: '/areas' },
            { nombre: area.nombre, path: areaPath(area.slug) },
          ]),
        ],
      }}
    />
  );
}

export function SchemaMembresia({ membresia }: { membresia: Membresia }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          oferta(membresia),
          migas([
            { nombre: 'Membresías', path: '/membresias' },
            { nombre: membresia.nombre, path: membresiaPath(membresia.slug) },
          ]),
        ],
      }}
    />
  );
}

/** Cada integrante del equipo como Person, ligado a la firma. */
export function SchemaEquipo() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          ...EQUIPO.map((abogado) => ({
            '@type': 'Person',
            name: abogado.nombre,
            jobTitle: abogado.cargo,
            description: abogado.bio,
            ...(abogado.foto ? { image: SITE + abogado.foto.src } : {}),
            worksFor: { '@id': FIRMA_ID },
          })),
          migas([{ nombre: 'Equipo', path: '/equipo' }]),
        ],
      }}
    />
  );
}
