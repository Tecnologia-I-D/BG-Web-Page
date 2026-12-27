import type { CSSProperties } from 'react';
import { useReveal } from '../../hooks/useReveal';

/**
 * Grabados de la firma: ilustraciones al estilo de un grabado en cobre,
 * generadas con IA (Gemini) y guardadas como máscara en /grabados/<id>.webp.
 * El color lo pone el texto (`text-dorado`, `text-noche`…) y cada objeto tiene
 * su propio movimiento. Son decorativas: nunca representan a personas ni a la firma.
 */
export type GrabadoId =
  | 'balanza'
  | 'mazo'
  | 'tribunal'
  | 'contrato'
  | 'arbol'
  | 'llave'
  | 'pluma'
  | 'brujula'
  | 'libros'
  | 'columna';

/** Animación de cada objeto y el punto sobre el que gira. */
const MOVIMIENTO: Record<GrabadoId, { clase: string; origen?: string }> = {
  balanza: { clase: 'animate-balanceo' },
  mazo: { clase: 'animate-golpe', origen: '10% 92%' },
  tribunal: { clase: 'animate-flotar' },
  contrato: { clase: 'animate-flotar' },
  arbol: { clase: 'animate-mecer', origen: '50% 92%' },
  llave: { clase: 'animate-llave', origen: '50% 50%' },
  pluma: { clase: 'animate-escribir' },
  brujula: { clase: 'animate-brujula', origen: '50% 50%' },
  libros: { clase: 'animate-flotar' },
  columna: { clase: 'animate-flotar' },
};

/**
 * La balanza se parte en dos capas de la misma imagen: la columna con su base
 * queda quieta y los brazos con los platillos oscilan sobre el fiel.
 * Medidas en % de la imagen (ver scripts/grabados.py, que las imprime).
 */
export const BALANZA = { izq: 45, der: 55, base: 81, baseIzq: 30, baseDer: 70, fiel: '50% 27%' };

const mascara = (id: GrabadoId): CSSProperties =>
  ({ '--grabado': `url(/grabados/${id}.webp)` }) as CSSProperties;

interface GrabadoProps {
  id: GrabadoId;
  /** Tamaño, posición y color (p. ej. "h-40 w-40 text-dorado"). */
  className?: string;
  /** true: se mueve siempre. 'hover': solo cuando se pasa por el `group` que lo contiene. false: quieto. */
  animado?: boolean | 'hover';
  /** Se descubre «a tinta» al entrar en pantalla. */
  entrada?: boolean;
}

export default function Grabado({ id, className = '', animado = true, entrada = false }: GrabadoProps) {
  const { ref, visible } = useReveal<HTMLSpanElement>(0.2);
  const { clase, origen } = MOVIMIENTO[id];
  const movimiento =
    animado === false
      ? ''
      : animado === 'hover'
        ? `${clase} [animation-play-state:paused] group-hover:[animation-play-state:running] group-focus-visible:[animation-play-state:running]`
        : clase;
  const tinta = entrada ? `tinta ${visible ? 'is-visible' : ''}` : '';

  if (id === 'balanza') {
    const { izq, der, base, baseIzq, baseDer, fiel } = BALANZA;
    const columna = `polygon(${izq}% 0, ${der}% 0, ${der}% ${base}%, ${baseDer}% ${base}%, ${baseDer}% 100%, ${baseIzq}% 100%, ${baseIzq}% ${base}%, ${izq}% ${base}%)`;
    const brazoIzq = `polygon(0 0, ${izq}% 0, ${izq}% ${base}%, ${baseIzq}% ${base}%, ${baseIzq}% 100%, 0 100%)`;
    const brazoDer = `polygon(${der}% 0, 100% 0, 100% 100%, ${baseDer}% 100%, ${baseDer}% ${base}%, ${der}% ${base}%)`;
    return (
      <span ref={ref} aria-hidden="true" className={`grabado-anim block ${className}`}>
        <span className={`relative block h-full w-full ${tinta}`}>
          <span className="grabado absolute inset-0" style={{ ...mascara(id), clipPath: columna }} />
          <span className={`absolute inset-0 ${movimiento}`} style={{ transformOrigin: fiel }}>
            <span className="grabado absolute inset-0" style={{ ...mascara(id), clipPath: brazoIzq }} />
            <span className="grabado absolute inset-0" style={{ ...mascara(id), clipPath: brazoDer }} />
          </span>
        </span>
      </span>
    );
  }

  return (
    <span ref={ref} aria-hidden="true" className={`grabado-anim block ${className}`}>
      <span className={`block h-full w-full ${tinta}`}>
        <span
          className={`grabado h-full w-full ${movimiento}`}
          style={{ ...mascara(id), transformOrigin: origen }}
        />
      </span>
    </span>
  );
}
