// Eventos de temporada. Para apagar uno, cambia `enabled` a false y vuelve a desplegar.
// Las fechas son MM-DD e incluyen el primer y el último día. Si dos eventos coinciden,
// se muestra el que empezó más tarde (p. ej. el 1 de septiembre ya es Volta ao cole).
// Con ?evento=<id> en la dirección se previsualiza cualquier evento, aunque esté fuera de fecha,
// y con ?evento=none se ve la web sin ninguno.

export const EVENTS = [
  { id: 'nadal', enabled: true, start: '12-01', end: '01-15', accent: '#9a2f2b', emoji: '🎄' },
  { id: 'samain', enabled: true, start: '10-01', end: '11-15', accent: '#a3450e', emoji: '🎃' },
  { id: 'veran', enabled: true, start: '07-01', end: '09-01', accent: '#15697b', emoji: '☀️' },
  { id: 'volta', enabled: true, start: '09-01', end: '09-20', accent: '#34508c', emoji: '🎒' },
  { id: 'entroido', enabled: true, start: '02-01', end: '03-01', accent: '#6f3482', emoji: '🎭' },
  // `honorees`: persoa homenaxeada no Día das Letras Galegas de cada ano (textos en src/i18n/stories).
  { id: 'letras', enabled: true, start: '05-01', end: '06-01', accent: '#24506a', emoji: '📖', honorees: { 2027: 'neira' } },
];

export const EVENT_LEVEL_KEYS = ['facil', 'media', 'dificil'];

export const findEvent = (id) => EVENTS.find((event) => event.id === id) ?? null;

const parse = (monthDay) => monthDay.split('-').map(Number);
const dayNumber = (month, day) => month * 100 + day;

// ¿Está `date` dentro de la ventana del evento? Las ventanas pueden cruzar el año (Nadal).
export function isInWindow(event, date) {
  const today = dayNumber(date.getMonth() + 1, date.getDate());
  const start = dayNumber(...parse(event.start));
  const end = dayNumber(...parse(event.end));
  return start <= end ? today >= start && today <= end : today >= start || today <= end;
}

// Fecha (en este año o el anterior) en la que empezó la ventana que contiene `date`.
function startDate(event, date) {
  const [month, day] = parse(event.start);
  const start = new Date(date.getFullYear(), month - 1, day);
  return start > date ? new Date(date.getFullYear() - 1, month - 1, day) : start;
}

// Fecha de fin de la ventana que contiene `date`.
export function endDate(event, date = new Date()) {
  const [month, day] = parse(event.end);
  const begin = startDate(event, date);
  const end = new Date(begin.getFullYear(), month - 1, day);
  return end < begin ? new Date(begin.getFullYear() + 1, month - 1, day) : end;
}

/** Evento que se muestra hoy (o null). `preview` fuerza uno concreto. */
export function activeEvent(date = new Date(), { preview = null, events = EVENTS } = {}) {
  if (preview === 'none') return null; // ?evento=none: la web sin evento, aunque haya uno activo
  const forced = events.find((event) => event.id === preview);
  if (forced) return forced;
  const candidates = events.filter((event) => event.enabled && isInWindow(event, date));
  if (!candidates.length) return null;
  return candidates.reduce((latest, event) => (startDate(event, date) > startDate(latest, date) ? event : latest));
}

/** Evento activo según la fecha del navegador y el parámetro ?evento= de la dirección. */
export function currentEvent() {
  const preview = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('evento') : null;
  return activeEvent(new Date(), { preview });
}

/** Edición (año) del evento: la de la ventana que contiene `date` o, si no, la próxima. */
export function eventEdition(event, date = new Date()) {
  if (isInWindow(event, date)) return startDate(event, date).getFullYear();
  const [month, day] = parse(event.start);
  const thisYear = new Date(date.getFullYear(), month - 1, day);
  return thisYear >= date ? date.getFullYear() : date.getFullYear() + 1;
}

/** Persona homenajeada en esa edición del evento (solo Letras Galegas), o null. */
export const honoreeFor = (eventId, edition) => findEvent(eventId)?.honorees?.[edition] ?? null;

/** Anota en un caso de evento su edición (la indicada o la del evento en la fecha actual). */
export function stampEdition(puzzle, edition = null) {
  if (puzzle?.event) puzzle.edition = Number(edition) || eventEdition(findEvent(puzzle.event));
  return puzzle;
}
