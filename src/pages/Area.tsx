import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import AsuntoCard from '../components/ui/AsuntoCard';
import Boton from '../components/ui/Boton';
import CTABanner from '../components/ui/CTABanner';
import Preguntas from '../components/ui/Preguntas';
import NotFound from './NotFound';
import { SchemaArea } from '../components/seo/Schema';
import { AREAS, findArea } from '../data/areas';
import { seoDeArea } from '../data/areasSeo';
import { fondoDeArea } from '../data/areasFondo';
import InfoCard from '../components/ui/InfoCard';
import { situacionesDe } from '../data/situaciones';
import { situacionPath } from '../lib/routes';
import { findAbogado } from '../data/equipo';
import { CONTACTO_ROUTE, PROCESO, whatsappLink } from '../data/firma';
import { useReveal } from '../hooks/useReveal';

/** Página de un área: qué cubre, sus asuntos en tarjetas, quién la lleva y las otras áreas. */
export default function AreaPage() {
  const { slug } = useParams();
  const area = findArea(slug);
  const asuntos = useReveal<HTMLUListElement>(0.05);
  const otras = useReveal<HTMLDivElement>(0.05);

  if (!area) return <NotFound />;

  const abogado = findAbogado(area.lidera);
  const seo = seoDeArea(area.slug);
  const fondo = fondoDeArea(area.slug);
  const situaciones = situacionesDe(area.slug);
  const mensaje = `Hola, quiero consultar un asunto de ${area.nombre}.`;

  return (
    <>
      <SchemaArea area={area} />
      <PageHeader kicker={seo?.busqueda ?? 'Área de práctica'} title={area.nombre} subtitle={area.resumen} intro={area.intro} grabado={area.grabado}>
        <Boton to={`${CONTACTO_ROUTE.to}?tema=${encodeURIComponent(area.nombre)}`}>{CONTACTO_ROUTE.label}</Boton>
        <Boton href={whatsappLink(mensaje)} variante="claro">
          Escribir por WhatsApp
        </Boton>
      </PageHeader>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Asuntos" title="En qué lo acompañamos." />
          <ul ref={asuntos.ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {area.asuntos.map((asunto, index) => (
              <AsuntoCard key={asunto} texto={asunto} visible={asuntos.visible} delay={index * 80} />
            ))}
          </ul>
        </div>
      </section>

      {seo && (
        <section className="relative bg-arena py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="A quién acompañamos" title="Esta área es para usted si" />
            <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
              {seo.paraQuien.map((texto) => (
                <li key={texto} className="rounded-2xl border border-noche/10 bg-papel p-7 shadow-sm">
                  <span className="block h-1 w-10 rounded-full bg-dorado" aria-hidden="true" />
                  <p className="mt-5 font-serif text-lg leading-snug">{texto}</p>
                </li>
              ))}
            </ul>
            {situaciones.length > 0 && (
              <div className="mx-auto mt-12 max-w-5xl">
                <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-bronce">Situaciones frecuentes</p>
                <ul className="mt-5 flex flex-wrap justify-center gap-3">
                  {situaciones.map((situacion) => (
                    <li key={situacion.slug}>
                      <Link to={situacionPath(situacion.slug)} className="inline-flex rounded-full border border-noche/15 bg-papel px-5 py-2.5 font-bold text-noche transition-colors hover:border-bronce hover:text-bronce">
                        {situacion.titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {fondo && (
        <section className="relative bg-papel py-24">
          <div className="mx-auto max-w-3xl px-6">
            <span className="mb-5 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-bronce">Lo que conviene saber</p>
            <h2 className="text-balance text-3xl tracking-tight md:text-[2.6rem] md:leading-[1.1]">{area.nombre}, en claro.</h2>
            <div className="mt-7 grid gap-5 text-lg leading-relaxed text-noche/80">
              {fondo.panorama.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>
            {fondo.secciones.map((seccion) => (
              <div key={seccion.titulo} className="mt-12">
                <h3 className="font-serif text-2xl font-semibold leading-snug">{seccion.titulo}</h3>
                <div className="mt-4 grid gap-4 leading-relaxed text-noche/80">
                  {seccion.parrafos.map((parrafo) => (
                    <p key={parrafo}>{parrafo}</p>
                  ))}
                </div>
                {seccion.lista && (
                  <ul className="mt-5 grid gap-3">
                    {seccion.lista.map((item) => (
                      <li key={item} className="flex gap-4 leading-relaxed text-noche/80">
                        <span className="mt-3 h-1.5 w-4 flex-none rounded-full bg-dorado" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {seccion.cierre && (
                  <div className="mt-5 grid gap-4 leading-relaxed text-noche/80">
                    {seccion.cierre.map((parrafo) => (
                      <p key={parrafo}>{parrafo}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-12 rounded-3xl border border-noche/10 bg-arena/60 p-7 md:p-9">
              <h3 className="font-serif text-2xl font-semibold leading-snug">Errores que conviene evitar</h3>
              <ul className="mt-5 grid gap-3">
                {fondo.errores.map((item) => (
                  <li key={item} className="flex gap-4 leading-relaxed text-noche/80">
                    <span className="mt-3 h-1.5 w-4 flex-none rounded-full bg-bronce" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {fondo && (
        <section className="relative bg-arena py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[1fr_1.4fr]">
            <article className="rounded-3xl bg-noche p-8 text-papel shadow-xl ring-1 ring-dorado/30 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-dorado">Para la primera consulta</p>
              <h2 className="mt-3 text-3xl text-papel">Qué conviene tener a la mano</h2>
              <ul className="mt-7 grid gap-3">
                {fondo.documentos.map((item) => (
                  <li key={item} className="flex gap-4 leading-relaxed text-papel/85">
                    <span className="mt-3 h-1.5 w-4 flex-none rounded-full bg-dorado" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-papel/65">Si no los tiene todos, escríbanos igual. En la consulta le indicamos cuáles hacen falta y cómo conseguirlos.</p>
            </article>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">Cómo trabajamos</p>
              <h2 className="mt-3 text-3xl">Tres pasos, con usted informado.</h2>
              <div className="mt-7 grid gap-5 sm:grid-cols-3">
                {PROCESO.map(({ paso, titulo, texto }) => (
                  <InfoCard key={paso} variante="pilar" etiqueta={paso} titulo={titulo}>
                    {texto}
                  </InfoCard>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {abogado && (
        <section className="relative bg-papel py-24">
          <div className="mx-auto max-w-5xl px-6">
            <article className="grid overflow-hidden rounded-3xl bg-noche text-papel shadow-xl ring-1 ring-dorado/30 md:grid-cols-[1fr_1.3fr]">
              {abogado.fotoPerfil && (
                <img
                  src={abogado.fotoPerfil.src}
                  srcSet={`${abogado.fotoPerfil.small} 450w, ${abogado.fotoPerfil.src} 900w`}
                  sizes="(min-width: 768px) 400px, 92vw"
                  width={900}
                  height={1125}
                  loading="lazy"
                  alt={`Retrato de ${abogado.nombre}`}
                  className="h-80 w-full object-cover md:h-full"
                  style={{ objectPosition: `${abogado.fotoPerfil.focusX}% 15%` }}
                />
              )}
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-dorado">Quién lleva esta área</p>
                <h2 className="mt-3 text-3xl md:text-4xl">{abogado.nombre}</h2>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-papel/70">{abogado.cargo}</p>
                <p className="mt-5 leading-relaxed text-papel/80">{abogado.bio}</p>
                <Link to="/equipo" className="trazo mt-7 self-start font-bold text-dorado">
                  Conocer al equipo
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {seo && (
        <section className={`relative py-24 ${abogado ? 'bg-arena' : 'bg-papel'}`}>
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Preguntas frecuentes" title="Lo que suelen preguntarnos." />
            <Preguntas preguntas={seo.preguntas} />
          </div>
        </section>
      )}

      <section className={`relative py-24 ${abogado ? 'bg-papel' : 'bg-arena'}`}>
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Otras áreas" title="También lo acompañamos en" />
          <div ref={otras.ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {AREAS.filter((otra) => otra.slug !== area.slug).map((otra, index) => (
              <AreaCard
                key={otra.slug}
                area={otra}
                numero={AREAS.indexOf(otra) + 1}
                visible={otras.visible}
                delay={index * 80}
                compacta
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner mensaje={mensaje} />
    </>
  );
}
