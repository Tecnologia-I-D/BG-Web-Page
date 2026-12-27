import { Link } from 'react-router-dom';
import InstagramIcon from './InstagramIcon';
import Logo from './Logo';
import { CONTACTO_ROUTE, FIRMA, NAV } from '../../data/firma';

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [...NAV, CONTACTO_ROUTE];

  return (
    <footer className="relative bg-noche py-14 text-papel">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        <div>
          <Logo to="/" />
          <p className="mt-5 font-serif text-lg text-dorado">{FIRMA.lema}.</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-papel/70">
            Firma de abogados con presencia en Bogotá y Neiva y atención en toda Colombia.
          </p>
          <div className="mt-5 flex items-center gap-4 text-sm font-bold">
            <a
              href={FIRMA.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-papel/70 transition-colors hover:text-dorado"
            >
              <InstagramIcon className="h-5 w-5" />
              Instagram
            </a>
            <a
              href={FIRMA.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-papel/70 transition-colors hover:text-dorado"
            >
              Facebook
            </a>
            <a
              href={FIRMA.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="text-papel/70 transition-colors hover:text-dorado"
            >
              TikTok
            </a>
          </div>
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
            <li>{FIRMA.ciudades}, Colombia</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-papel/10 px-6 pt-6">
        <div className="flex flex-col items-start justify-between gap-3 text-sm text-papel/70 sm:flex-row sm:items-center">
          {/* el año sale del build en el HTML prerenderizado: puede diferir del del navegador sin ser un error */}
          <p suppressHydrationWarning>© {year} Bonilla González Abogados</p>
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
