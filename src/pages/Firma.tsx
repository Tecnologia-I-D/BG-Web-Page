import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { Migas } from '../components/seo/Schema';
import SectionHeading from '../components/ui/SectionHeading';
import InfoCard from '../components/ui/InfoCard';
import Icono from '../components/ui/Iconos';
import CTABanner from '../components/ui/CTABanner';
import { PARA_QUIEN, PROCESO, RESPALDO } from '../data/firma';
import { useReveal } from '../hooks/useReveal';

const PRESENCIA = [
  { lugar: 'Bogotá', texto: 'Atención presencial.' },
  { lugar: 'Neiva', texto: 'Atención presencial.' },
  { lugar: 'Toda Colombia', texto: 'Atención a distancia, también para colombianos en el exterior.' },
];

export default function Firma() {
  const respaldo = useReveal<HTMLDivElement>(0.1);
  const quien = useReveal<HTMLDivElement>(0.1);
  const proceso = useReveal<HTMLDivElement>(0.1);
  const presencia = useReveal<HTMLDivElement>(0.1);

  return (
    <>
      <Migas items={[{ nombre: 'La firma', path: '/firma' }]} />
      <PageHeader
        kicker="La firma"
        title="Lealtad y contundencia"
        intro="Bonilla González Abogados asesora y representa a personas, familias y empresas, con presencia en Bogotá y Neiva y atención en toda Colombia."
        grabado="tribunal"
      />

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-bronce">Quiénes somos</p>
              <h2 className="text-balance text-3xl tracking-tight md:text-[2.6rem] md:leading-[1.1]">
                Dos socios, seis áreas y un mismo criterio.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-noche/75">
                La firma la fundaron Kevin Bonilla y Martín González, abogados de la Universidad de los Andes. Entre
                los dos cubren seis áreas del derecho y atienden personalmente cada asunto.
              </p>
              <Link to="/equipo" className="group mt-6 inline-flex items-center gap-1.5 font-bold text-bronce">
                Conocer al equipo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-noche/10">
              <img
                src="/img/firma-acuerdo-1536.webp"
                srcSet="/img/firma-acuerdo-768.webp 768w, /img/firma-acuerdo-1536.webp 1536w"
                sizes="(min-width: 1024px) 540px, 92vw"
                width={1536}
                height={1024}
                loading="lazy"
                alt="Los dos socios de la firma se dan la mano."
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div ref={respaldo.ref} className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RESPALDO.map(({ icono, titulo, texto }, index) => (
              <InfoCard key={titulo} icono={<Icono nombre={icono} />} titulo={titulo} visible={respaldo.visible} delay={index * 100}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-arena py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Para quién" title="A quién atendemos." />
          <div ref={quien.ref} className="grid gap-7 md:grid-cols-3">
            {PARA_QUIEN.map(({ icono, titulo, texto }, index) => (
              <InfoCard key={titulo} variante="oscura" icono={<Icono nombre={icono} />} titulo={titulo} visible={quien.visible} delay={index * 120}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Cómo trabajamos" title="Tres pasos, siempre los mismos." />
          <div ref={proceso.ref} className="grid gap-7 md:grid-cols-3">
            {PROCESO.map(({ paso, titulo, texto }, index) => (
              <InfoCard key={paso} variante="pilar" etiqueta={paso} titulo={titulo} visible={proceso.visible} delay={index * 120}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-noche py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading dark kicker="Presencia" title="Dónde lo atendemos." />
          <div ref={presencia.ref} className="grid gap-7 md:grid-cols-3">
            {PRESENCIA.map(({ lugar, texto }, index) => (
              <article
                key={lugar}
                className={`rounded-2xl bg-noche-soft p-8 text-papel ring-1 ring-papel/10 hover:ring-dorado/70 transition-all duration-700 ease-out motion-reduce:transition-none ${
                  presencia.visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <MapPin className="h-7 w-7 text-dorado" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-2xl">{lugar}</h3>
                <p className="mt-2 text-papel/70">{texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
