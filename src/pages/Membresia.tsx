import { useParams } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import PlanCard from '../components/ui/PlanCard';
import AsuntoCard from '../components/ui/AsuntoCard';
import Boton from '../components/ui/Boton';
import CTABanner from '../components/ui/CTABanner';
import NotFound from './NotFound';
import { SchemaMembresia } from '../components/seo/Schema';
import type { GrabadoId } from '../components/ui/Grabado';
import { MEMBRESIAS, findMembresia } from '../data/membresias';
import { CONTACTO_ROUTE, whatsappLink } from '../data/firma';
import { useReveal } from '../hooks/useReveal';

const GRABADOS: Record<string, GrabadoId> = {
  'bg-corporativo': 'contrato',
  'bg-familiar': 'arbol',
  'bg-personal': 'llave',
};

const entrada = (visible: boolean) =>
  `transition-all duration-700 ease-out motion-reduce:transition-none ${
    visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
  }`;

/** Página de una membresía: precio, qué incluye, para qué sirve y las otras dos. */
export default function MembresiaPage() {
  const { slug } = useParams();
  const membresia = findMembresia(slug);
  const incluye = useReveal<HTMLUListElement>(0.05);
  const util = useReveal<HTMLUListElement>(0.05);
  const unidades = useReveal<HTMLUListElement>(0.05);
  const otras = useReveal<HTMLDivElement>(0.05);

  if (!membresia) return <NotFound />;

  const mensaje = `Hola, quiero información de la membresía ${membresia.nombre}.`;

  return (
    <>
      <SchemaMembresia membresia={membresia} />
      <PageHeader
        kicker={`Membresía · ${membresia.para}`}
        title={membresia.nombre}
        subtitle={`${membresia.precio} al mes`}
        intro={membresia.resumen}
        grabado={GRABADOS[membresia.slug] ?? 'brujula'}
      >
        <Boton href={whatsappLink(mensaje)}>Quiero {membresia.nombre}</Boton>
        <Boton to={`${CONTACTO_ROUTE.to}?tema=${encodeURIComponent(`Membresía ${membresia.nombre}`)}`} variante="claro">
          Escribir por el formulario
        </Boton>
      </PageHeader>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Cada mes" title="Qué incluye." />
          <ul ref={incluye.ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {membresia.incluye.map((item, index) => (
              <AsuntoCard key={item} texto={item} visible={incluye.visible} delay={index * 80} />
            ))}
          </ul>
        </div>
      </section>

      {membresia.unidades && (
        <section className="relative bg-arena py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              kicker="Unidades jurídicas"
              title="Cómo se usan las ocho unidades."
              subtitle="Usted decide en qué gastarlas cada mes."
            />
            <ul ref={unidades.ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {membresia.unidades.map(({ unidades: cantidad, servicio }, index) => (
                <li
                  key={servicio}
                  className={`rounded-2xl bg-noche p-7 text-papel shadow-lg ring-1 ring-papel/5 hover:ring-dorado/70 ${entrada(unidades.visible)}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <p className="font-serif text-5xl font-semibold text-dorado">{cantidad}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.25em] text-papel/60">
                    {cantidad === 1 ? 'unidad' : 'unidades'}
                  </p>
                  <p className="mt-5 font-serif text-lg font-semibold leading-snug">{servicio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={`relative py-24 ${membresia.unidades ? 'bg-papel' : 'bg-arena'}`}>
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading kicker="Útil para" title="Asuntos en los que más se usa." />
          <ul ref={util.ref} className="flex flex-wrap justify-center gap-4">
            {membresia.utilPara.map((item, index) => (
              <li
                key={item}
                className={`rounded-2xl border-t-4 border-dorado bg-papel px-7 py-5 font-serif text-lg font-semibold shadow-sm ring-1 ring-noche/5 hover:ring-dorado ${entrada(util.visible)}`}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative bg-noche py-28">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading dark kicker="Membresías BG" title="Las otras dos membresías." />
          <div ref={otras.ref} className="grid items-stretch gap-10 md:grid-cols-2 md:gap-7">
            {MEMBRESIAS.filter((otra) => otra.slug !== membresia.slug).map((otra, index) => (
              <PlanCard key={otra.slug} membresia={otra} visible={otras.visible} delay={index * 120} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner title={`¿Le interesa ${membresia.nombre}?`} text="Escríbanos y le contamos cómo empezar." mensaje={mensaje} />
    </>
  );
}
