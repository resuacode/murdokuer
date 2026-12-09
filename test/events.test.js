import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENTS, activeEvent, endDate, eventEdition, honoreeFor, isInWindow, stampEdition } from '../src/events.js';
import { EVENT_LEVELS, clueHolds, countSolutions, generatePuzzle, OBJECTS } from '../src/puzzle.js';
import { THEMES } from '../src/themes.js';

const on = (iso) => new Date(`${iso}T12:00:00`);
const id = (iso, options) => activeEvent(on(iso), options)?.id ?? null;

test('cada evento se activa entre sus fechas, ambos días incluidos', () => {
  assert.equal(id('2026-12-01'), 'nadal');
  assert.equal(id('2027-01-15'), 'nadal');
  assert.equal(id('2027-01-16'), null);
  assert.equal(id('2026-11-30'), null);
  assert.equal(id('2026-10-01'), 'samain');
  assert.equal(id('2026-11-15'), 'samain');
  assert.equal(id('2026-11-16'), null);
  assert.equal(id('2026-07-01'), 'veran');
  assert.equal(id('2026-08-31'), 'veran');
  assert.equal(id('2026-09-20'), 'volta');
  assert.equal(id('2026-09-21'), null);
  assert.equal(id('2027-02-01'), 'entroido');
  assert.equal(id('2028-02-29'), 'entroido');
  assert.equal(id('2027-03-01'), 'entroido');
  assert.equal(id('2027-03-02'), null);
  assert.equal(id('2027-05-17'), 'letras');
  assert.equal(id('2027-06-01'), 'letras');
  assert.equal(id('2027-06-02'), null);
  assert.equal(id('2027-04-10'), null);
});

test('si dos eventos coinciden, gana el que acaba de empezar', () => {
  assert.equal(id('2026-09-01'), 'volta');
});

test('un evento desactivado no aparece, y ?evento= lo previsualiza igualmente', () => {
  const events = EVENTS.map((event) => (event.id === 'nadal' ? { ...event, enabled: false } : event));
  assert.equal(id('2026-12-24', { events }), null);
  assert.equal(id('2026-12-24', { events, preview: 'nadal' }), 'nadal');
  assert.equal(id('2027-04-10', { preview: 'samain' }), 'samain');
  assert.equal(id('2027-04-10', { preview: 'inexistente' }), null);
  assert.equal(id('2026-12-24', { preview: 'none' }), null);
});

test('la fecha de fin de Nadal cae en el año siguiente', () => {
  const nadal = EVENTS.find((event) => event.id === 'nadal');
  assert.equal(endDate(nadal, on('2026-12-09')).toDateString(), on('2027-01-15').toDateString());
  assert.equal(endDate(nadal, on('2027-01-03')).toDateString(), on('2027-01-15').toDateString());
  assert.ok(isInWindow(nadal, on('2026-12-31')));
});

test('los niveles de evento son 5×5, 7×7 y 9×9', () => {
  assert.deepEqual(Object.values(EVENT_LEVELS).map((level) => level.size), [5, 7, 9]);
});

for (const event of Object.keys(THEMES)) {
  test(`[${event}] los tres niveles generan casos coherentes con solución única`, () => {
    const theme = THEMES[event];
    for (const [difficulty, settings] of Object.entries(EVENT_LEVELS)) {
      for (let i = 0; i < (settings.size > 7 ? 2 : 4); i++) {
        const puzzle = generatePuzzle(difficulty, 50000 + i, event);
        assert.equal(puzzle.event, event);
        assert.equal(puzzle.size, settings.size);
        assert.equal(new Set(puzzle.people.map((p) => p.emoji)).size, settings.size, 'emojis distintos');
        assert.equal(new Set(puzzle.people.map((p) => p.id)).size, settings.size, 'nombres distintos');
        assert.ok(puzzle.rooms.every((room) => theme.rooms.includes(room)));
        for (const row of puzzle.objects) for (const object of row) if (object) assert.ok([...theme.occupiable, ...theme.blocking].includes(object));
        for (const { row, col } of puzzle.solution) {
          const object = puzzle.objects[row][col];
          assert.ok(!object || OBJECTS[object].occupiable);
        }
        for (const clue of puzzle.clues) assert.ok(clueHolds(puzzle, clue, puzzle.solution), JSON.stringify(clue));
        if (settings.size >= 7) assert.ok(puzzle.clues.every((clue) => clue.type !== 'row' && clue.type !== 'col'));
        assert.equal(countSolutions(puzzle), 1);
      }
    }
  });
}

test('el mismo número de caso da casos distintos con y sin evento, y el mismo con el mismo evento', () => {
  const plain = generatePuzzle('media', 123456);
  const nadal = generatePuzzle('media', 123456, 'nadal');
  assert.notDeepEqual(plain.roomGrid, nadal.roomGrid);
  assert.deepEqual(generatePuzzle('media', 123456, 'nadal'), nadal);
  assert.notDeepEqual(generatePuzzle('media', 123456, 'samain').roomGrid, nadal.roomGrid);
});

test('o Día das Letras Galegas de 2027 está dedicado a Neira Vilas', () => {
  const letras = EVENTS.find((event) => event.id === 'letras');
  assert.equal(eventEdition(letras, on('2026-12-09')), 2027);
  assert.equal(eventEdition(letras, on('2027-05-17')), 2027);
  assert.equal(eventEdition(letras, on('2027-06-02')), 2028);
  assert.equal(honoreeFor('letras', 2027), 'neira');
  assert.equal(honoreeFor('letras', 2028), null);
  assert.equal(honoreeFor('nadal', 2027), null);
  assert.equal(stampEdition({ event: 'letras' }, '2027').edition, 2027);
  assert.equal(stampEdition({}).edition, undefined);
});
