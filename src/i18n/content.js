// Textos de un caso en un idioma concreto. El caso solo guarda identificadores;
// aquí se convierten en nombres, papeles, habitaciones y pistas con su gramática.
import { OBJECT_DEFS as OBJECTS, THEMES } from '../themes.js';
import gl from './locales/gl.js';
import es from './locales/es.js';
import en from './locales/en.js';
import fr from './locales/fr.js';
import pt from './locales/pt.js';
import glEvents from './events/gl.js';
import esEvents from './events/es.js';
import enEvents from './events/en.js';
import frEvents from './events/fr.js';
import ptEvents from './events/pt.js';
import glStories from './stories/gl.js';
import esStories from './stories/es.js';
import enStories from './stories/en.js';
import frStories from './stories/fr.js';
import ptStories from './stories/pt.js';
import { honoreeFor } from '../events.js';

export const LOCALES = { gl, es, en, fr, pt };
export const EVENT_LOCALES = { gl: glEvents, es: esEvents, en: enEvents, fr: frEvents, pt: ptEvents };
export const STORY_LOCALES = { gl: glStories, es: esStories, en: enStories, fr: frStories, pt: ptStories };
export const LOCALE_ORDER = ['gl', 'es', 'en', 'fr', 'pt'];
export const DEFAULT_LOCALE = 'gl';

const BASE_NAMES = {
  alba: 'Alba', bruno: 'Bruno', clara: 'Clara', diego: 'Diego', elena: 'Elena', felix: 'Félix',
  gloria: 'Gloria', hugo: 'Hugo', ines: 'Inés', julia: 'Julia', marcos: 'Marcos', nora: 'Nora',
  victor: 'Víctor', rosalia: 'Rosalía', lucia: 'Lucía', sara: 'Sara', olga: 'Olga', marta: 'Marta',
  andres: 'Andrés', martin: 'Martín', tomas: 'Tomás', roque: 'Roque', carlos: 'Carlos',
};

// Los textos de los eventos se integran en cada idioma: habitaciones y papeles con su
// prefijo («nadal.xardin»), muebles y textos de interfaz tal cual.
for (const code of LOCALE_ORDER) {
  const dict = LOCALES[code];
  const extra = EVENT_LOCALES[code];
  const { ui: storyUi, honorees, ...stories } = STORY_LOCALES[code];
  dict.ui = { ...dict.ui, ...extra.ui, ...storyUi };
  dict.stories = stories;
  dict.honorees = honorees;
  dict.objects = { ...dict.objects, ...extra.objects };
  dict.events = extra.events;
  for (const [event, texts] of Object.entries(extra.events)) {
    for (const [id, room] of Object.entries(texts.rooms)) dict.rooms[`${event}.${id}`] = room;
    for (const [id, role] of Object.entries(texts.roles)) dict.roles[`${event}.${id}`] = role;
  }
}

export const dictionary = (code) => LOCALES[code] ?? LOCALES[DEFAULT_LOCALE];

export function personText(puzzle, index, code) {
  const person = puzzle.people[index];
  const dict = dictionary(code);
  return {
    ...person,
    name: dict.names[person.id] ?? BASE_NAMES[person.id],
    role: dict.roles[person.role],
  };
}

export const roomText = (puzzle, index, code) => dictionary(code).rooms[puzzle.rooms[index]];
export const objectText = (key, code) => ({ key, pose: OBJECTS[key].pose, ...dictionary(code).objects[key] });
export const levelName = (difficulty, code) => dictionary(code).levels[difficulty];

/**
 * Textos de un evento (nombre, lema, historia, títulos, introducción, fuentes de las pistas y
 * epílogo) en una edición concreta: si esa edición tiene persona homenajeada (Letras Galegas),
 * sus textos sustituyen a los genéricos. Null si no hay evento.
 */
export function eventText(event, code, edition = null) {
  if (!event) return null;
  const dict = dictionary(code);
  const honoree = honoreeFor(event, edition);
  return { ...dict.events[event], ...dict.stories[event], ...(honoree ? dict.honorees[honoree] : {}) };
}

const puzzleEventText = (puzzle, code) => eventText(puzzle.event, code, puzzle.edition ?? null);

export function caseTitle(puzzle, code) {
  const titles = puzzle.event ? puzzleEventText(puzzle, code).titles : dictionary(code).titles;
  const [title, subtitle] = titles[puzzle.titleIndex];
  return { title, subtitle };
}

export const storyFor = (puzzle, code) => (puzzle?.event ? puzzleEventText(puzzle, code).story : dictionary(code).story);

// Introducción del caso: varios párrafos en los eventos, la historia breve en el juego normal.
export function introFor(puzzle, code) {
  if (!puzzle?.event) return [dictionary(code).story];
  return puzzleEventText(puzzle, code).intro({ victim: personText(puzzle, puzzle.victim, code) });
}

// Epílogo de la solución (solo en los eventos).
export function epilogueFor(puzzle, code) {
  if (!puzzle?.event) return null;
  return puzzleEventText(puzzle, code).epilogue({
    murderer: personText(puzzle, puzzle.murderer, code),
    victim: personText(puzzle, puzzle.victim, code),
    roomIn: roomText(puzzle, puzzle.crimeRoom, code).in,
  });
}

// Las reglas; la de los muebles nombra los que hay en el escenario del caso.
export function rulesFor(puzzle, code) {
  const dict = dictionary(code);
  const theme = puzzle?.event ? THEMES[puzzle.event] : null;
  const occupiable = theme ? theme.occupiable : ['silla', 'sofa', 'cama'];
  const blocking = theme ? theme.blocking : ['planta', 'estanteria', 'tele', 'piano'];
  const many = (keys) => keys.map((key) => dict.objects[key].many);
  // Listas con las palabras de cada idioma (no se depende de los datos de idioma del navegador).
  // En francés, «sur des chaises, des canapés ou des lits»; en el resto, «cadeiras, sofás e camas».
  const sitType = code === 'fr' ? 'or' : 'and';
  return dict.rules.map((rule) => (typeof rule === 'function' ? rule(dict.ui.formatList(many(occupiable), sitType), dict.ui.formatList(many(blocking), 'or')) : rule));
}

const OPPOSITE = { north: 'south', west: 'east', northBy: 'southBy', westBy: 'eastBy' };

export function clueText(puzzle, clue, code) {
  const dict = dictionary(code);
  let type = clue.type;
  let a = clue.a === undefined ? undefined : personText(puzzle, clue.a, code);
  let b = clue.b === undefined ? undefined : personText(puzzle, clue.b, code);
  // Las pistas «giradas» se dicen desde la otra persona: «B estaba más al sur que A».
  if (clue.flip && OPPOSITE[type]) {
    type = OPPOSITE[type];
    [a, b] = [b, a];
  }
  return dict.clue(type, {
    a,
    b,
    room: clue.room === undefined ? undefined : roomText(puzzle, clue.room, code),
    object: clue.object === undefined ? undefined : objectText(clue.object, code),
    row: clue.row === undefined ? undefined : clue.row + 1,
    col: clue.col === undefined ? undefined : String.fromCharCode(65 + clue.col),
    distance: clue.distance,
    count: clue.count,
  });
}

// Orden de las fuentes de las pistas de un caso: sale del número de caso, así que es el mismo
// en todos los idiomas y recorre todas las fuentes antes de repetir ninguna.
function frameOrder(seed, count) {
  const order = Array.from({ length: count }, (_, index) => index);
  let state = (seed * 2654435761) >>> 0;
  for (let i = count - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const STARTS_WITH_PERSON = new Set(['roomCount', 'emptyRooms']);

/**
 * Texto de una pista tal como se muestra. En los eventos va precedida de una fuente temática
 * («Segundo as pegadas na neve, …»); las que no empiezan por un nombre propio pasan a minúscula.
 */
export function clueDisplay(puzzle, clue, index, code) {
  const text = clueText(puzzle, clue, code);
  if (!puzzle.event) return text;
  const frames = puzzleEventText(puzzle, code).frames;
  const frame = frames[frameOrder(puzzle.seed, frames.length)[index % frames.length]];
  const body = STARTS_WITH_PERSON.has(clue.type) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
  return frame + body;
}

// Nombre de nivel apto para un nombre de archivo: «Difícil» → «dificil».
export const slug = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
