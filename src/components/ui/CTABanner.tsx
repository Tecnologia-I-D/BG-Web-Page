import Boton from './Boton';
import Grabado from './Grabado';
import { CONTACTO_ROUTE, whatsappLink } from '../../data/firma';

interface CTABannerProps {
  title?: string;
  text?: string;
  /** Mensaje que llega ya escrito a WhatsApp. */
  mensaje?: string;
}

/** Llamado a la acción reutilizable: formulario o WhatsApp. */
export default function CTABanner({
  title = 'Cuéntenos su caso',
  text = 'Escríbanos por el formulario o por WhatsApp y le decimos cómo podemos ayudarle.',
  mensaje = 'Hola, quiero contarles mi caso.',
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-noche py-24 text-papel">
      <Grabado id="pluma" entrada className="pointer-events-none absolute -left-6 bottom-0 hidden h-72 w-72 text-dorado/25 md:block" />
      <Grabado id="columna" animado={false} entrada className="pointer-events-none absolute -right-10 top-6 hidden h-80 w-80 text-dorado/15 lg:block" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <span className="mx-auto mb-5 block h-1 w-12 rounded-full bg-dorado" aria-hidden="true" />
        <h2 className="text-balance text-3xl tracking-tight md:text-5xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-papel/75">{text}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Boton to={CONTACTO_ROUTE.to}>Ir al formulario</Boton>
          <Boton href={whatsappLink(mensaje)} variante="claro">
            Escribir por WhatsApp
          </Boton>
        </div>
      </div>
    </section>
  );
}
