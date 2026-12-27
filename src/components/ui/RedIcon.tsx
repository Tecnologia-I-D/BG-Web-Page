/**
 * Iconos de las redes de la firma. Los trazos salen del paquete simple-icons
 * (licencia CC0): no se dibujan a mano. Solo se empaquetan los que se importan aquí.
 */
import { siFacebook, siInstagram, siTiktok } from 'simple-icons';

const ICONOS = {
  instagram: siInstagram,
  facebook: siFacebook,
  tiktok: siTiktok,
};

export type Red = keyof typeof ICONOS;

export default function RedIcon({ red, className }: { red: Red; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={ICONOS[red].path} />
    </svg>
  );
}
