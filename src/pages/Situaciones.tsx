import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';
import CTABanner from '../components/ui/CTABanner';
import { Migas } from '../components/seo/Schema';
import { SITUACIONES } from '../data/situaciones';
import { findArea } from '../data/areas';
import { situacionPath, SITUACIONES_PATH } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

/** Índice de situaciones: la persona encuentra su caso y de ahí pasa al área que lo atiende. */
export default function Situaciones() {
  const lista = useReveal<HTMLUListElement>(0.05);
  return (
    <>
      <Migas items={[{ nombre: 'Situaciones frecuentes', path: SITUACIONES_PATH }]} />
      <PageHeader
        kicker="Situaciones frecuentes"
        title="Encuentre su caso"
        subtitle="Lo que le está pasando, dicho en sus palabras."
        intro="Las situaciones que atendemos a diario, con lo que conviene hacer primero y el área de la firma que lo acompaña."
        grabado="balanza"
      />
      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <ul ref={lista.ref} className="grid gap-6 md:grid-cols-2">
            {SITUACIONES.map((situacion, index) => {
              const area = findArea(situacion.areas[0]);
              return (
                <li
                  key={situacion.slug}
                  className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
                    lista.visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <Link to={situacionPath(situacion.slug)} className="tarjeta-viva group flex h-full flex-col rounded-3xl border border-noche/10 bg-arena/60 p-8 shadow-sm">
                    {area && <p className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">{area.nombre}</p>}
                    <h2 className="mt-3 text-2xl leading-snug md:text-[1.7rem]">{situacion.titulo}</h2>
                    <p className="mt-4 leading-relaxed text-noche/70">{situacion.intro}</p>
                    <span className="mt-auto pt-7">
                      <span className="trazo inline-block font-bold text-bronce">Ver qué hacer</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CTABanner mensaje="Hola, quiero consultar un caso." />
    </>
  );
}
