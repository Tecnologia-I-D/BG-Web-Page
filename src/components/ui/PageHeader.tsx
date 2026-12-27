import type { ReactNode } from 'react';
import Grabado, { type GrabadoId } from './Grabado';

interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  intro?: string;
  /** Grabado animado a la derecha (en celular, de fondo). */
  grabado?: GrabadoId;
  children?: ReactNode;
}

/** Cabecera de subpágina: banda azul noche con el título y el grabado del tema. */
export default function PageHeader({ kicker, title, subtitle, intro, grabado, children }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-noche px-6 pb-20 pt-36 text-papel md:pb-24 md:pt-44">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative z-10 text-center lg:text-left">
          <span className="mx-auto mb-5 block h-1 w-12 rounded-full bg-dorado lg:mx-0" aria-hidden="true" />
          {kicker && <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-dorado">{kicker}</p>}
          <h1 className="text-balance text-4xl tracking-tight md:text-6xl md:leading-[1.05]">{title}</h1>
          {subtitle && <p className="mt-4 font-serif text-xl text-dorado md:text-2xl">{subtitle}</p>}
          {intro && <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-papel/75 lg:mx-0">{intro}</p>}
          {children && <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">{children}</div>}
        </div>
        {grabado && (
          <Grabado
            id={grabado}
            entrada
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 text-dorado/10 lg:static lg:ml-auto lg:h-80 lg:w-80 lg:translate-x-0 lg:translate-y-0 lg:text-dorado/80"
          />
        )}
      </div>
    </div>
  );
}
