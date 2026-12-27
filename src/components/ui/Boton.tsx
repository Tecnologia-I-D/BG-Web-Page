import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3 text-center font-bold transition duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0';

const VARIANTES = {
  /** Acción principal: relleno dorado con texto noche (6,9:1). */
  primario: 'bg-dorado text-noche shadow-lg shadow-dorado/20 hover:bg-dorado/90',
  /** Secundaria sobre fondo oscuro. */
  claro: 'border-2 border-papel/30 text-papel hover:border-dorado hover:text-dorado',
  /** Secundaria sobre fondo claro. */
  oscuro: 'border-2 border-noche text-noche hover:border-bronce hover:text-bronce',
  /** Principal dentro de una tarjeta clara. */
  noche: 'bg-noche text-papel shadow-lg shadow-noche/20 hover:bg-noche-soft',
} as const;

interface BotonProps {
  children: ReactNode;
  /** Ruta interna. */
  to?: string;
  /** Enlace externo (WhatsApp, correo): abre en otra pestaña. */
  href?: string;
  variante?: keyof typeof VARIANTES;
  className?: string;
}

export default function Boton({ children, to, href, variante = 'primario', className = '' }: BotonProps) {
  const classes = `${BASE} ${VARIANTES[variante]} ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? '/'} className={classes}>
      {children}
    </Link>
  );
}
