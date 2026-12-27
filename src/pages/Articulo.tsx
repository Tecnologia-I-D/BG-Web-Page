import { Link, useParams } from 'react-router-dom';
import Boton from '../components/ui/Boton';
import CTABanner from '../components/ui/CTABanner';
import Preguntas from '../components/ui/Preguntas';
import SectionHeading from '../components/ui/SectionHeading';
import NotFound from './NotFound';
import { BloqueVista } from '../components/blog/Contenido';
import { SchemaArticulo } from '../components/seo/Schema';
import { findArea } from '../data/areas';
import { CONTACTO_ROUTE, whatsappLink } from '../data/firma';
import { ARTICULOS, BLOG_PATH, articuloPath, fechaLarga, findArticulo, minutosDeLectura } from '../lib/blog';
import { areaPath } from '../lib/routes';

/** Un artículo del blog: cabecera, índice, cuerpo, el área que atiende el tema y sus preguntas. */
export default function ArticuloPage() {
  const { slug } = useParams();
  const articulo = findArticulo(slug);
  if (!articulo) return <NotFound />;

  const area = findArea(articulo.area);
  const mensaje = `Hola, leí «${articulo.titulo}» y quiero consultar mi caso.`;
  // Primero los del mismo tema; si no alcanzan, los más recientes.
  const otros = [...ARTICULOS.filter((a) => a.slug !== articulo.slug && a.area === articulo.area), ...ARTICULOS.filter((a) => a.slug !== articulo.slug && a.area !== articulo.area)].slice(0, 3);

  return (
    <>
      <SchemaArticulo articulo={articulo} />
      <article>
        <header className="relative overflow-hidden bg-noche px-6 pb-16 pt-36 text-papel md:pb-20 md:pt-44">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Ruta de navegación">
              <ol className="flex flex-wrap items-center gap-2 text-sm">
                <li>
                  <Link to={BLOG_PATH} className="font-bold text-dorado hover:underline">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true" className="text-papel/40">
                  /
                </li>
                <li className="text-papel/70">{area?.nombre ?? articulo.etiqueta}</li>
              </ol>
            </nav>
            <span className="mb-5 mt-7 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
            <h1 className="text-balance text-4xl tracking-tight md:text-5xl md:leading-[1.08]">{articulo.titulo}</h1>
            <p className="mt-6 text-xl leading-relaxed text-papel/80">{articulo.lead}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-papel/15 pt-5 text-sm text-papel/70">
              <span>
                Por <span className="font-bold text-papel">Bonilla González Abogados</span>
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={articulo.fecha}>{fechaLarga(articulo.fecha)}</time>
              <span aria-hidden="true">·</span>
              <span>{minutosDeLectura(articulo)} min de lectura</span>
            </p>
          </div>
        </header>

        <div className="relative bg-papel pb-20 pt-14">
          <div className="mx-auto max-w-3xl px-6">
            <nav aria-labelledby="indice" className="rounded-3xl border border-noche/10 bg-arena/60 p-6 md:p-8">
              <p id="indice" className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">
                En este artículo
              </p>
              <ol className="mt-4 grid gap-2.5">
                {[...articulo.secciones.map((s) => ({ id: s.id, titulo: s.titulo })), { id: 'preguntas', titulo: 'Preguntas frecuentes' }].map((seccion, index) => (
                  <li key={seccion.id} className="flex gap-3">
                    <span className="w-6 flex-none font-bold tabular-nums text-bronce">{String(index + 1).padStart(2, '0')}</span>
                    <a href={`#${seccion.id}`} className="text-noche/80 transition-colors hover:text-bronce">
                      {seccion.titulo}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {articulo.secciones.map((seccion) => (
              <section key={seccion.id} aria-labelledby={seccion.id} className="mt-14">
                <h2 id={seccion.id} className="scroll-mt-28 text-balance text-3xl tracking-tight">
                  {seccion.titulo}
                </h2>
                <div className="mt-6 grid gap-6">
                  {seccion.bloques.map((bloque, index) => (
                    <BloqueVista key={index} bloque={bloque} />
                  ))}
                </div>
              </section>
            ))}

            {area && (
              <aside className="mt-16 rounded-3xl bg-noche p-8 text-papel shadow-xl ring-1 ring-dorado/30 md:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-dorado">Quién lo acompaña</p>
                <h2 className="mt-3 text-3xl text-papel">{area.nombre}</h2>
                <p className="mt-4 leading-relaxed text-papel/80">{area.resumen}</p>
                <div className="mt-7 flex flex-wrap gap-4">
                  <Boton to={`${CONTACTO_ROUTE.to}?tema=${encodeURIComponent(area.nombre)}`}>{CONTACTO_ROUTE.label}</Boton>
                  <Boton href={whatsappLink(mensaje)} variante="claro">
                    Escribir por WhatsApp
                  </Boton>
                </div>
                <Link to={areaPath(area.slug)} className="trazo mt-7 inline-block font-bold text-dorado">
                  Ver el área
                </Link>
              </aside>
            )}
          </div>
        </div>
      </article>

      <section className="relative bg-arena py-24" aria-labelledby="preguntas">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading id="preguntas" kicker="Preguntas frecuentes" title="Lo que suelen preguntarnos." />
          <Preguntas preguntas={articulo.preguntas} />
        </div>
      </section>

      {otros.length > 0 && (
        <section className="relative bg-papel py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Siga leyendo" title="Otros artículos" />
            <ul className="grid gap-5 md:grid-cols-3">
              {otros.map((otro) => (
                <li key={otro.slug}>
                  <Link to={articuloPath(otro.slug)} className="tarjeta-viva group flex h-full flex-col rounded-2xl border border-noche/10 bg-arena/60 p-6 shadow-sm">
                    <span className="font-serif text-xl font-semibold leading-snug">{otro.titulo}</span>
                    <span className="mt-auto pt-5">
                      <span className="trazo inline-block text-sm font-bold text-bronce">Leer el artículo</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Boton to={BLOG_PATH} variante="oscuro">
                Ver todos los artículos
              </Boton>
            </div>
          </div>
        </section>
      )}

      <CTABanner mensaje={mensaje} />
    </>
  );
}
