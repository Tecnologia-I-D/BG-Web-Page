import Boton from './Boton';
import { CONTACTO_ROUTE } from '../../data/firma';

/**
 * Portada: la foto de los dos socios va de fondo, a todo el ancho (como el fondo
 * animado de la web de Axenor), con un acercamiento muy lento. En celular la
 * foto va arriba y el texto debajo, para que se vean los dos.
 */
export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-noche text-papel">
      <div className="relative overflow-hidden pt-20 lg:absolute lg:inset-0 lg:-z-10 lg:pt-0">
        <img
          src="/img/hero-socios-1536.webp"
          srcSet="/img/hero-socios-768.webp 768w, /img/hero-socios-1536.webp 1536w"
          sizes="100vw"
          width={1536}
          height={1024}
          fetchPriority="high"
          alt="Los dos socios fundadores de Bonilla González Abogados, de pie, en traje oscuro."
          className="aspect-[4/3] w-full animate-acercar object-cover motion-reduce:animate-none lg:aspect-auto lg:h-full"
          style={{ objectPosition: '50% 20%', transformOrigin: '50% 30%' }}
        />
        {/* Velo para leer el texto: más denso abajo, las caras quedan limpias. */}
        <div className="absolute inset-0 bg-gradient-to-t from-noche via-noche/10 to-transparent lg:via-noche/45 lg:to-noche/25" aria-hidden="true" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-6 pb-16 pt-6 lg:h-[100svh] lg:max-h-[62rem] lg:min-h-[46rem] lg:pb-20 lg:pt-40">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-dorado">Firma de abogados · Bogotá · Neiva</p>
        <div className="grid items-end gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <h1 className="text-[3.25rem] leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            Lealtad y <span className="text-dorado">contundencia.</span>
          </h1>
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-papel/85">
              Asesoramos y representamos a personas, familias y empresas en seis áreas del derecho, con atención
              directa de quien lidera cada área.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Boton to={CONTACTO_ROUTE.to}>{CONTACTO_ROUTE.label}</Boton>
              <Boton to="/areas" variante="claro">
                Ver áreas de práctica
              </Boton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
