import type { MouseEvent } from 'react';

/** Guarda la posición del cursor dentro de la tarjeta: la usa la luz de `.luz` (index.css). */
export function seguirLuz(event: MouseEvent<HTMLElement>): void {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}
