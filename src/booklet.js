// Cuadernillos: varios casos en un PDF (cada caso en una página y su solución en la siguiente).
// Una opción es un nivel normal («media»), la mezcla («mezcla») o lo mismo dentro de un evento
// de temporada («nadal:dificil», «nadal:mezcla»).
import { DIFFICULTIES, EVENT_LEVELS } from './puzzle.js';

export const MIXED = 'mezcla';

// Máximo de casos por cuadernillo: los planos grandes tardan más en generarse.
export const BOOKLET_LIMITS = { facil: 30, media: 30, dificil: 25, experto: 15, maestro: 10, [MIXED]: 20 };
const EVENT_LIMITS = { facil: 30, media: 15, dificil: 8, [MIXED]: 12 };
export const BOOKLET_MIN = 2;
export const BOOKLET_DEFAULT = 6;

// Tiempo aproximado de generación por caso en un hilo (ms), con margen sobre lo medido.
const COST = { facil: 10, media: 10, dificil: 30, experto: 80, maestro: 400 };
const EVENT_COST = { facil: 10, media: 80, dificil: 500 };
const PDF_COST = 40;

// «nadal:dificil» → { event: 'nadal', difficulty: 'dificil' }; «media» → caso normal.
export function parseLevel(key) {
  const [event, difficulty] = key.includes(':') ? key.split(':') : [null, key];
  return { event, difficulty };
}

export function bookletLimit(choice) {
  const { event, difficulty } = parseLevel(choice);
  return (event ? EVENT_LIMITS[difficulty] : BOOKLET_LIMITS[difficulty]) ?? BOOKLET_MIN;
}

export function clampCount(choice, count) {
  const value = Math.round(Number(count));
  if (!Number.isFinite(value)) return BOOKLET_DEFAULT;
  return Math.min(bookletLimit(choice), Math.max(BOOKLET_MIN, value));
}

// Niveles de cada caso; la mezcla va de más fácil a más difícil repartiendo los casos por igual.
export function bookletLevels(choice, count) {
  const total = clampCount(choice, count);
  const { event, difficulty } = parseLevel(choice);
  if (difficulty !== MIXED) return Array(total).fill(choice);
  const levels = Object.keys(event ? EVENT_LEVELS : DIFFICULTIES).map((level) => (event ? `${event}:${level}` : level));
  return Array.from({ length: total }, (_, index) => levels[Math.floor((index * levels.length) / total)]);
}

export function estimateSeconds(levels, workers = 1) {
  const cost = (key) => {
    const { event, difficulty } = parseLevel(key);
    return event ? EVENT_COST[difficulty] : COST[difficulty];
  };
  const generation = levels.reduce((sum, level) => sum + cost(level), 0) / Math.max(1, workers);
  return (generation + levels.length * PDF_COST) / 1000;
}
