import PageHeader from '../components/ui/PageHeader';
import { Migas } from '../components/seo/Schema';
import SectionHeading from '../components/ui/SectionHeading';
import PlanCard from '../components/ui/PlanCard';
import InfoCard from '../components/ui/InfoCard';
import Icono from '../components/ui/Iconos';
import CTABanner from '../components/ui/CTABanner';
import { GLOSARIO_MEMBRESIAS, MEMBRESIAS } from '../data/membresias';
import { useReveal } from '../hooks/useReveal';

/** Las tres membresías: Corporativo a la izquierda, Familiar destacada al centro y Personal a la derecha. */
export default function Membresias() {
  const planes = useReveal<HTMLDivElement>(0.05);
  const glosario = useReveal<HTMLDivElement>(0.1);

  return (
    <>
      <Migas items={[{ nombre: 'Membresías', path: '/membresias' }]} />
      <PageHeader
        kicker="Membresías BG"
        title="Consulte antes de decidir"
        subtitle="Tres planes mensuales"
        intro="Cada membresía responde a un destinatario distinto: su empresa, su hogar o usted."
        grabado="brujula"
      />

      <section className="relative bg-noche pb-28 pt-6">
        <div className="mx-auto max-w-6xl px-6">
          <div ref={planes.ref} className="grid items-stretch gap-10 lg:grid-cols-3 lg:gap-7">
            {MEMBRESIAS.map((membresia, index) => (
              <PlanCard key={membresia.slug} membresia={membresia} visible={planes.visible} delay={index * 120} />
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-papel/70">
            Los valores son mensuales. Las tres membresías no son niveles de protección: cada una responde a un
            destinatario distinto.
          </p>
        </div>
      </section>

      <section className="relative bg-arena py-24">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading kicker="Cómo funcionan" title="Qué es cada cosa." subtitle="Los términos que usan las tres membresías." />
          <div ref={glosario.ref} className="grid gap-7 md:grid-cols-2">
            {GLOSARIO_MEMBRESIAS.map(({ icono, titulo, texto }, index) => (
              <InfoCard key={titulo} icono={<Icono nombre={icono} />} titulo={titulo} visible={glosario.visible} delay={index * 100}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="¿Cuál le conviene?"
        text="Cuéntenos para quién es y le decimos cuál membresía se ajusta."
        mensaje="Hola, quiero saber cuál membresía BG me conviene."
      />
    </>
  );
}
