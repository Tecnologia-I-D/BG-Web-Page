import type { ReactNode } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { Migas } from '../components/seo/Schema';
import ContactForm from '../components/ui/ContactForm';
import { FIRMA, LEGAL_FIRMA, SEDES, whatsappLink } from '../data/firma';

function Canal({ icono, etiqueta, children }: { icono: ReactNode; etiqueta: string; children: ReactNode }) {
  return (
    <div className="tarjeta-viva oscura flex items-center gap-5 rounded-2xl bg-noche p-6 text-papel shadow-lg ring-1 ring-papel/5">
      <span className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-dorado/15 text-dorado">{icono}</span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-papel/60">{etiqueta}</p>
        <div className="mt-1 font-serif text-lg font-semibold">{children}</div>
      </div>
    </div>
  );
}

export default function Contacto() {
  return (
    <>
      <Migas items={[{ nombre: 'Contacto', path: '/contacto' }]} />
      <PageHeader
        kicker="Contacto"
        title="Cuéntenos su caso"
        intro="Escríbanos por el formulario o por el canal que prefiera. Le respondemos al medio que nos indique."
        grabado="pluma"
      />

      <section className="relative bg-arena py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <div className="flex flex-col gap-5">
            <Canal icono={<MessageCircle className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />} etiqueta="WhatsApp">
              <a
                href={whatsappLink('Hola, quiero contarles mi caso.')}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-dorado"
              >
                Escribir ahora
              </a>
            </Canal>
            <Canal icono={<Phone className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />} etiqueta="Teléfono">
              <a href={FIRMA.telefonoHref} className="transition-colors hover:text-dorado">
                {FIRMA.telefono}
              </a>
            </Canal>
            <Canal icono={<Mail className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />} etiqueta="Correo">
              <a href={`mailto:${FIRMA.correo}`} className="break-all text-base transition-colors hover:text-dorado">
                {FIRMA.correo}
              </a>
            </Canal>
            {SEDES.map((sede) => (
              <Canal key={sede.ciudad} icono={<MapPin className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />} etiqueta={`Sede ${sede.ciudad}`}>
                {sede.direccion}
              </Canal>
            ))}
            <Canal icono={<Clock className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />} etiqueta="Horario">
              {LEGAL_FIRMA.horario}
            </Canal>
          </div>
        </div>
      </section>
    </>
  );
}
