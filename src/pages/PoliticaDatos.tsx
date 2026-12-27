/** Política de tratamiento de datos personales (incluye la de cookies). El texto está en src/data/legal.ts. */
import PageHeader from '../components/ui/PageHeader';
import { Migas } from '../components/seo/Schema';
import { CENTRO, POLITICA, POLITICA_PATH, TABLA, VIGENCIA } from '../data/legal';
import { privacidad } from '../lib/privacidad';

export default function PoliticaDatos() {
  const fecha = new Date(`${VIGENCIA}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <Migas items={[{ nombre: POLITICA.titulo, path: POLITICA_PATH }]} />
      <PageHeader kicker={POLITICA.kicker} title={POLITICA.titulo} intro={POLITICA.resumen} />
      <article className="relative bg-papel py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-bronce">
            Vigente desde el <time dateTime={VIGENCIA}>{fecha}</time>
          </p>
          {POLITICA.secciones.map((seccion) => (
            <section key={seccion.titulo} className="pt-12">
              <h2 className="text-2xl leading-snug md:text-[1.7rem]">{seccion.titulo}</h2>
              {seccion.parrafos?.map((texto) => (
                <p key={texto} className="mt-4 leading-relaxed text-noche/80">
                  {texto}
                </p>
              ))}
              {seccion.lista && (
                <ul className="mt-4 grid gap-3">
                  {seccion.lista.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-relaxed text-noche/80">
                      <span aria-hidden="true" className="mt-[0.7rem] h-1 w-5 flex-none rounded-full bg-dorado" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {seccion.cookies && (
                <div role="region" aria-label={TABLA.titulo} tabIndex={0} className="mt-6 overflow-x-auto rounded-2xl border border-noche/15 bg-arena/50">
                  <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                    <caption className="sr-only">{TABLA.titulo}</caption>
                    <thead>
                      <tr>
                        {TABLA.columnas.map((columna) => (
                          <th key={columna} scope="col" className="border-b border-noche/15 p-4 text-xs font-bold uppercase tracking-wider text-bronce">
                            {columna}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {TABLA.filas.map((fila) => (
                        <tr key={fila.nombre} className="align-top">
                          <th scope="row" className="border-b border-noche/10 p-4 font-mono font-semibold">
                            {fila.nombre}
                          </th>
                          <td className="border-b border-noche/10 p-4">{fila.proveedor}</td>
                          <td className="border-b border-noche/10 p-4 text-noche/80">{fila.finalidad}</td>
                          <td className="border-b border-noche/10 p-4 text-noche/80">{fila.cuando}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {seccion.cierre?.map((texto) => (
                <p key={texto} className="mt-4 leading-relaxed text-noche/80">
                  {texto}
                </p>
              ))}
              {seccion.centro && (
                <button type="button" onClick={() => privacidad.abrir()} className="trazo mt-5 font-bold text-bronce">
                  {CENTRO.titulo}
                </button>
              )}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
