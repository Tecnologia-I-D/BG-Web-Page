import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import type { Abogado } from '../../data/equipo';
import { AREAS } from '../../data/areas';
import { areaPath } from '../../lib/routes';

interface TeamCardProps {
  abogado: Abogado;
  visible: boolean;
  delay: number;
  /** Clases extra para colocar la tarjeta en la cuadrícula. */
  className?: string;
}

/**
 * En la cuadrícula de dos columnas (tabletas), una última tarjeta que queda sola
 * se centra en vez de irse a la izquierda.
 */
export function claseDeTarjeta(index: number, total: number): string {
  const quedaSola = total % 2 === 1 && index === total - 1;
  return quedaSola ? 'md:max-lg:col-span-2 md:max-lg:mx-auto md:max-lg:w-[calc(50%-1rem)]' : '';
}

/**
 * Tarjeta de equipo. Al pasar el cursor «se enciende»: la foto pasa de blanco
 * y negro a color, se acerca un poco y el borde se vuelve dorado (el efecto de
 * la página de equipo de Luxury Smile). Un clic o toque en cualquier parte
 * de la tarjeta la voltea para leer el perfil, y otro la devuelve. En pantallas táctiles la foto va siempre en color.
 * Las dos caras viven en el DOM; la que no se ve queda inerte.
 */
export default function TeamCard({ abogado, visible, delay, className = '' }: TeamCardProps) {
  const [flipped, setFlipped] = useState(false);
  const areas = AREAS.filter((area) => area.lidera === abogado.slug);

  return (
    <div
      className={`group perspective aspect-[4/5] transition-all duration-700 ease-out motion-reduce:transition-none ${className} ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className={`flip-inner h-full w-full cursor-pointer ${flipped ? 'is-flipped' : ''}`}
        onClick={(event) => {
          // Un clic o toque en cualquier parte voltea la tarjeta; los enlaces a las áreas navegan.
          if ((event.target as Element).closest('a')) return;
          setFlipped((value) => !value);
        }}
      >
        {/* Cara frontal */}
        <div
          inert={flipped}
          className="flip-face absolute inset-0 overflow-hidden rounded-2xl bg-noche shadow-lg ring-1 ring-dorado/25 transition-all duration-500 group-hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7),0_0_60px_-12px_rgba(194,160,99,0.45)] group-hover:ring-2 group-hover:ring-dorado"
        >
          {abogado.foto ? (
            <img
              src={abogado.foto.src}
              srcSet={`${abogado.foto.small} 450w, ${abogado.foto.src} 900w`}
              sizes="(min-width: 768px) 420px, 92vw"
              width={900}
              height={1125}
              loading="lazy"
              decoding="async"
              alt={`Retrato de ${abogado.nombre}`}
              className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-[1.04] group-hover:grayscale-0 motion-reduce:transition-none [@media(hover:none)]:grayscale-0"
              style={{ objectPosition: `${abogado.foto.focusX}% 0%` }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-noche-soft">
              <span className="font-serif text-6xl font-semibold tracking-widest text-dorado">{abogado.iniciales}</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noche via-noche/60 to-transparent" aria-hidden="true" />
          {/* Sin onClick propio: el clic sube al contenedor, que es quien voltea. Sirve de control para el teclado. */}
          <button
            type="button"
            aria-label={`Ver el perfil de ${abogado.nombre}`}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-papel/40 bg-noche/40 text-papel backdrop-blur-sm transition-colors hover:bg-dorado hover:text-noche group-hover:border-dorado group-hover:text-dorado"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-7 text-left">
            <h3 className="text-pretty text-2xl leading-snug text-papel">{abogado.nombre}</h3>
            <p className="mt-1 text-sm font-bold uppercase tracking-wider text-dorado">{abogado.cargo}</p>
          </div>
        </div>

        {/* Cara posterior */}
        <div
          inert={!flipped}
          className="flip-back flip-face flex flex-col rounded-2xl bg-noche p-8 text-left text-papel shadow-lg ring-2 ring-dorado"
        >
          <button
            type="button"
            aria-label="Volver a la foto"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-papel/40 text-papel transition-colors hover:bg-dorado hover:text-noche"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="pr-12 font-serif text-xl font-semibold">{abogado.nombre}</p>
          <p className="mt-1 text-sm font-bold uppercase tracking-wider text-dorado">{abogado.cargo}</p>
          <p className="mt-5 leading-relaxed text-papel/80">{abogado.bio}</p>
          {areas.length > 0 && (
            <div className="mt-auto pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-papel/60">Áreas a su cargo</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      to={areaPath(area.slug)}
                      className="inline-block rounded-full border border-dorado/50 px-3 py-1 text-sm text-papel transition hover:bg-dorado hover:text-noche"
                    >
                      {area.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
