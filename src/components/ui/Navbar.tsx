import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CONTACTO_ROUTE, NAV } from '../../data/firma';
import Logo from './Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { key: locationKey } = useLocation();

  // Layout no se desmonta al navegar: el menú se cierra con cualquier navegación.
  useEffect(() => {
    setOpen(false);
  }, [locationKey]);

  // Con el menú abierto: Escape lo cierra y devuelve el foco al botón, y un
  // clic o toque fuera de la barra también lo cierra.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setOpen(false);
      const active = document.activeElement;
      if (!active || active === document.body || headerRef.current?.contains(active)) {
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const closeOnLinkClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  };

  // Cada enlace es una pastilla: la página activa queda marcada con un fondo suave además del color.
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold uppercase tracking-wider transition-colors hover:bg-papel/10 hover:text-dorado ${
      isActive ? 'bg-papel/10 text-dorado' : 'text-papel/80'
    }`;

  return (
    // Barra flotante con las esquinas de las tarjetas, como la de la web de Axenor.
    <header
      ref={headerRef}
      onClick={closeOnLinkClick}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      <div className="pointer-events-auto mx-auto max-w-6xl overflow-hidden rounded-2xl bg-noche/95 shadow-lg shadow-black/25 ring-1 ring-dorado/25 backdrop-blur">
        <nav className="flex h-16 items-center justify-between pl-5 pr-3 xl:pl-6 xl:pr-4" aria-label="Principal">
          <Logo to="/" />

          <div className="hidden items-center gap-4 lg:flex">
            <ul className="flex items-center gap-1">
              {NAV.map(({ to, label }) => (
                <li key={to}>
                  <NavLink to={to} className={linkClass}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to={CONTACTO_ROUTE.to}
              className="rounded-lg bg-dorado px-4 py-2 text-sm font-bold uppercase tracking-wider text-noche transition hover:bg-dorado/90"
            >
              {CONTACTO_ROUTE.label}
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="rounded-lg p-2 text-papel transition-colors hover:bg-papel/10 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Cerrar el menú' : 'Abrir el menú'}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </nav>

        <div
          id="mobile-nav"
          hidden={!open}
          className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-t border-papel/10 px-3.5 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
            <li className="mt-3 px-3">
              <Link
                to={CONTACTO_ROUTE.to}
                className="inline-block rounded-lg bg-dorado px-4 py-2 text-sm font-bold uppercase tracking-wider text-noche"
              >
                {CONTACTO_ROUTE.label}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
