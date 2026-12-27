import { Link } from 'react-router-dom';

interface LogoProps {
  /** Si se pasa, el logo es un enlace. Omitir fuera del Router (p. ej. el loader). */
  to?: string;
  /** Fondo oscuro: monograma dorado y nombre en papel. Claro: todo en noche, «Abogados» en bronce. */
  onDark?: boolean;
  className?: string;
}

/**
 * Logo horizontal del manual de marca: monograma BG (archivo vectorial) y el
 * nombre compuesto con las tipografías del sitio (Source Serif 4 y Hanken Grotesk).
 */
export default function Logo({ to, onDark = true, className = '' }: LogoProps) {
  const inner = (
    <>
      <img
        src={onDark ? '/logo/bg-monograma-dorado.svg' : '/logo/bg-monograma-azul.svg'}
        alt=""
        width={34}
        height={40}
        className="h-10 w-auto"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[15px] font-semibold tracking-[0.13em] ${onDark ? 'text-papel' : 'text-noche'}`}>
          BONILLA GONZÁLEZ
        </span>
        <span className={`mt-1.5 text-[9px] font-semibold tracking-[0.46em] ${onDark ? 'text-dorado' : 'text-bronce'}`}>
          ABOGADOS
        </span>
      </span>
    </>
  );
  const classes = `inline-flex items-center gap-3 ${className}`;
  return to ? (
    <Link to={to} className={classes} aria-label="Bonilla González Abogados, inicio">
      {inner}
    </Link>
  ) : (
    <span className={classes}>{inner}</span>
  );
}
