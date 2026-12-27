import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MARCAS, type Bloque } from '../../lib/blog';

const ENLACE = 'font-bold text-bronce underline decoration-dorado/60 underline-offset-4 transition-colors hover:decoration-bronce';

/** Texto con [enlaces](/ruta) y **negritas** (src/lib/blog.ts). */
export function EnLinea({ texto }: { texto: string }) {
  const partes: ReactNode[] = [];
  let ultimo = 0;
  for (const m of texto.matchAll(MARCAS)) {
    const [todo, etiqueta, href, negrita] = m;
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    if (negrita !== undefined) {
      partes.push(
        <strong key={m.index} className="font-bold text-noche">
          <EnLinea texto={negrita} />
        </strong>,
      );
    } else if (href.startsWith('/') || href.startsWith('#')) {
      partes.push(
        <Link key={m.index} to={href} className={ENLACE}>
          {etiqueta}
        </Link>,
      );
    } else {
      partes.push(
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className={ENLACE}>
          {etiqueta}
        </a>,
      );
    }
    ultimo = m.index + todo.length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return <>{partes}</>;
}

const TEXTO = 'text-lg leading-relaxed text-noche/80';

/** Un bloque del cuerpo: párrafo, lista o tabla. */
export function BloqueVista({ bloque }: { bloque: Bloque }) {
  if (typeof bloque === 'string') {
    return (
      <p className={TEXTO}>
        <EnLinea texto={bloque} />
      </p>
    );
  }
  if ('lista' in bloque) {
    return (
      <ul className="grid gap-3">
        {bloque.lista.map((item) => (
          <li key={item} className={`flex gap-4 ${TEXTO}`}>
            <span className="mt-3 h-1.5 w-4 flex-none rounded-full bg-dorado" aria-hidden="true" />
            <span>
              <EnLinea texto={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  return <Tabla {...bloque.tabla} />;
}

/** Tabla: en celular se desplaza dentro de su caja, no la página. */
function Tabla({ titulo, columnas, filas }: { titulo: string; columnas: string[]; filas: string[][] }) {
  const id = useId();
  return (
    <figure>
      <figcaption id={id} className="mb-3 text-sm text-noche/65">
        {titulo}
      </figcaption>
      <div className="overflow-x-auto rounded-2xl border border-noche/10" role="region" aria-labelledby={id} tabIndex={0}>
        <table aria-labelledby={id} className="w-full min-w-[34rem] border-collapse text-left text-[0.95rem] leading-snug">
          <thead>
            <tr>
              {columnas.map((celda, i) => (
                <th key={celda || i} scope="col" className="bg-noche px-4 py-3 font-bold text-papel">
                  {celda}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((fila) => (
              <tr key={fila[0]} className="border-t border-noche/10">
                {fila.map((celda, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="bg-arena/60 px-4 py-3 align-top font-bold text-noche">
                      {celda}
                    </th>
                  ) : (
                    <td key={i} className="px-4 py-3 align-top text-noche/80">
                      <EnLinea texto={celda} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
