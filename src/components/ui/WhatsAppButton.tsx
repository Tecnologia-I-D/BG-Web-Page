import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../data/firma';

/** Acceso fijo a WhatsApp: pastilla en escritorio, círculo en celular. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hola, quiero contarles mi caso.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-dorado p-4 font-bold text-noche shadow-xl shadow-black/30 ring-1 ring-noche/10 transition hover:-translate-y-0.5 hover:bg-dorado/90 sm:px-5 sm:py-3.5"
      aria-label="Escribir por WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
