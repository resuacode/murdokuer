// Aplica a la web el estilo temático del evento (paleta y decoración de src/event-themes.css).
import { findEvent } from './events.js';
import './event-themes.css';

export function applyEventTheme(eventId) {
  const root = document.documentElement;
  const event = eventId ? findEvent(eventId) : null;
  if (!event) {
    delete root.dataset.event;
    root.style.removeProperty('--event-emoji');
  } else {
    root.dataset.event = event.id;
    root.style.setProperty('--event-emoji', JSON.stringify(event.emoji));
  }
  // Color de la barra del navegador en móviles, a juego con el fondo del tema.
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#f5f2ea';
}
