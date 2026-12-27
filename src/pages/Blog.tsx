import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';
import { SchemaBlog } from '../components/seo/Schema';
import { findArea } from '../data/areas';
import { ARTICULOS, articuloPath, fechaLarga } from '../lib/blog';
import { useReveal } from '../hooks/useReveal';

/** Índice del blog: los artículos publicados, del más reciente al más antiguo. */
export default function Blog() {
  const lista = useReveal<HTMLUListElement>(0.05);
  return (
    <>
      <SchemaBlog />
      <PageHeader
        kicker="Blog"
        title="Para decidir informado"
        subtitle="Derecho explicado sin rodeos."
        intro="Artículos de la firma sobre las dudas que más recibimos: qué dice la ley, qué conviene hacer primero y cuándo vale la pena consultar."
        grabado="pluma"
      />
      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          {ARTICULOS.length === 0 ? (
            <p className="text-center text-lg text-noche/70">Pronto publicaremos el primer artículo.</p>
          ) : (
            <ul ref={lista.ref} className="grid gap-6 md:grid-cols-2">
              {ARTICULOS.map((articulo, index) => (
                <li
                  key={articulo.slug}
                  className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
                    lista.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
                  }`}
                  style={{ transitionDelay: `${Math.min(index, 6) * 80}ms` }}
                >
                  <Link to={articuloPath(articulo.slug)} className="tarjeta-viva group flex h-full flex-col rounded-3xl border border-noche/10 bg-arena/60 p-8 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">{findArea(articulo.area)?.nombre ?? articulo.etiqueta}</p>
                    <h2 className="mt-3 text-2xl leading-snug md:text-[1.7rem]">{articulo.titulo}</h2>
                    <p className="mt-4 leading-relaxed text-noche/70">{articulo.resumen}</p>
                    <span className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                      <span className="trazo inline-block font-bold text-bronce">Leer el artículo</span>
                      <time dateTime={articulo.fecha} className="text-sm text-noche/60">
                        {fechaLarga(articulo.fecha)}
                      </time>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CTABanner mensaje="Hola, leí su blog y quiero consultar un caso." />
    </>
  );
}
