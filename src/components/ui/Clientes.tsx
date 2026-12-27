import { CLIENTES, MOSTRAR_CLIENTES } from '../../data/firma';

const TARJETA =
  'tarjeta-viva group flex h-28 items-center justify-center rounded-2xl border border-noche/10 bg-arena/60 px-8';
const LOGO =
  'max-h-10 w-auto max-w-full opacity-70 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0';

/**
 * Logos que la firma muestra hoy en su página. Los que tienen `url` enlazan al
 * sitio del cliente. Se apaga con MOSTRAR_CLIENTES en data/firma.ts.
 */
export default function Clientes() {
  if (!MOSTRAR_CLIENTES) return null;
  return (
    <section className="bg-papel py-16" aria-labelledby="clientes-titulo">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="clientes-titulo" className="text-center font-sans text-xs font-bold uppercase tracking-[0.3em] text-noche/60">
          Han confiado en la firma
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {CLIENTES.map(({ nombre, logo, url }) => (
            <li key={nombre}>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${nombre}, abre su sitio en otra pestaña`} className={TARJETA}>
                  <img src={logo} alt="" loading="lazy" className={LOGO} />
                </a>
              ) : (
                <div className={TARJETA}>
                  <img src={logo} alt={nombre} loading="lazy" className={LOGO} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
