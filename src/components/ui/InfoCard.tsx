import type { ReactNode } from 'react';
import { seguirLuz } from '../../lib/luz';

interface InfoCardProps {
  icono?: ReactNode;
  /** Etiqueta corta sobre el título (p. ej. el paso «01»). */
  etiqueta?: string;
  titulo: string;
  children?: ReactNode;
  visible?: boolean;
  delay?: number;
  /** 'clara' sobre papel o arena; 'pilar' con filete dorado arriba; 'oscura' en azul noche. */
  variante?: 'clara' | 'pilar' | 'oscura';
}

const VARIANTES = {
  clara: 'border border-noche/10 bg-papel shadow-sm',
  pilar: 'border-t-4 border-dorado bg-papel shadow-sm',
  oscura: 'oscura bg-noche text-papel shadow-lg ring-1 ring-papel/5',
} as const;

/** Tarjeta informativa base: icono o etiqueta, título y texto. Se levanta y se ilumina al pasar el cursor. */
export default function InfoCard({ icono, etiqueta, titulo, children, visible = true, delay = 0, variante = 'clara' }: InfoCardProps) {
  const oscura = variante === 'oscura';
  return (
    <div
      className={`h-full transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <article onMouseMove={seguirLuz} className={`luz tarjeta-viva group relative h-full rounded-2xl p-8 ${VARIANTES[variante]}`}>
        {icono && (
          <div
            className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 group-hover:bg-dorado group-hover:text-noche ${
              oscura ? 'bg-dorado/15 text-dorado' : 'bg-dorado/25 text-bronce'
            }`}
          >
            {icono}
          </div>
        )}
        {etiqueta && <p className={`mb-3 font-serif text-3xl font-semibold ${oscura ? 'text-dorado' : 'text-bronce'}`}>{etiqueta}</p>}
        <h3 className="text-xl">{titulo}</h3>
        {children && <div className={`mt-3 leading-relaxed ${oscura ? 'text-papel/70' : 'text-noche/75'}`}>{children}</div>}
      </article>
    </div>
  );
}
