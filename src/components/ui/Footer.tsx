import { Link } from 'react-router-dom';
import Logo from './Logo';
import RedIcon, { type Red } from './RedIcon';
import { CONTACTO_ROUTE, FIRMA, LEGAL_FIRMA, NAV, SEDES } from '../../data/firma';
import { CENTRO, POLITICA_PATH } from '../../data/legal';
import { privacidad } from '../../lib/privacidad';
import { ARTICULOS, BLOG_PATH } from '../../lib/blog';

const REDES: { red: Red; nombre: string; href: string }[] = [
  { red: 'instagram', nombre: 'Instagram', href: FIRMA.instagram },
  { red: 'facebook', nombre: 'Facebook', href: FIRMA.facebook },
  { red: 'tiktok', nombre: 'TikTok', href: FIRMA.tiktok },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [...NAV, { to: '/situaciones', label: 'Situaciones' }, ...(ARTICULOS.length > 0 ? [{ to: BLOG_PATH, label: 'Blog' }] : []), CONTACTO_ROUTE];

  return (
    <footer className="relative bg-noche py-14 text-papel">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        <div>
          <Logo to="/" />
          <p className="mt-5 font-serif text-lg text-dorado">{FIRMA.lema}.</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-papel/70">
            Firma de abogados con presencia en Bogotá y Neiva y atención en toda Colombia.
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold">
            {REDES.map(({ red, nombre, href }) => (
              <li key={red}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-papel/70 transition-colors hover:text-dorado"
                >
                  <RedIcon red={red} className="h-[18px] w-[18px]" />
                  {nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Pie de página">
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-papel/70">Navegación</h3>
          <ul className="mt-4 space-y-2.5">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-sm text-papel/75 transition-colors hover:text-dorado">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-papel/70">Contacto</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-papel/75">
            <li>
              <a href={`mailto:${FIRMA.correo}`} className="break-all transition-colors hover:text-dorado">
                {FIRMA.correo}
              </a>
            </li>
            <li>
              <a href={FIRMA.telefonoHref} className="transition-colors hover:text-dorado">
                {FIRMA.telefono}
              </a>
            </li>
            {SEDES.map((sede) => (
              <li key={sede.ciudad}>
                {sede.direccion}, {sede.ciudad}
              </li>
            ))}
            <li>{LEGAL_FIRMA.horario}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-papel/10 px-6 pt-6">
        <div className="flex flex-col items-start justify-between gap-3 text-sm text-papel/70 sm:flex-row sm:items-center">
          {/* el año sale del build en el HTML prerenderizado: puede diferir del del navegador sin ser un error */}
          <p suppressHydrationWarning>© {year} Bonilla González Abogados</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to={POLITICA_PATH} className="transition-colors hover:text-dorado">
              Política de datos
            </Link>
            <button type="button" onClick={() => privacidad.abrir()} className="transition-colors hover:text-dorado">
              {CENTRO.titulo}
            </button>
          </p>
          <p>
            Sitio desarrollado por{' '}
            <a
              href="https://web.axenorcorporations.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-papel/80 transition-colors hover:text-dorado"
            >
              Axenor Corporations
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
