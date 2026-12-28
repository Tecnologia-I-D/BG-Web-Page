import PageHeader from '../components/ui/PageHeader';
import TeamCard, { claseDeTarjeta } from '../components/ui/TeamCard';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import CTABanner from '../components/ui/CTABanner';
import { SchemaEquipo } from '../components/seo/Schema';
import { AREAS } from '../data/areas';
import { EQUIPO } from '../data/equipo';
import { useReveal } from '../hooks/useReveal';

export default function Equipo() {
  const equipo = useReveal<HTMLDivElement>(0.05);
  const areas = useReveal<HTMLDivElement>(0.05);

  return (
    <>
      <SchemaEquipo />
      <PageHeader
        kicker="Equipo"
        title="Quién lo atiende"
        intro="Su caso lo lleva directamente quien lidera el área. Pase por cada tarjeta para ver su perfil."
        grabado="columna"
      />

      <section className="relative bg-arena py-24">
        <div ref={equipo.ref} className="mx-auto grid max-w-4xl gap-8 px-6 md:grid-cols-2 lg:max-w-6xl lg:grid-cols-3">
          {EQUIPO.map((abogado, index) => (
            <TeamCard
              key={abogado.slug}
              abogado={abogado}
              visible={equipo.visible}
              delay={index * 120}
              className={claseDeTarjeta(index, EQUIPO.length)}
            />
          ))}
        </div>
      </section>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Áreas de práctica" title="En qué lo acompañan." />
          <div ref={areas.ref} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((area, index) => (
              <AreaCard key={area.slug} area={area} numero={index + 1} visible={areas.visible} delay={index * 80} compacta />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
