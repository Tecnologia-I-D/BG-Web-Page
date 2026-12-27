/**
 * Datos estructurados (JSON-LD, schema.org) generados desde los mismos datos
 * del sitio, para buscadores y motores de IA. Solo lo que la firma publica:
 * sin dirección ni horarios mientras no los confirme.
 */
import { AREAS, type Area } from '../../data/areas';
import { MEMBRESIAS, type Membresia } from '../../data/membresias';
import { EQUIPO } from '../../data/equipo';
import { FIRMA } from '../../data/firma';
import { SITE } from '../../lib/seo';
import { areaPath, membresiaPath } from '../../lib/routes';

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
            areaServed: COLOMBIA,
            knowsAbout: AREAS.map((area) => area.nombre),
            founder: EQUIPO.map((abogado) => ({ '@type': 'Person', name: abogado.nombre })),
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

export function SchemaArea({ area }: { area: Area }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          servicio(area),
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

/** Cada socio como Person, ligado a la firma. */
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
