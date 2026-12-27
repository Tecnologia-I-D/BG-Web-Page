import { Link, useParams } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import Boton from '../components/ui/Boton';
import CTABanner from '../components/ui/CTABanner';
import Preguntas from '../components/ui/Preguntas';
import NotFound from './NotFound';
import { SchemaSituacion } from '../components/seo/Schema';
import { AREAS, findArea } from '../data/areas';
import { CONTACTO_ROUTE, whatsappLink } from '../data/firma';
import { findSituacion, SITUACIONES } from '../data/situaciones';
import { situacionPath, SITUACIONES_PATH } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

/** Una situación: qué hacer primero, qué evitar, el área que la atiende y sus preguntas. */
export default function SituacionPage() {
  const { slug } = useParams();
  const situacion = findSituacion(slug);
  const areas = useReveal<HTMLDivElement>(0.05);

  if (!situacion) return <NotFound />;

  const areasDeLaSituacion = situacion.areas.map((s) => findArea(s)).filter((a) => a !== undefined);
  const principal = areasDeLaSituacion[0];
  const mensaje = `Hola, quiero consultar mi caso: ${situacion.nombre.toLowerCase()}.`;
  const otras = SITUACIONES.filter((s) => s.slug !== situacion.slug).slice(0, 3);

  return (
    <>
      <SchemaSituacion situacion={situacion} />
      <PageHeader kicker="Situaciones frecuentes" title={situacion.titulo} intro={situacion.intro} grabado={situacion.grabado}>
        <Boton to={`${CONTACTO_ROUTE.to}${principal ? `?tema=${encodeURIComponent(principal.nombre)}` : ''}`}>{CONTACTO_ROUTE.label}</Boton>
        <Boton href={whatsappLink(mensaje)} variante="claro">
          Escribir por WhatsApp
        </Boton>
      </PageHeader>

      <section className="relative bg-papel py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-noche/10 bg-arena/60 p-8 shadow-sm md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">Primero</p>
            <h2 className="mt-3 text-3xl">Qué conviene hacer</h2>
            <ul className="mt-7 grid gap-4">
              {situacion.pasos.map((paso) => (
                <li key={paso} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-noche text-dorado">
                    <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-noche/85">{paso}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-3xl bg-noche p-8 text-papel shadow-xl ring-1 ring-dorado/30 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-dorado">Con cuidado</p>
            <h2 className="mt-3 text-3xl">Qué conviene evitar</h2>
            <ul className="mt-7 grid gap-4">
              {situacion.evite.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-papel/10 text-dorado">
                    <X className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-papel/85">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="relative bg-arena py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Quién lo acompaña" title={areasDeLaSituacion.length > 1 ? 'Las áreas que atienden este caso.' : 'El área que atiende este caso.'} />
          <div ref={areas.ref} className={`mx-auto grid gap-7 ${areasDeLaSituacion.length > 1 ? 'max-w-4xl md:grid-cols-2' : 'max-w-md'}`}>
            {areasDeLaSituacion.map((area, index) => (
              <AreaCard key={area.slug} area={area} numero={AREAS.indexOf(area) + 1} visible={areas.visible} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Preguntas frecuentes" title="Lo que suelen preguntarnos." />
          <Preguntas preguntas={situacion.preguntas} />
        </div>
      </section>

      <section className="relative bg-arena py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Otras situaciones" title="También lo acompañamos en" />
          <ul className="grid gap-5 md:grid-cols-3">
            {otras.map((otra) => (
              <li key={otra.slug}>
                <Link to={situacionPath(otra.slug)} className="tarjeta-viva group flex h-full flex-col rounded-2xl border border-noche/10 bg-papel p-6 shadow-sm">
                  <span className="font-serif text-xl font-semibold leading-snug">{otra.titulo}</span>
                  <span className="mt-auto pt-5">
                    <span className="trazo inline-block text-sm font-bold text-bronce">Ver qué hacer</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Boton to={SITUACIONES_PATH} variante="oscuro">
              Ver todas las situaciones
            </Boton>
          </div>
        </div>
      </section>

      <CTABanner mensaje={mensaje} />
    </>
  );
}
