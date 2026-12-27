import { Plus } from 'lucide-react';
import type { Pregunta } from '../../data/areasSeo';
import { AVISO_LEGAL } from '../../data/areasSeo';

/**
 * Preguntas frecuentes que se abren al tocarlas. Debajo va siempre el aviso
 * de que es información general: no reemplaza la asesoría sobre un caso.
 */
export default function Preguntas({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      <ul className="grid gap-4">
        {preguntas.map((p) => (
          <li key={p.pregunta}>
            <details className="group rounded-2xl border border-noche/10 bg-papel p-6 shadow-sm transition-shadow open:shadow-md">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-xl font-semibold leading-snug text-noche">{p.pregunta}</h3>
                <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-noche text-dorado transition-transform duration-300 group-open:rotate-45">
                  <Plus className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-noche/75">{p.respuesta}</p>
            </details>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-noche/60">{AVISO_LEGAL}</p>
    </div>
  );
}
