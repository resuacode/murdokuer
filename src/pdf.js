import { jsPDF } from 'jspdf';
import { OBJECTS, cellLabel } from './puzzle.js';
import { ROOM_COLORS, clueEmoji, labelCells, letter } from './board.js';
import { caseTitle, clueDisplay, dictionary, epilogueFor, eventText, introFor, levelName, objectText, personText, roomText, rulesFor, slug, storyFor } from './i18n/content.js';
import { locale } from './i18n/index.js';
import { findEvent } from './events.js';

const INK = '#232b28';
const GREEN = '#426b5a';
const MUTED = '#6f7971';
const LINE = '#bfc9bf';
const RED = '#8c3b3b';

// jsPDF no sabe pintar emojis con sus fuentes estándar: se dibujan en un canvas y se insertan como imagen.
const emojiImages = new Map();
function emojiImage(emoji) {
  if (!emojiImages.has(emoji)) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const context = canvas.getContext('2d');
    context.font = '104px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(emoji, 64, 70);
    emojiImages.set(emoji, canvas.toDataURL('image/png'));
  }
  return emojiImages.get(emoji);
}

function createWriter(pdf) {
  const text = (value, x, y, size, color = INK, style = 'normal', options) => {
    pdf.setFont('helvetica', style);
    pdf.setFontSize(size);
    pdf.setTextColor(color);
    pdf.text(value, x, y, options);
  };
  const emoji = (value, x, y, size) => pdf.addImage(emojiImage(value), 'PNG', x, y, size, size, `emoji-${value}`);
  // Bloque de texto ajustado al ancho; devuelve la nueva coordenada y.
  const paragraph = (value, x, y, width, size, color = INK, style = 'normal') => {
    pdf.setFont('helvetica', style);
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(value, width);
    text(lines, x, y, size, color, style);
    return y + lines.length * size * 0.42;
  };
  return { text, emoji, paragraph };
}

function pageFrame(pdf, write, puzzle, pageLabel, heading, code) {
  // Edición especial: franja de color del evento en la parte superior de la hoja.
  if (puzzle.event) {
    const event = findEvent(puzzle.event);
    const label = dictionary(code).ui.eventBadge(eventText(puzzle.event, code, puzzle.edition ?? null).name);
    pdf.setFillColor(event.accent);
    pdf.rect(0, 0, 297, 8, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    const width = pdf.getTextWidth(label);
    write.emoji(event.emoji, 148.5 - width / 2 - 6, 1.6, 4.8);
    write.text(label, 148.5 + 1, 5.4, 7.5, '#ffffff', 'bold', { align: 'center' });
  }
  write.text(`MURDOKUER  /  ${dictionary(code).ui.caseNumber(puzzle.caseNumber)}`, 18, 16, 9, INK, 'bold');
  write.text(heading, 279, 16, 8, GREEN, 'bold', { align: 'right' });
  pdf.setDrawColor(LINE);
  pdf.setLineWidth(0.2);
  pdf.line(18, 20, 279, 20);
  pdf.line(18, 193, 279, 193);
  write.text(pageLabel, 279, 199, 8, MUTED, 'bold', { align: 'right' });
}

function drawBoard(pdf, write, puzzle, { x, y, width, showSolution, code }) {
  const { size } = puzzle;
  const cell = width / size;
  const labels = labelCells(puzzle, code);
  const occupant = new Map(puzzle.solution.map((pos, index) => [`${pos.row},${pos.col}`, index]));
  for (let i = 0; i < size; i++) {
    write.text(letter(i), x + i * cell + cell / 2, y - 2.5, 9, MUTED, 'bold', { align: 'center' });
    write.text(String(i + 1), x - 4, y + i * cell + cell / 2 + 1.2, 9, MUTED, 'bold', { align: 'center' });
  }
  puzzle.roomGrid.forEach((row, r) => row.forEach((room, c) => {
    const cx = x + c * cell;
    const cy = y + r * cell;
    pdf.setFillColor(ROOM_COLORS[room % ROOM_COLORS.length]);
    pdf.rect(cx, cy, cell, cell, 'F');
    const label = labels.get(`${r},${c}`);
    if (label) {
      // El nombre de la habitación pasa a dos líneas antes de encogerse, y nunca baja de 3,4 pt
      // (p. ej. «SALLE DES PROFESSEURS» en un plano de 9 × 9).
      const text = label.toUpperCase();
      const room = cell - 2;
      let fontSize = size > 6 ? 4.2 : size > 5 ? 5 : 5.5;
      pdf.setFont('helvetica', 'bold');
      // Reparte por palabras (nunca parte una palabra) en una o dos líneas que quepan.
      const fits = (sizeTry) => {
        pdf.setFontSize(sizeTry);
        const lines = [];
        for (const word of text.split(' ')) {
          const last = lines.length ? `${lines[lines.length - 1]} ${word}` : null;
          if (last && pdf.getTextWidth(last) <= room) lines[lines.length - 1] = last;
          else lines.push(word);
        }
        return lines.length <= 2 && lines.every((line) => pdf.getTextWidth(line) <= room) ? lines : null;
      };
      let lines = fits(fontSize);
      while (!lines && fontSize > 3.4) {
        fontSize -= 0.2;
        lines = fits(fontSize);
      }
      while (!lines && fontSize > 2.6) {
        fontSize -= 0.2;
        lines = fits(fontSize);
      }
      lines ??= [text];
      write.text(lines, cx + 1, cy + 2.8, fontSize, GREEN, 'bold', { lineHeightFactor: 1.05 });
    }
    const object = puzzle.objects[r][c];
    const person = showSolution ? occupant.get(`${r},${c}`) : undefined;
    if (person !== undefined) {
      if (object) write.emoji(OBJECTS[object].emoji, cx + cell * 0.68, cy + cell * 0.68, cell * 0.28);
      if (person === puzzle.murderer || person === puzzle.victim) {
        pdf.setDrawColor(person === puzzle.victim ? RED : GREEN);
        pdf.setLineWidth(0.8);
        pdf.rect(cx + 1.2, cy + 1.2, cell - 2.4, cell - 2.4, 'S');
      }
      write.emoji(puzzle.people[person].emoji, cx + cell * 0.2, cy + cell * 0.2, cell * 0.6);
    } else if (object) {
      const emojiSize = cell * 0.5;
      write.emoji(OBJECTS[object].emoji, cx + (cell - emojiSize) / 2, cy + (cell - emojiSize) / 2 + cell * 0.05, emojiSize);
    }
  }));
  // Rejilla fina y muros entre habitaciones.
  pdf.setDrawColor('#8c978e');
  pdf.setLineWidth(0.15);
  for (let i = 1; i < size; i++) {
    pdf.line(x + i * cell, y, x + i * cell, y + size * cell);
    pdf.line(x, y + i * cell, x + size * cell, y + i * cell);
  }
  pdf.setDrawColor(INK);
  pdf.setLineWidth(0.9);
  pdf.rect(x, y, size * cell, size * cell, 'S');
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const room = puzzle.roomGrid[r][c];
      if (c + 1 < size && puzzle.roomGrid[r][c + 1] !== room) pdf.line(x + (c + 1) * cell, y + r * cell, x + (c + 1) * cell, y + (r + 1) * cell);
      if (r + 1 < size && puzzle.roomGrid[r + 1][c] !== room) pdf.line(x + c * cell, y + (r + 1) * cell, x + (c + 1) * cell, y + (r + 1) * cell);
    }
  }
}

function drawPeople(pdf, write, puzzle, { x, y, width, code }) {
  const count = puzzle.people.length;
  // 7–8 personas: 4 columnas; 9 personas: 3 × 3 con filas algo más bajas para no pisar el pie.
  const columns = count === 7 || count === 8 ? 4 : 3;
  const rowHeight = count > 8 ? 9.5 : 11;
  const column = width / columns;
  const victimTag = dictionary(code).ui.victimTag;
  puzzle.people.forEach((_, index) => {
    const person = personText(puzzle, index, code);
    const px = x + (index % columns) * column;
    const py = y + Math.floor(index / columns) * rowHeight;
    write.emoji(person.emoji, px, py, 8);
    write.text(person.name, px + 9.5, py + 3.6, 9, person.victim ? RED : INK, 'bold');
    // El papel se encoge si no cabe en su columna («a investigadora do paranormal»).
    const role = person.victim ? `${person.role} (${victimTag})` : person.role;
    let size = columns > 3 ? 6 : 7;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    const available = column - 10.5;
    const roleWidth = pdf.getTextWidth(role);
    if (roleWidth > available) size = Math.max(4.5, size * (available / roleWidth));
    write.text(role, px + 9.5, py + 7.4, size, MUTED);
  });
  return y + Math.ceil(count / columns) * rowHeight;
}

const LEFT = 18;
const LEFT_WIDTH = 132;
const BOARD_X = 170;
const BOARD_WIDTH = 106;
const BOTTOM = 189;

// Pie de la primera hoja: enlace para jugar el caso en línea.
function footerLink(pdf, write, ui, onlineUrl) {
  if (!onlineUrl) {
    write.text(ui.paperFooter, LEFT, 199, 8, MUTED, 'bold');
    return;
  }
  const lead = `${ui.pdfPlayOnline} `;
  write.text(lead, LEFT, 199, 7, MUTED, 'bold');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7);
  const offset = pdf.getTextWidth(lead);
  pdf.setTextColor(GREEN);
  pdf.textWithLink(onlineUrl, LEFT + offset + 1.2, 199, { url: onlineUrl });
}

// Coloca las pistas entre `top` y BOTTOM: prueba tamaños de letra en una columna y, si no
// caben, en dos. `before` añade la altura de lo que va encima (las reglas, en el caso normal).
function layoutClues(pdf, texts, { top, before = () => 0, maxSize = 9 }) {
  const gaps = (size) => ({ rule: size < 8 ? 0.8 : 1.2, clue: size < 8 ? 1.4 : 1.8 });
  const plan = (size, columns) => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    const lineHeight = size * 0.42;
    const cursor = top + before(size, lineHeight, gaps(size).rule);
    const columnWidth = columns === 1 ? LEFT_WIDTH : (LEFT_WIDTH - 5) / 2;
    const positions = [];
    let column = 0;
    let cy = cursor;
    for (const text of texts) {
      const height = Math.max(pdf.splitTextToSize(text, columnWidth - 8).length * lineHeight, size * 0.55 * 0.6) + gaps(size).clue;
      if (cy + height - gaps(size).clue > BOTTOM) {
        if (column + 1 >= columns) return null;
        column += 1;
        cy = cursor;
      }
      positions.push({ x: LEFT + column * (columnWidth + 5), y: cy, width: columnWidth });
      cy += height;
    }
    return { size, positions, ruleGap: gaps(size).rule };
  };
  let layout = null;
  for (let size = maxSize; size >= 7 && !layout; size -= 0.5) layout = plan(size, 1);
  for (let size = 8.5; size >= 6 && !layout; size -= 0.5) layout = plan(size, 2);
  return layout ?? plan(6, 2) ?? plan(5.5, 2);
}

function drawClues(write, puzzle, texts, layout) {
  const emojiSize = layout.size * 0.55;
  puzzle.clues.forEach((clue, clueIndex) => {
    const spot = layout.positions[clueIndex];
    write.emoji(clueEmoji(puzzle, clue), spot.x, spot.y - emojiSize * 0.7, emojiSize);
    write.paragraph(texts[clueIndex], spot.x + 8, spot.y, spot.width - 8, layout.size);
  });
}

// Plano, implicados y la línea para escribir el nombre de la persona culpable (columna derecha).
function drawBoardColumn(pdf, write, puzzle, ui, code, { heading = ui.boardHeading, showPeople = true } = {}) {
  write.text(heading, BOARD_X, 30, 9, GREEN, 'bold');
  write.text(ui.thinkCalm, BOARD_X + BOARD_WIDTH, 30, 8, MUTED, 'normal', { align: 'right' });
  drawBoard(pdf, write, puzzle, { x: BOARD_X, y: 38, width: BOARD_WIDTH, code });
  if (!showPeople) return;
  write.text(ui.peopleHeading, BOARD_X, 152, 9, GREEN, 'bold');
  const peopleEnd = drawPeople(pdf, write, puzzle, { x: BOARD_X, y: 155, width: BOARD_WIDTH, code });
  const answerY = Math.max(peopleEnd + 5, 185);
  write.text(ui.pdfCulpritLine, BOARD_X, answerY, 8, INK, 'bold');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  const lineStart = BOARD_X + pdf.getTextWidth(ui.pdfCulpritLine) + 3;
  pdf.setDrawColor(INK);
  pdf.setLineWidth(0.3);
  pdf.line(lineStart, answerY + 0.5, BOARD_X + BOARD_WIDTH, answerY + 0.5);
}

// Hoja de la solución (con el epílogo en los eventos).
function drawSolution(pdf, write, puzzle, ui, code, pageLabel) {
  const { title, subtitle } = caseTitle(puzzle, code);
  pageFrame(pdf, write, puzzle, pageLabel, ui.pdfSolutionHeading, code);
  write.text(ui.paperFooter, LEFT, 199, 8, MUTED, 'bold');
  const murderer = personText(puzzle, puzzle.murderer, code);
  const victim = personText(puzzle, puzzle.victim, code);
  const crimeRoom = roomText(puzzle, puzzle.crimeRoom, code);
  write.text(ui.pdfSolution, LEFT, 30, 9, GREEN, 'bold');
  write.text(`${title} ${subtitle}`, LEFT, 41, 16, INK, 'bold');
  write.emoji(murderer.emoji, LEFT, 49, 16);
  write.text(ui.pdfCulprit(murderer.gender), LEFT + 20, 54, 8, GREEN, 'bold');
  write.text(`${murderer.name}, ${murderer.role}`, LEFT + 20, 61, 16, INK, 'bold');
  let y = write.paragraph(ui.pdfExplanation(murderer.name, victim.name, crimeRoom.in), LEFT, 74, LEFT_WIDTH, 10, MUTED) + 5;
  const epilogue = epilogueFor(puzzle, code);
  if (epilogue) {
    write.text(ui.epilogueTitle, LEFT, y, 9, GREEN, 'bold');
    y = write.paragraph(epilogue, LEFT, y + 5, LEFT_WIDTH, 9.5, INK) + 5;
  }
  write.text(ui.pdfWhere, LEFT, y, 9, GREEN, 'bold');
  y += 6;
  const rowHeight = Math.min(puzzle.people.length > 6 ? 7.5 : 8.5, (BOTTOM - y) / puzzle.people.length);
  puzzle.people.forEach((_, personIndex) => {
    const person = personText(puzzle, personIndex, code);
    const pos = puzzle.solution[personIndex];
    const room = roomText(puzzle, puzzle.roomGrid[pos.row][pos.col], code);
    const object = puzzle.objects[pos.row][pos.col];
    write.emoji(person.emoji, LEFT, y - 4.5, 6);
    write.text(cellLabel(pos), LEFT + 9, y, 10, INK, 'bold');
    const detail = ui.pdfWhereDetail({ name: person.name, victim: person.victim, room: room.name, on: object ? objectText(object, code).on : '' });
    write.text(detail, LEFT + 20, y, 10, person.victim ? RED : INK);
    y += rowHeight;
  });
  write.text(ui.pdfSolvedBoard, BOARD_X, 30, 9, GREEN, 'bold');
  drawBoard(pdf, write, puzzle, { x: BOARD_X, y: 38, width: BOARD_WIDTH, showSolution: true, code });
  write.text(ui.pdfLegend, BOARD_X, 152, 8, MUTED);
}

const pad = (n) => String(n).padStart(2, '0');

// Caso normal: el caso en una página y la solución en la siguiente.
function addCase(pdf, write, puzzle, onlineUrl, { index, total, code = locale() } = {}) {
  if (puzzle.event) {
    addEventCase(pdf, write, puzzle, onlineUrl, { index, total, code });
    return;
  }
  const ui = dictionary(code).ui;
  const rules = rulesFor(puzzle, code);
  const story = storyFor(puzzle, code);
  const { title, subtitle } = caseTitle(puzzle, code);
  const clues = puzzle.clues.map((clue, clueIndex) => clueDisplay(puzzle, clue, clueIndex, code));
  const booklet = total > 1;
  const level = levelName(puzzle.difficulty, code).toUpperCase();

  pageFrame(pdf, write, puzzle, booklet ? ui.pdfStatement(pad(index + 1), pad(total)) : '01 / 02', ui.pdfCaseHeading(level, puzzle.size), code);
  footerLink(pdf, write, ui, onlineUrl);
  write.text(ui.caseLabel, LEFT, 30, 9, GREEN, 'bold');
  write.text(title, LEFT, 41, 22, INK, 'bold');
  write.text(subtitle, LEFT, 50, 22, GREEN, 'italic');
  let y = write.paragraph(story, LEFT, 58, LEFT_WIDTH, 9.5, MUTED) + 4;

  // Reglas y pistas comparten la columna izquierda.
  const layout = layoutClues(pdf, clues, {
    top: y,
    before: (size, lineHeight, ruleGap) => 5 + rules.reduce((sum, rule) => sum + pdf.splitTextToSize(rule, LEFT_WIDTH - 6).length * lineHeight + ruleGap, 0) + 3 + 5,
  });
  write.text(ui.rulesHeading, LEFT, y, 9, GREEN, 'bold');
  y += 5;
  rules.forEach((rule, ruleIndex) => {
    write.text(`${ruleIndex + 1}.`, LEFT, y, layout.size, GREEN, 'bold');
    y = write.paragraph(rule, LEFT + 6, y, LEFT_WIDTH - 6, layout.size) + layout.ruleGap;
  });
  y += 3;
  write.text(ui.cluesHeading, LEFT, y, 9, GREEN, 'bold');
  drawClues(write, puzzle, clues, layout);
  drawBoardColumn(pdf, write, puzzle, ui, code);

  pdf.addPage();
  drawSolution(pdf, write, puzzle, ui, code, booklet ? ui.pdfAnswer(pad(index + 1), pad(total)) : '02 / 02');
}

// Caso de evento: cuatro páginas (dos hojas a doble cara).
// 1) introducción, reglas e implicados; 2) pistas y plano; 3) notas y plano en blanco; 4) solución.
function addEventCase(pdf, write, puzzle, onlineUrl, { index, total, code }) {
  const ui = dictionary(code).ui;
  const rules = rulesFor(puzzle, code);
  const intro = introFor(puzzle, code);
  const { title, subtitle } = caseTitle(puzzle, code);
  const clues = puzzle.clues.map((clue, clueIndex) => clueDisplay(puzzle, clue, clueIndex, code));
  const booklet = total > 1;
  const label = (pageNumber, bookletLabel) => (booklet ? bookletLabel(pad(index + 1), pad(total)) : `${pad(pageNumber)} / 04`);
  const level = levelName(puzzle.difficulty, code).toUpperCase();
  const heading = ui.pdfCaseHeading(level, puzzle.size);

  // Página 1: el caso.
  pageFrame(pdf, write, puzzle, label(1, ui.pdfStatement), heading, code);
  footerLink(pdf, write, ui, onlineUrl);
  write.text(ui.caseLabel, LEFT, 30, 9, GREEN, 'bold');
  write.text(title, LEFT, 41, 22, INK, 'bold');
  write.text(subtitle, LEFT, 50, 22, GREEN, 'italic');
  // Tamaño de letra con el que la introducción y las reglas caben en la columna.
  const height = (size) => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(size);
    const lines = (texts, width) => texts.reduce((sum, text) => sum + pdf.splitTextToSize(text, width).length, 0);
    return lines(intro, LEFT_WIDTH) * size * 0.45 + intro.length * 2.5 + 10 + lines(rules, LEFT_WIDTH - 6) * 8.5 * 0.42 + rules.length * 1.2;
  };
  let introSize = 10.5;
  while (introSize > 8 && 60 + height(introSize) > BOTTOM) introSize -= 0.5;
  let y = 60;
  for (const paragraph of intro) {
    pdf.setFontSize(introSize);
    const lines = pdf.splitTextToSize(paragraph, LEFT_WIDTH);
    write.text(lines, LEFT, y, introSize, INK, 'normal', { lineHeightFactor: 1.07 });
    y += lines.length * introSize * 0.45 + 2.5;
  }
  y += 5;
  write.text(ui.rulesHeading, LEFT, y, 9, GREEN, 'bold');
  y += 5;
  rules.forEach((rule, ruleIndex) => {
    write.text(`${ruleIndex + 1}.`, LEFT, y, 8.5, GREEN, 'bold');
    y = write.paragraph(rule, LEFT + 6, y, LEFT_WIDTH - 6, 8.5) + 1.2;
  });
  // Implicados, con más espacio que en el caso normal.
  write.text(ui.peopleHeading, BOARD_X, 30, 9, GREEN, 'bold');
  const victimTag = ui.victimTag;
  const rowHeight = Math.min(16, (BOTTOM - 38) / puzzle.people.length);
  puzzle.people.forEach((_, personIndex) => {
    const person = personText(puzzle, personIndex, code);
    const py = 36 + personIndex * rowHeight;
    write.emoji(person.emoji, BOARD_X, py, Math.min(11, rowHeight - 2));
    write.text(person.name, BOARD_X + 14, py + 4.8, 11, person.victim ? RED : INK, 'bold');
    write.text(person.victim ? `${person.role} (${victimTag})` : person.role, BOARD_X + 14, py + 9.4, 8.5, MUTED);
  });

  // Página 2: la investigación (pistas y plano).
  pdf.addPage();
  pageFrame(pdf, write, puzzle, label(2, ui.pdfInvestigation), heading, code);
  write.text(ui.paperFooter, LEFT, 199, 8, MUTED, 'bold');
  write.text(ui.cluesHeading, LEFT, 30, 9, GREEN, 'bold');
  drawClues(write, puzzle, clues, layoutClues(pdf, clues, { top: 37, maxSize: 10.5 }));
  drawBoardColumn(pdf, write, puzzle, ui, code);

  // Página 3: notas del detective y un plano en blanco para hacer pruebas.
  pdf.addPage();
  pageFrame(pdf, write, puzzle, label(3, ui.pdfNotes), heading, code);
  write.text(ui.paperFooter, LEFT, 199, 8, MUTED, 'bold');
  write.text(ui.pdfNotesTitle, LEFT, 30, 9, GREEN, 'bold');
  pdf.setDrawColor(LINE);
  pdf.setLineWidth(0.2);
  for (let lineY = 44; lineY <= BOTTOM - 2; lineY += 8) pdf.line(LEFT, lineY, LEFT + LEFT_WIDTH, lineY);
  drawBoardColumn(pdf, write, puzzle, ui, code, { heading: ui.pdfNotesBoard, showPeople: false });
  write.paragraph(ui.pdfNotesHint, BOARD_X, 154, BOARD_WIDTH, 8.5, MUTED);

  // Página 4: la solución.
  pdf.addPage();
  drawSolution(pdf, write, puzzle, ui, code, label(4, ui.pdfAnswer));
}

const newDocument = () => new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

function setMetadata(pdf, code, title) {
  pdf.setProperties({ title, creator: 'Murdokuer' });
  pdf.setLanguage?.(dictionary(code).htmlLang);
}

export function downloadPdf(puzzle, onlineUrl, code = locale()) {
  const pdf = newDocument();
  const { title, subtitle } = caseTitle(puzzle, code);
  setMetadata(pdf, code, `Murdokuer · ${title} ${subtitle}`);
  addCase(pdf, createWriter(pdf), puzzle, onlineUrl, { code });
  const levelSlug = slug([puzzle.event ? eventText(puzzle.event, code, puzzle.edition ?? null).name : '', levelName(puzzle.difficulty, code)].filter(Boolean).join(' '));
  pdf.save(dictionary(code).ui.fileCase(levelSlug, puzzle.caseNumber));
}

/**
 * Cuadernillo: cada caso en una página impar y su solución en la siguiente (doble cara).
 * Cede el hilo entre casos para que la página pueda mostrar el avance.
 */
export async function downloadBooklet(puzzles, { urlFor, filename, onProgress, signal, code = locale() } = {}) {
  const pdf = newDocument();
  const write = createWriter(pdf);
  setMetadata(pdf, code, dictionary(code).ui.pdfDocTitle(puzzles.length));
  for (const [index, puzzle] of puzzles.entries()) {
    if (signal?.aborted) throw new DOMException('Cancelado', 'AbortError');
    if (index > 0) pdf.addPage();
    addCase(pdf, write, puzzle, urlFor?.(puzzle), { index, total: puzzles.length, code });
    onProgress?.(index + 1, puzzles.length);
    await new Promise((resolve) => { setTimeout(resolve, 0); });
  }
  if (signal?.aborted) throw new DOMException('Cancelado', 'AbortError');
  pdf.save(filename);
}
