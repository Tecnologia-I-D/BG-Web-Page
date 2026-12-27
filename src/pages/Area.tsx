import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import AsuntoCard from '../components/ui/AsuntoCard';
import Boton from '../components/ui/Boton';
import CTABanner from '../components/ui/CTABanner';
import NotFound from './NotFound';
import { SchemaArea } from '../components/seo/Schema';
import { AREAS, findArea } from '../data/areas';
import { findAbogado } from '../data/equipo';
import { CONTACTO_ROUTE, whatsappLink } from '../data/firma';
import { useReveal } from '../hooks/useReveal';

/** Página de un área: qué cubre, sus asuntos en tarjetas, quién la lleva y las otras áreas. */
export default function AreaPage() {
  const { slug } = useParams();
  const area = findArea(slug);
  const asuntos = useReveal<HTMLUListElement>(0.05);
  const otras = useReveal<HTMLDivElement>(0.05);

  if (!area) return <NotFound />;

  const abogado = findAbogado(area.lidera);
  const mensaje = `Hola, quiero consultar un asunto de ${area.nombre}.`;

  return (
    <>
      <SchemaArea area={area} />
      <PageHeader kicker="Área de práctica" title={area.nombre} subtitle={area.resumen} intro={area.intro} grabado={area.grabado}>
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

      {abogado && (
        <section className="relative bg-arena py-24">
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
                <Link to="/equipo" className="group mt-7 inline-flex items-center gap-1.5 font-bold text-dorado">
                  Conocer al equipo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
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
