import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Boton from './Boton';
import type { Membresia } from '../../data/membresias';
import { whatsappLink } from '../../data/firma';
import { membresiaPath } from '../../lib/routes';
import { seguirLuz } from '../../lib/luz';

interface PlanCardProps {
  membresia: Membresia;
  visible: boolean;
  delay: number;
}

/**
 * Tarjeta de una membresía, para una banda oscura. La destacada va en papel,
 * más alta, con anillo dorado y el único botón relleno: se lleva la atención
 * por forma, sin frases de venta. Al pasar el cursor la tarjeta se levanta,
 * se ilumina el borde y una luz dorada sigue al puntero.
 */
export default function PlanCard({ membresia, visible, delay }: PlanCardProps) {
  const destacada = membresia.destacada === true;
  const mensaje = `Hola, quiero información de la membresía ${membresia.nombre}.`;

  return (
    // La capa exterior hace la entrada por scroll; la interior, el efecto al pasar el cursor.
    <div
      className={`relative h-full transition-all duration-700 ease-out motion-reduce:transition-none ${destacada ? 'z-10 lg:-my-6' : ''} ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <article
        onMouseMove={seguirLuz}
        className={`luz tarjeta-viva relative flex h-full flex-col rounded-2xl p-8 ${
          destacada
            ? 'destacada bg-papel text-noche shadow-2xl shadow-black/40 ring-2 ring-dorado lg:px-9 lg:py-14'
            : 'oscura bg-noche-soft text-papel ring-1 ring-papel/10'
        }`}
      >
        {destacada && membresia.etiqueta && (
          <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-dorado px-4 py-1 text-xs font-bold uppercase tracking-wider text-noche shadow-md">
            {membresia.etiqueta}
          </span>
        )}
        <p className={`text-xs font-bold uppercase tracking-[0.25em] ${destacada ? 'text-bronce' : 'text-dorado'}`}>{membresia.para}</p>
        <h3 className={destacada ? 'mt-2 text-3xl' : 'mt-2 text-2xl'}>{membresia.nombre}</h3>
        <p className="mt-6 flex items-baseline gap-2">
          <span className={`font-serif font-semibold tabular-nums tracking-tight ${destacada ? 'text-5xl' : 'text-4xl'}`}>{membresia.precio}</span>
          <span className={destacada ? 'text-noche/60' : 'text-papel/60'}>al mes</span>
        </p>
        <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 text-[15px] leading-snug ${destacada ? 'border-noche/10' : 'border-papel/10'}`}>
          {membresia.incluye.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className={`mt-0.5 h-4 w-4 flex-none ${destacada ? 'text-bronce' : 'text-dorado'}`} strokeWidth={2.4} aria-hidden="true" />
              <span className={destacada ? 'text-noche/85' : 'text-papel/80'}>{item}</span>
            </li>
          ))}
        </ul>
        <div className="relative z-10 mt-9 flex flex-col gap-4">
          <Boton href={whatsappLink(mensaje)} variante={destacada ? 'noche' : 'claro'} className="w-full">
            Quiero {membresia.nombre}
          </Boton>
          <Link
            to={membresiaPath(membresia.slug)}
            className={`group inline-flex items-center justify-center gap-1.5 text-sm font-bold ${destacada ? 'text-bronce' : 'text-dorado'}`}
          >
            Ver qué incluye
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </div>
  );
}
