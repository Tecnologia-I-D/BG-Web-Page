import {
  Building2,
  FileSearch,
  FileText,
  Globe,
  GraduationCap,
  Landmark,
  MessagesSquare,
  Percent,
  UserRoundCheck,
  UsersRound,
  MapPin,
  type LucideIcon,
} from 'lucide-react';

/** Iconos de las tarjetas informativas, por la clave que traen los datos. Un solo juego, un solo grosor. */
const ICONOS: Record<string, LucideIcon> = {
  formacion: GraduationCap,
  sectores: Landmark,
  socios: UserRoundCheck,
  pais: MapPin,
  empresa: Building2,
  familia: UsersRound,
  exterior: Globe,
  consulta: MessagesSquare,
  analisis: FileSearch,
  documento: FileText,
  descuento: Percent,
};

export default function Icono({ nombre, className = 'h-6 w-6' }: { nombre: string; className?: string }) {
  const Componente = ICONOS[nombre] ?? FileText;
  return <Componente className={className} strokeWidth={1.6} aria-hidden="true" />;
}
