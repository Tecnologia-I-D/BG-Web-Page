import { Check } from 'lucide-react';

interface AsuntoCardProps {
  texto: string;
  visible: boolean;
  delay: number;
}

/** Tarjeta corta con marca de verificación: un asunto de un área o un beneficio de una membresía. */
export default function AsuntoCard({ texto, visible, delay }: AsuntoCardProps) {
  return (
    <li
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="tarjeta-viva group flex h-full items-center gap-4 rounded-2xl border border-noche/10 bg-arena/60 p-6 shadow-sm">
        <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-noche text-dorado transition-colors duration-300 group-hover:bg-dorado group-hover:text-noche">
          <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="font-serif text-lg font-semibold leading-snug">{texto}</span>
      </div>
    </li>
  );
}
