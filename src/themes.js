// Escenarios de los casos: habitaciones, personajes y muebles (solo identificadores y emojis;
// los textos de cada idioma están en src/i18n). «casa» es el escenario de siempre; el resto,
// uno por evento de temporada (ver src/events.js).

// Muebles: los ocupables llevan la postura con la que se usan (para «sentada en» / «tumbada en»).
export const OBJECT_DEFS = {
  silla: { emoji: '🪑', occupiable: true, pose: 'sit' },
  sofa: { emoji: '🛋️', occupiable: true, pose: 'sit' },
  cama: { emoji: '🛏️', occupiable: true, pose: 'lie' },
  planta: { emoji: '🪴', occupiable: false },
  estanteria: { emoji: '📚', occupiable: false },
  tele: { emoji: '📺', occupiable: false },
  piano: { emoji: '🎹', occupiable: false },
  // Nadal
  arbore: { emoji: '🎄', occupiable: false },
  agasallos: { emoji: '🎁', occupiable: false },
  boneco: { emoji: '⛄', occupiable: false },
  vela: { emoji: '🕯️', occupiable: false },
  // Samaín
  cadaleito: { emoji: '⚰️', occupiable: true, pose: 'lie' },
  cabaza: { emoji: '🎃', occupiable: false },
  lousa: { emoji: '🪦', occupiable: false },
  aranheira: { emoji: '🕸️', occupiable: false },
  // Verán
  piragua: { emoji: '🛶', occupiable: true, pose: 'sit' },
  parasol: { emoji: '⛱️', occupiable: false },
  palmeira: { emoji: '🌴', occupiable: false },
  balon: { emoji: '🏐', occupiable: false },
  balde: { emoji: '🪣', occupiable: false },
  // Volta ao cole
  mapa: { emoji: '🗺️', occupiable: false },
  probetas: { emoji: '🧪', occupiable: false },
  ordenador: { emoji: '🖥️', occupiable: false },
  canastra: { emoji: '🏀', occupiable: false },
  // Entroido
  barril: { emoji: '🛢️', occupiable: true, pose: 'sit' },
  tambor: { emoji: '🥁', occupiable: false },
  choca: { emoji: '🔔', occupiable: false },
  mascara: { emoji: '🎭', occupiable: false },
  filloas: { emoji: '🥞', occupiable: false },
  // Letras Galegas
  butaca: { emoji: '💺', occupiable: true, pose: 'sit' },
  xornais: { emoji: '🗞️', occupiable: false },
  manuscritos: { emoji: '📜', occupiable: false },
  impresora: { emoji: '🖨️', occupiable: false },
  reloxo: { emoji: '🕰️', occupiable: false },
};

// Nombres para los personajes de los eventos (se eligen según el género del papel).
export const NAME_POOL = {
  f: ['alba', 'clara', 'elena', 'gloria', 'ines', 'julia', 'nora', 'lucia', 'sara', 'olga', 'marta', 'rosalia'],
  m: ['bruno', 'diego', 'felix', 'hugo', 'marcos', 'andres', 'martin', 'tomas', 'roque', 'carlos', 'victor'],
};

const role = (id, emoji, gender) => ({ role: id, emoji, gender });

export const THEMES = {
  nadal: {
    rooms: ['cocina', 'comedor', 'salon', 'dormitorio', 'desvan', 'bodega', 'vestibulo', 'nadal.xardin', 'nadal.despensa', 'galeria'],
    occupiable: ['silla', 'sofa', 'cama'],
    blocking: ['arbore', 'agasallos', 'boneco', 'vela', 'piano'],
    suspects: [
      role('nadal.apalpador', '🧔', 'm'), role('nadal.papanoel', '🎅', 'm'), role('nadal.axudante', '🧝‍♀️', 'f'),
      role('nadal.pasteleira', '👩‍🍳', 'f'), role('nadal.coralista', '👩‍🎤', 'f'), role('nadal.cunado', '🙋‍♂️', 'm'),
      role('nadal.avoa', '👵', 'f'), role('nadal.vecina', '👩‍🦰', 'f'), role('nadal.pastor', '👨‍🌾', 'm'),
      role('nadal.gaiteiro', '👨‍🎤', 'm'),
    ],
    victims: [role('nadal.tio', '👴', 'm'), role('nadal.anfitrioa', '🤶', 'f')],
    titleCount: 4,
  },
  samain: {
    rooms: ['samain.capela', 'samain.cripta', 'samain.cemiterio', 'samain.horta', 'cocina', 'desvan', 'bodega', 'biblioteca', 'vestibulo', 'galeria'],
    occupiable: ['silla', 'cama', 'cadaleito'],
    blocking: ['cabaza', 'lousa', 'aranheira', 'vela'],
    suspects: [
      role('samain.meiga', '🧙‍♀️', 'f'), role('samain.garda', '👷‍♂️', 'm'), role('samain.curandeira', '👩‍🦳', 'f'),
      role('samain.sancristan', '👨‍🦲', 'm'), role('samain.vampiro', '🧛‍♂️', 'm'), role('samain.vampira', '🧛‍♀️', 'f'),
      role('samain.zombi', '🧟‍♂️', 'm'), role('samain.bruxo', '🧙‍♂️', 'm'), role('samain.castaneira', '👩‍🌾', 'f'),
      role('samain.investigadora', '🕵️‍♀️', 'f'),
    ],
    victims: [role('samain.marques', '🧓', 'm'), role('samain.baronesa', '👸', 'f')],
    titleCount: 4,
  },
  veran: {
    rooms: ['veran.praia', 'veran.terraza', 'veran.piscina', 'veran.caseta', 'veran.quiosco', 'veran.duchas', 'veran.dunas', 'cocina', 'dormitorio', 'salon'],
    occupiable: ['silla', 'cama', 'piragua'],
    blocking: ['parasol', 'palmeira', 'balon', 'balde'],
    suspects: [
      role('veran.surfista', '🏄‍♂️', 'm'), role('veran.socorrista', '🏊‍♀️', 'f'), role('veran.xeadeiro', '👨‍🍳', 'm'),
      role('veran.turista', '👩‍🦱', 'f'), role('veran.pescador', '🧔', 'm'), role('veran.ciclista', '🚴‍♀️', 'f'),
      role('veran.ioga', '🧘‍♀️', 'f'), role('veran.musico', '👨‍🎤', 'm'), role('veran.fotografa', '👩‍🎨', 'f'),
    ],
    victims: [role('veran.dono', '👨‍💼', 'm'), role('veran.actriz', '💃', 'f')],
    titleCount: 4,
  },
  volta: {
    rooms: ['volta.aula', 'biblioteca', 'volta.patio', 'volta.ximnasio', 'volta.laboratorio', 'comedor', 'volta.profesores', 'volta.conserxaria', 'volta.secretaria', 'volta.musica'],
    occupiable: ['silla', 'sofa'],
    blocking: ['mapa', 'probetas', 'ordenador', 'estanteria', 'piano', 'canastra'],
    suspects: [
      role('volta.mestra', '👩‍🏫', 'f'), role('volta.profesor', '👨‍🏫', 'm'), role('volta.conserxe', '👨‍🔧', 'm'),
      role('volta.cocineira', '👩‍🍳', 'f'), role('volta.xefe', '👨‍💼', 'm'), role('volta.orientadora', '👩‍💼', 'f'),
      role('volta.ximnasia', '🏃‍♀️', 'f'), role('volta.ciencias', '👩‍🔬', 'f'), role('volta.musica', '👨‍🎤', 'm'),
      role('volta.condutor', '👨‍✈️', 'm'),
    ],
    victims: [role('volta.director', '🧓', 'm'), role('volta.directora', '👩‍🦳', 'f')],
    titleCount: 4,
  },
  entroido: {
    rooms: ['entroido.praza', 'entroido.taberna', 'entroido.comparsa', 'entroido.rua', 'entroido.concello', 'entroido.mercado', 'entroido.forno', 'cocina', 'bodega', 'salon'],
    occupiable: ['silla', 'sofa', 'barril'],
    blocking: ['tambor', 'choca', 'mascara', 'filloas'],
    suspects: [
      role('entroido.peliqueiro', '🦹‍♂️', 'm'), role('entroido.cigarron', '🦸‍♂️', 'm'), role('entroido.boteiro', '🤹‍♂️', 'm'),
      role('entroido.pallaso', '🤡', 'm'), role('entroido.gaiteira', '👩‍🎤', 'f'), role('entroido.cocineira', '👩‍🍳', 'f'),
      role('entroido.taberneiro', '🧔', 'm'), role('entroido.alcaldesa', '👩‍💼', 'f'), role('entroido.costureira', '👩‍🦰', 'f'),
      role('entroido.bailarin', '🕺', 'm'),
    ],
    victims: [role('entroido.presidente', '🧓', 'm'), role('entroido.raina', '👸', 'f')],
    titleCount: 4,
  },
  letras: {
    rooms: ['letras.lectura', 'letras.arquivo', 'letras.imprenta', 'letras.libraria', 'letras.auditorio', 'letras.cafe', 'letras.redaccion', 'biblioteca', 'despacho', 'vestibulo'],
    occupiable: ['silla', 'sofa', 'butaca'],
    blocking: ['estanteria', 'xornais', 'manuscritos', 'impresora', 'reloxo'],
    suspects: [
      role('letras.poeta', '👩‍🎨', 'f'), role('letras.editora', '👩‍💼', 'f'), role('letras.impresor', '👨‍🏭', 'm'),
      role('letras.tradutora', '👩‍💻', 'f'), role('letras.ilustrador', '👨‍🎨', 'm'), role('letras.bibliotecaria', '👩‍🏫', 'f'),
      role('letras.critico', '🧔', 'm'), role('letras.xornalista', '👨‍💻', 'm'), role('letras.libreira', '👩‍🦳', 'f'),
      role('letras.rapsodo', '👨‍🎤', 'm'),
    ],
    victims: [role('letras.editor', '👴', 'm'), role('letras.mecenas', '👸', 'f')],
    titleCount: 4,
  },
};
