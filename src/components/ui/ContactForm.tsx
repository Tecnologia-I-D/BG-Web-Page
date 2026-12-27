import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CircleCheck, TriangleAlert } from 'lucide-react';
import { AREAS } from '../../data/areas';
import { MEMBRESIAS } from '../../data/membresias';
import { whatsappLink } from '../../data/firma';

type Estado = 'inicial' | 'enviando' | 'enviado' | 'error';

const TEMAS = [...AREAS.map((a) => a.nombre), ...MEMBRESIAS.map((m) => `Membresía ${m.nombre}`), 'Otro asunto'];

const CAMPO =
  'mt-2 block w-full rounded-lg border border-noche/25 bg-white px-4 py-3 text-noche placeholder:text-noche/40 focus:border-bronce focus:outline-none focus:ring-2 focus:ring-bronce/30';

/**
 * Formulario «Cuéntenos su caso». Envía a la función /api/contacto (Cloudflare
 * Pages + Resend). Los datos no se guardan en ninguna base de datos.
 */
export default function ContactForm() {
  const [params] = useSearchParams();
  const temaInicial = TEMAS.find((tema) => tema === params.get('tema')) ?? '';
  const [estado, setEstado] = useState<Estado>('inicial');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setEstado('enviando');
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          topic: data.get('topic'),
          message: data.get('message'),
          consent: data.get('consent') === 'on',
          website: data.get('website'),
        }),
      });
      setEstado(response.ok ? 'enviado' : 'error');
    } catch {
      setEstado('error');
    }
  };

  if (estado === 'enviado') {
    return (
      <div className="rounded-2xl bg-papel p-10 text-center shadow-lg ring-1 ring-noche/10" role="status">
        <CircleCheck className="mx-auto h-12 w-12 text-bronce" strokeWidth={1.6} aria-hidden="true" />
        <h2 className="mt-5 text-3xl">Recibimos su mensaje</h2>
        <p className="mx-auto mt-3 max-w-md text-noche/75">
          Gracias por escribirnos. Le responderemos al correo o al teléfono que nos dejó.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-papel p-7 shadow-lg ring-1 ring-noche/10 sm:p-10">
      <h2 className="text-3xl">Escríbanos</h2>
      <p className="mt-2 text-noche/70">Los campos con asterisco son obligatorios.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-bold">
          Nombre *
          <input name="name" type="text" required maxLength={120} autoComplete="name" className={CAMPO} />
        </label>
        <label className="block text-sm font-bold">
          Correo *
          <input name="email" type="email" required maxLength={160} autoComplete="email" className={CAMPO} />
        </label>
        <label className="block text-sm font-bold">
          Teléfono
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={CAMPO} />
        </label>
        <label className="block text-sm font-bold">
          Tema
          <select name="topic" defaultValue={temaInicial} className={CAMPO}>
            <option value="">Elija un tema</option>
            {TEMAS.map((tema) => (
              <option key={tema} value={tema}>
                {tema}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold sm:col-span-2">
          Cuéntenos su caso *
          <textarea name="message" required maxLength={5000} rows={6} className={CAMPO} />
        </label>
      </div>

      {/* Trampa para bots: un campo que una persona no ve ni llena. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Sitio web
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-noche/80">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 flex-none accent-[#7a5c22]" />
        <span>Autorizo a Bonilla González Abogados a usar estos datos para responder mi consulta. *</span>
      </label>

      {estado === 'error' && (
        <p className="mt-6 flex items-start gap-3 rounded-lg border-2 border-noche bg-arena p-4 text-sm font-bold" role="alert">
          <TriangleAlert className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
          <span>
            No pudimos enviar su mensaje. Inténtelo de nuevo o{' '}
            <a
              href={whatsappLink('Hola, quiero contarles mi caso.')}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-bronce decoration-2 underline-offset-4"
            >
              escríbanos por WhatsApp
            </a>
            .
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-noche px-7 py-3.5 font-bold text-papel shadow-lg shadow-noche/20 transition hover:bg-noche-soft disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
