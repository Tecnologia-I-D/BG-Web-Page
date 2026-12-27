import PageHeader from '../components/ui/PageHeader';
import { Migas } from '../components/seo/Schema';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import InfoCard from '../components/ui/InfoCard';
import Icono from '../components/ui/Iconos';
import CTABanner from '../components/ui/CTABanner';
import { AREAS } from '../data/areas';
import { PARA_QUIEN } from '../data/firma';
import { useReveal } from '../hooks/useReveal';

/** Índice de áreas: una tarjeta por área. El detalle vive en la página de cada una (Area.tsx). */
export default function Areas() {
  const areas = useReveal<HTMLDivElement>(0.05);
  const quien = useReveal<HTMLDivElement>(0.1);

  return (
    <>
      <Migas items={[{ nombre: 'Áreas de práctica', path: '/areas' }]} />
      <PageHeader
        kicker="Bonilla González Abogados"
        title="Áreas de práctica"
        subtitle="Seis áreas del derecho"
        intro="Elija el área de su asunto y vea en qué lo acompañamos y quién la lleva."
        grabado="balanza"
      />

      <section className="relative bg-arena py-24">
        <div ref={areas.ref} className="mx-auto grid max-w-6xl gap-7 px-6 md:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area, index) => (
            <AreaCard key={area.slug} area={area} numero={index + 1} visible={areas.visible} delay={index * 100} />
          ))}
        </div>
      </section>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Para quién" title="A quién atendemos." />
          <div ref={quien.ref} className="grid gap-7 md:grid-cols-3">
            {PARA_QUIEN.map(({ icono, titulo, texto }, index) => (
              <InfoCard key={titulo} icono={<Icono nombre={icono} />} titulo={titulo} visible={quien.visible} delay={index * 120}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
