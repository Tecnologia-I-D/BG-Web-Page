import { Link } from 'react-router-dom';
import Hero from '../components/ui/Hero';
import SectionHeading from '../components/ui/SectionHeading';
import AreaCard from '../components/ui/AreaCard';
import PlanCard from '../components/ui/PlanCard';
import InfoCard from '../components/ui/InfoCard';
import TeamCard, { claseDeTarjeta } from '../components/ui/TeamCard';
import Clientes from '../components/ui/Clientes';
import CTABanner from '../components/ui/CTABanner';
import Boton from '../components/ui/Boton';
import Grabado from '../components/ui/Grabado';
import { AREAS } from '../data/areas';
import { MEMBRESIAS } from '../data/membresias';
import { EQUIPO } from '../data/equipo';
import { PROCESO } from '../data/firma';
import { SITUACIONES } from '../data/situaciones';
import { SITUACIONES_PATH, situacionPath } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';
import { ARTICULOS, BLOG_PATH, articuloPath } from '../lib/blog';

export default function Home() {
  const areas = useReveal<HTMLDivElement>(0.08);
  const planes = useReveal<HTMLDivElement>(0.08);
  const proceso = useReveal<HTMLDivElement>(0.1);
  const equipo = useReveal<HTMLDivElement>(0.1);

  return (
    <>
      <Hero />

      {/* Áreas: tarjetas que enlazan a la página de cada una */}
      <section id="areas" className="relative scroll-mt-20 bg-arena py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            kicker="Áreas de práctica"
            title="Seis áreas del derecho. Elija la suya."
            subtitle="Cada área tiene su página, con los asuntos que atendemos y quién la lleva."
          />
          <div ref={areas.ref} className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((area, index) => (
              <AreaCard key={area.slug} area={area} numero={index + 1} visible={areas.visible} delay={index * 100} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Boton to="/areas" variante="oscuro">
              Ver todas las áreas
            </Boton>
          </div>
        </div>
      </section>

      {/* Situaciones: la persona encuentra su caso y pasa al área que lo atiende */}
      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Situaciones frecuentes" title="¿Qué le está pasando?" subtitle="Encuentre su caso y vea qué conviene hacer primero." />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SITUACIONES.slice(0, 6).map((situacion) => (
              <li key={situacion.slug}>
                <Link to={situacionPath(situacion.slug)} className="tarjeta-viva group flex h-full flex-col rounded-2xl border border-noche/10 bg-arena/60 p-6 shadow-sm">
                  <span className="block h-1 w-10 rounded-full bg-dorado transition-all duration-300 group-hover:w-16 motion-reduce:transition-none" aria-hidden="true" />
                  <span className="mt-4 font-serif text-lg font-semibold leading-snug">{situacion.titulo}</span>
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

      {/* Membresías: Corporativo, Familiar destacada al centro y Personal */}
      <section className="relative overflow-hidden bg-noche py-28">
        <Grabado id="brujula" className="pointer-events-none absolute -right-24 -top-16 hidden h-96 w-96 text-dorado/10 lg:block" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeading
            dark
            kicker="Membresías BG"
            title="Una membresía para consultar antes de decidir."
            subtitle="Tres planes mensuales, según para quién son: su empresa, su hogar o usted."
          />
          <div ref={planes.ref} className="grid items-stretch gap-10 lg:grid-cols-3 lg:gap-7">
            {MEMBRESIAS.map((membresia, index) => (
              <PlanCard key={membresia.slug} membresia={membresia} visible={planes.visible} delay={index * 120} />
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm text-papel/70">
            Los valores son mensuales. Las tres membresías no son niveles de protección: cada una responde a un
            destinatario distinto.{' '}
            <Link to="/membresias" className="font-bold text-dorado underline decoration-dorado/50 decoration-2 underline-offset-4 transition-colors hover:decoration-dorado">
              Vea cómo funcionan
            </Link>
            .
          </p>
        </div>
      </section>

      {/* La firma: cómo trabaja */}
      <section className="relative bg-papel py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-noche/10">
              <img
                src="/img/firma-pasillo-1536.webp"
                srcSet="/img/firma-pasillo-768.webp 768w, /img/firma-pasillo-1536.webp 1536w"
                sizes="(min-width: 1024px) 540px, 92vw"
                width={1536}
                height={1024}
                loading="lazy"
                alt="Los dos socios de la firma en el pasillo de la oficina."
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <span className="mb-5 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-bronce">La firma</p>
              <h2 className="text-balance text-3xl tracking-tight md:text-[2.6rem] md:leading-[1.1]">
                Una firma que atiende de forma directa.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-noche/75">
                Bonilla González Abogados tiene presencia en Bogotá y Neiva y atiende asuntos en toda Colombia. Cada
                caso lo lleva quien lidera el área, de principio a fin.
              </p>
              <Link to="/firma" className="trazo mt-6 inline-block font-bold text-bronce">
                Conocer la firma
              </Link>
            </div>
          </div>
          <div ref={proceso.ref} className="mt-16 grid gap-7 md:grid-cols-3">
            {PROCESO.map(({ paso, titulo, texto }, index) => (
              <InfoCard key={paso} variante="pilar" etiqueta={paso} titulo={titulo} visible={proceso.visible} delay={index * 120}>
                {texto}
              </InfoCard>
            ))}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="relative bg-arena py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading kicker="Equipo" title="Quién lo atiende." subtitle="Quien lidera el área lleva su caso directamente." />
          <div ref={equipo.ref} className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2 lg:max-w-none lg:grid-cols-3">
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
          <div className="mt-12 text-center">
            <Boton to="/equipo" variante="oscuro">
              Conocer al equipo
            </Boton>
          </div>
        </div>
      </section>

      {/* Blog: los tres artículos más recientes (solo cuando hay publicados) */}
      {ARTICULOS.length > 0 && (
        <section className="relative bg-papel py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading kicker="Blog" title="Para decidir informado." subtitle="Las dudas que más recibimos, explicadas sin rodeos." />
            <ul className="grid gap-6 md:grid-cols-3">
              {ARTICULOS.slice(0, 3).map((articulo) => (
                <li key={articulo.slug}>
                  <Link to={articuloPath(articulo.slug)} className="tarjeta-viva group flex h-full flex-col rounded-2xl border border-noche/10 bg-arena/60 p-7 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">{articulo.etiqueta}</span>
                    <span className="mt-3 font-serif text-xl font-semibold leading-snug">{articulo.titulo}</span>
                    <span className="mt-auto pt-6">
                      <span className="trazo inline-block text-sm font-bold text-bronce">Leer el artículo</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <Boton to={BLOG_PATH} variante="oscuro">
                Ver el blog
              </Boton>
            </div>
          </div>
        </section>
      )}

      <Clientes />
      <CTABanner />
    </>
  );
}
