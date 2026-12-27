import { useRef } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Grabado from './Grabado';
import type { Area } from '../../data/areas';
import { areaPath } from '../../lib/routes';
import { seguirLuz } from '../../lib/luz';

interface AreaCardProps {
  area: Area;
  numero: number;
  /** La tarjeta entró en pantalla (lo controla la grilla padre). */
  visible: boolean;
  /** Retardo en ms para la entrada escalonada. */
  delay: number;
  /** Versión corta, para «Otras áreas». */
  compacta?: boolean;
}

const MAX_TILT_X = 7;
const MAX_TILT_Y = 9;

/** Tarjeta de un área: su grabado cobra vida al pasar el cursor y toda la tarjeta lleva a su página. */
export default function AreaCard({ area, numero, visible, delay, compacta = false }: AreaCardProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: ReactMouseEvent<HTMLElement>) => {
    seguirLuz(event);
    const el = innerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transition = 'transform 80ms linear';
    el.style.transform = `perspective(900px) rotateX(${(-py * MAX_TILT_X).toFixed(2)}deg) rotateY(${(px * MAX_TILT_Y).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleLeave = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transition = 'transform 400ms ease';
    el.style.transform = '';
  };

  return (
    <div
      className={`h-full transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Link to={areaPath(area.slug)} className="group block h-full">
        <div
          ref={innerRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className={`luz relative flex h-full flex-col overflow-hidden rounded-2xl bg-noche text-papel shadow-lg ring-1 ring-papel/5 will-change-transform group-hover:shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7),0_0_50px_-12px_rgba(194,160,99,0.4)] group-hover:ring-dorado/70 ${
            compacta ? 'p-6' : 'p-8'
          }`}
        >
          <Grabado
            id={area.grabado}
            animado="hover"
            className={`pointer-events-none absolute text-dorado/30 transition-colors duration-500 group-hover:text-dorado/80 ${
              compacta ? '-right-3 -top-3 h-24 w-24' : '-right-4 -top-4 h-40 w-40'
            }`}
          />
          <span className="text-sm font-bold tracking-[0.25em] text-dorado">{String(numero).padStart(2, '0')}</span>
          <h3 className={`relative text-balance ${compacta ? 'mt-10 text-xl' : 'mt-20 text-2xl'}`}>{area.nombre}</h3>
          {!compacta && <p className="relative mt-3 flex-1 text-sm leading-relaxed text-papel/70">{area.resumen}</p>}
          <span className={`relative inline-flex items-center gap-1.5 text-sm font-bold text-dorado ${compacta ? 'mt-4' : 'mt-6'}`}>
            Ver el área
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </div>
  );
}
