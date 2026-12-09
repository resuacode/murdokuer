import test from 'node:test';
import assert from 'node:assert/strict';
import { DIFFICULTIES, OBJECTS, TITLE_COUNT, generatePuzzle } from '../src/puzzle.js';
import { LOCALES, LOCALE_ORDER, DEFAULT_LOCALE, STORY_LOCALES, caseTitle, clueDisplay, clueText, epilogueFor, eventText, introFor, personText, roomText, rulesFor, storyFor } from '../src/i18n/content.js';
import { THEMES } from '../src/themes.js';
import { EVENTS } from '../src/events.js';

const reference = LOCALES[DEFAULT_LOCALE];
const keys = (object) => Object.keys(object).sort();

test('el gallego es el idioma por defecto y hay cinco idiomas', () => {
  assert.equal(DEFAULT_LOCALE, 'gl');
  assert.deepEqual(LOCALE_ORDER, ['gl', 'es', 'en', 'fr', 'pt']);
});

for (const code of LOCALE_ORDER) {
  const dict = LOCALES[code];

  test(`[${code}] tiene todos los textos que tiene el gallego`, () => {
    assert.deepEqual(keys(dict.ui), keys(reference.ui));
    assert.deepEqual(keys(dict.levels), keys(DIFFICULTIES));
    assert.deepEqual(keys(dict.rooms), keys(reference.rooms));
    assert.deepEqual(keys(dict.objects), keys(OBJECTS));
    assert.deepEqual(keys(dict.roles), keys(reference.roles));
    assert.equal(dict.titles.length, TITLE_COUNT);
    assert.equal(dict.rules.length, reference.rules.length);
    for (const [key, value] of Object.entries(dict.ui)) {
      assert.equal(typeof value, typeof reference.ui[key], `${code}.${key}`);
    }
  });

  test(`[${code}] las pistas generadas son frases completas`, () => {
    for (const difficulty of Object.keys(DIFFICULTIES)) {
      for (let seed = 1; seed <= 6; seed++) {
        const puzzle = generatePuzzle(difficulty, 7000 + seed);
        const { title, subtitle } = caseTitle(puzzle, code);
        assert.ok(title && subtitle);
        for (let i = 0; i < puzzle.people.length; i++) {
          const person = personText(puzzle, i, code);
          assert.ok(person.name && person.role, `${code} persona ${i}`);
        }
        for (const clue of puzzle.clues) {
          const text = clueText(puzzle, clue, code);
          assert.match(text, /^[A-ZÁÉÍÓÚÀÂÊÔÕÇÑÈ][^]*\.$/u, `${code}: ${text}`);
          assert.doesNotMatch(text, /undefined|NaN|\$\{|\s{2}/, `${code}: ${text}`);
        }
      }
    }
  });
}

// Cada tipo de pista, con personas de los dos géneros y recuentos de 0, 1 y varios.
function syntheticTexts(code) {
  const puzzle = generatePuzzle('maestro', 4242);
  const female = puzzle.people.findIndex((p) => p.gender === 'f');
  const male = puzzle.people.findIndex((p) => p.gender === 'm');
  const texts = [];
  const types = ['inRoom', 'notInRoom', 'onFloor', 'row', 'col', 'edge', 'notEdge', 'corner', 'aloneInRoom'];
  for (const a of [female, male]) {
    for (const type of types) texts.push(clueText(puzzle, { type, a, room: 0, row: 2, col: 3 }, code));
    for (const object of Object.keys(OBJECTS)) {
      texts.push(clueText(puzzle, { type: 'besideObject', a, object }, code));
      if (OBJECTS[object].occupiable) texts.push(clueText(puzzle, { type: 'onObject', a, object }, code));
    }
    const b = a === female ? male : female;
    for (const type of ['north', 'west', 'sameRoom', 'differentRoom', 'diagonal']) {
      texts.push(clueText(puzzle, { type, a, b }, code), clueText(puzzle, { type, a, b, flip: true }, code));
    }
    for (const type of ['northBy', 'westBy']) {
      for (const distance of [1, 2, 3]) {
        texts.push(clueText(puzzle, { type, a, b, distance }, code), clueText(puzzle, { type, a, b, distance, flip: true }, code));
      }
    }
  }
  for (const count of [0, 1, 2, 3]) {
    texts.push(clueText(puzzle, { type: 'roomCount', room: 1, count }, code), clueText(puzzle, { type: 'emptyRooms', count }, code));
  }
  for (let room = 0; room < puzzle.rooms.length; room++) texts.push(roomText(puzzle, room, code).in);
  return texts;
}

test('todos los tipos de pista producen texto en todos los idiomas', () => {
  for (const code of LOCALE_ORDER) {
    for (const text of syntheticTexts(code)) {
      assert.ok(text && !/undefined|\$\{/.test(text), `${code}: ${text}`);
    }
  }
});

const allStrings = (code) => {
  const dict = LOCALES[code];
  // Cada texto con función se prueba con números, con un nombre y con un objeto de datos.
  const attempt = (fn, ...args) => { try { return String(fn(...args)); } catch { return ''; } };
  const ui = Object.values(dict.ui).map((value) => (typeof value === 'function'
    ? attempt(value, 1, 2, 3) + attempt(value, 'Nn', 2, 3) + attempt(value, { murderer: 'M', role: 'r', victim: 'V', roomIn: 'x', time: 't', extras: 'e', cell: 'A1', room: 'R', object: 'o', person: 'p', name: 'N', on: 'o' })
    : value));
  const events = Object.values(dict.events).flatMap((event) => [event.name, event.tagline, event.story, ...event.titles.flat(), ...Object.values(event.rooms).flatMap((room) => [room.name, room.in])]);
  const objects = Object.values(dict.objects).flatMap((object) => Object.values(object));
  const rules = [null, ...Object.keys(THEMES)].flatMap((event) => rulesFor(event ? { event } : null, code));
  // Relatos de los eventos (incluida la edición con homenaje) con un caso de ejemplo.
  const stories = [null, 2027].flatMap((edition) => Object.keys(THEMES).flatMap((event) => {
    const puzzle = { ...generatePuzzle('facil', 4321, event), edition };
    const texts = eventText(event, code, edition);
    return [texts.name, texts.tagline, texts.story, ...texts.titles.flat(), ...introFor(puzzle, code), epilogueFor(puzzle, code), ...puzzle.clues.map((clue, i) => clueDisplay(puzzle, clue, i, code)), ...texts.frames];
  }));
  return [...ui, ...rules, dict.story, ...events, ...objects, ...stories, ...dict.titles.flat(), ...Object.values(dict.roles), ...syntheticTexts(code)].join('\n').replace(/<[^>]+>/g, ' ');
};

test('el gallego no mezcla formas castellanas ni portuguesas', () => {
  const text = allStrings('gl');
  // Castellano: artículos y conjunciones que no existen en gallego.
  // («el» é o pronome galego, así que non se comproba).
  assert.doesNotMatch(text, /\b(del|al|los|las|y|hay|muy|está en la|ningún mueble|también|ayuda|casilla)\b/i);
  // Portugués: grafías y palabras que no son gallegas.
  assert.doesNotMatch(text, /ção|ções|ã|õ|\b(não|em|uma|um|você|ninguém|também|lh)\b/i);
  // Nada de preposición «a» ante complemento directo de persoa («Colocando a Alba»).
  assert.doesNotMatch(text, /Colocando a N|colocando a N/);
});

test('el portugués no mezcla formas gallegas ni castellanas', () => {
  const text = allStrings('pt');
  assert.doesNotMatch(text, /\b(unha|non|quen|ningún|ningunha|xa|aínda|xogar|cela|ligazón|habitación|y|el|los|las|hay)\b/i);
  assert.doesNotMatch(text, /ción\b|ñ/);
});

test('el francés usa espacio de no separación antes de los dos puntos', () => {
  assert.doesNotMatch(allStrings('fr'), / [:?!]/);
});

for (const code of LOCALE_ORDER) {
  const dict = LOCALES[code];

  test(`[${code}] tiene los textos de todos los eventos y escenarios`, () => {
    assert.deepEqual(keys(dict.events), keys(THEMES));
    assert.deepEqual(keys(dict.events), EVENTS.map((event) => event.id).sort());
    for (const [event, theme] of Object.entries(THEMES)) {
      const texts = dict.events[event];
      assert.ok(texts.name && texts.tagline && texts.story, `${code}.${event}`);
      assert.equal(texts.titles.length, theme.titleCount, `${code}.${event} títulos`);
      for (const room of theme.rooms) assert.ok(dict.rooms[room]?.name && dict.rooms[room]?.in, `${code} sala ${room}`);
      for (const person of [...theme.suspects, ...theme.victims]) assert.ok(dict.roles[person.role], `${code} papel ${person.role}`);
      for (const object of [...theme.occupiable, ...theme.blocking]) {
        assert.ok(dict.objects[object]?.a && dict.objects[object]?.many, `${code} mueble ${object}`);
        if (OBJECTS[object].occupiable) assert.ok(dict.objects[object].on, `${code} mueble ${object} (on)`);
      }
      const rules = rulesFor({ event }, code);
      assert.equal(rules.length, 5);
      assert.ok(rules.every((rule) => typeof rule === 'string' && !rule.includes('undefined')), `${code}.${event} reglas`);
      assert.equal(storyFor({ event }, code), texts.story);
    }
  });

  test(`[${code}] las pistas de los eventos son frases completas`, () => {
    for (const event of Object.keys(THEMES)) {
      for (const difficulty of ['facil', 'media', 'dificil']) {
        const puzzle = generatePuzzle(difficulty, 9100, event);
        assert.ok(caseTitle(puzzle, code).title);
        for (let i = 0; i < puzzle.people.length; i++) assert.ok(personText(puzzle, i, code).name, `${code} ${event} persona ${i}`);
        for (const clue of puzzle.clues) {
          const text = clueText(puzzle, clue, code);
          assert.match(text, /^[A-ZÁÉÍÓÚÀÂÊÔÕÇÑÈ][^]*\.$/u, `${code}: ${text}`);
          assert.doesNotMatch(text, /undefined|NaN|\$\{|\s{2}/, `${code}: ${text}`);
        }
      }
    }
  });
}

for (const code of LOCALE_ORDER) {
  test(`[${code}] cada evento ten introdución, fontes das pistas e epílogo`, () => {
    const reference = STORY_LOCALES.gl;
    const stories = STORY_LOCALES[code];
    assert.deepEqual(keys(stories), keys(reference));
    for (const event of Object.keys(THEMES)) {
      for (const edition of [null, 2027]) {
        const puzzle = { ...generatePuzzle('dificil', 8800, event), edition };
        const texts = eventText(event, code, edition);
        assert.equal(texts.frames.length, 8, `${code}.${event} fontes`);
        assert.equal(texts.titles.length, THEMES[event].titleCount, `${code}.${event} títulos`);
        const intro = introFor(puzzle, code);
        assert.equal(intro.length, 3, `${code}.${event} introdución`);
        for (const text of [...intro, epilogueFor(puzzle, code)]) {
          assert.ok(text.length > 40 && !/undefined|\$\{/.test(text), `${code}.${event}: ${text}`);
        }
        puzzle.clues.forEach((clue, index) => {
          const text = clueDisplay(puzzle, clue, index, code);
          assert.match(text, /^[A-ZÁÉÍÓÚÀÂÊÔÕÇÑÈÉÎÜ][^]*\.$/u, `${code}: ${text}`);
          assert.doesNotMatch(text, /undefined|\s{2}/, `${code}: ${text}`);
        });
      }
    }
    // A homenaxe só aparece na edición que a ten.
    const neira = eventText('letras', code, 2027);
    assert.match(neira.intro({ victim: { name: 'X', role: 'r', gender: 'f' } }).join(' '), /Neira Vilas/);
    assert.doesNotMatch(eventText('letras', code, 2028).intro({ victim: { name: 'X', role: 'r', gender: 'f' } }).join(' '), /Neira Vilas/);
  });
}

test('as fontes das pistas seguen a mesma orde en todas as linguas e non se repiten antes de tempo', () => {
  const puzzle = { ...generatePuzzle('dificil', 5151, 'nadal'), edition: 2026 };
  const order = (code) => puzzle.clues.map((clue, i) => LOCALES[code].stories.nadal.frames.findIndex((frame) => clueDisplay(puzzle, clue, i, code).startsWith(frame)));
  const gl = order('gl');
  for (const code of LOCALE_ORDER) assert.deepEqual(order(code), gl, code);
  assert.equal(new Set(gl.slice(0, 8)).size, Math.min(8, gl.length));
});
