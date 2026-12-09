// Relatos de los eventos en español: introducción, fuentes de las pistas y epílogo.

const g = (person, masc, fem) => (person.gender === 'f' ? fem : masc);

export default {
  nadal: {
    intro: ({ victim }) => [
      'Es Nochebuena y la casa huele a bacalao con coliflor y a turrón. La familia se ha reunido alrededor de la mesa, el gaitero ha afinado la gaita y alguien ha colgado una estrella torcida en lo alto del árbol.',
      `Cuando llegó la hora de los regalos, ${victim.name}, ${victim.role}, no apareció. ${g(victim, 'Lo', 'La')} encontraron poco después sin vida, y desde entonces nadie se atreve a tocar el postre.`,
      'Revisa lo que cuentan la nieve, las fotos y los villancicos, coloca a cada persona en el plano y descubre quién se quedó a solas con la víctima antes de que llegue el Apalpador con su saco de castañas.',
    ],
    frames: [
      'Según las huellas en la nieve, ',
      'En las fotos de la cena se ve bien: ',
      'La vecina de enfrente, que no pierde detalle, asegura esto: ',
      'Una postal de Navidad sin firmar dice así: ',
      'Entre villancico y villancico, alguien se fijó en un detalle: ',
      'El papel de regalo rasgado delata lo siguiente: ',
      'Por las migas de turrón que quedaron en el suelo, se sabe esto: ',
      'El vídeo que grabó la sobrina lo muestra claramente: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} aprovechó el jaleo de los villancicos para quedarse a solas con ${victim.name} ${roomIn}. Al final, la sorpresa más amarga de esta Nochebuena llevaba su firma.`,
  },
  samain: {
    intro: ({ victim }) => [
      'En la noche del 31 de octubre, la vieja casa familiar se llena de calabazas encendidas, de olor a castañas asadas y de historias de ánimas. Dicen que esa noche la frontera entre los vivos y los muertos es más fina que nunca.',
      `Por la mañana, ${victim.name}, ${victim.role}, apareció sin vida, y la queimada todavía humeaba en la cocina.`,
      'Las meigas no existen, pero haberlas, haylas. Coloca a cada persona en el plano y descubre quién se quedó a solas con la víctima.',
    ],
    frames: [
      'Según el conjuro de la queimada, ',
      'A la luz de una calabaza encendida se veía bien: ',
      'La lechuza del campanario, testigo de todo, lo dejó claro: ',
      'Entre los aullidos del viento, alguien oyó esto: ',
      'En las hojas de castaño del atrio quedó la huella: ',
      'Un papel quemado a medias conserva esta frase: ',
      'Según la anciana que cuenta historias de ánimas, ',
      'En la niebla de la medianoche se distinguía lo siguiente: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} pensó que, entre tantas calabazas y disfraces, nadie ${g(murderer, 'lo', 'la')} vería a solas con ${victim.name} ${roomIn}. Pero las ánimas hablan, y las pistas también.`,
  },
  veran: {
    intro: ({ victim }) => [
      'Agosto, arena caliente y el camping lleno hasta la bandera. Los veraneantes pasan el día entre la playa, la piscina y el quiosco de los helados, y por la noche hay verbena en el paseo.',
      `Pero esta mañana, cuando bajó la marea, ${victim.name}, ${victim.role}, no volvió del arenal. Nadie recuerda bien dónde estaba cada uno, pero todos dejaron algún rastro.`,
      'Coloca a los veraneantes en el plano y descubre quién se quedó a solas con la víctima antes de que la siguiente marea borre las huellas.',
    ],
    frames: [
      'Según las huellas en la arena mojada, ',
      'En el cuaderno de guardia del puesto de socorro consta esto: ',
      'Una foto para las redes, llena de filtros, demuestra lo siguiente: ',
      'Entre el ruido de las olas, alguien oyó esto: ',
      'El vendedor de bolas de Berlín, que recorre todo el arenal, jura esto: ',
      'Según el tique del quiosco, ',
      'La toalla olvidada bajo la sombrilla delata esto: ',
      'Una gaviota muy observadora lo dejó claro: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} esperó a que todo el mundo estuviera en el agua para quedarse a solas con ${victim.name} ${roomIn}. La marea no borró todas las huellas.`,
  },
  volta: {
    intro: ({ victim }) => [
      'Mañana empieza el curso y el colegio huele a pintura fresca y a libros nuevos. El personal ha pasado la tarde preparando las aulas, colocando los horarios y llenando las pizarras de bienvenidas.',
      `Al caer la tarde, ${victim.name}, ${victim.role}, descubrió que los exámenes finales habían desaparecido. No hay ningún herido, pero sí un robo, y la clave está en saber quién estuvo a solas con ${g(victim, 'él', 'ella')}.`,
      'Coloca al personal en el plano del colegio y descubre a la persona culpable antes de que suene el timbre del primer día.',
    ],
    frames: [
      'Según el registro de la fotocopiadora, ',
      'En una nota pegada en el tablón de anuncios se puede leer: ',
      'El cuaderno de guardias del profesorado recoge esto: ',
      'Por las manchas de tiza en el suelo, se sabe esto: ',
      'Según el horario colgado en la puerta, ',
      'La cámara del patio lo grabó: ',
      'Una huella de zapatilla en el gimnasio delata esto: ',
      'En los mensajes del grupo del claustro, alguien escribió: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} se quedó a solas con ${victim.name} ${roomIn} y aprovechó un descuido para llevarse los exámenes. Aparecieron, bien guardados, en una carpeta con su nombre.`,
  },
  entroido: {
    intro: ({ victim }) => [
      'Ha llegado el Entroido y el pueblo no duerme: los cencerros de los peliqueiros suenan por la calle, las comparsas ensayan en la plaza y en el horno no dan abasto con las filloas y las orejas.',
      `En plena fiesta, ${victim.name}, ${victim.role}, se perdió entre las máscaras y apareció sin vida. Con tanta careta, cualquiera podría ser cualquiera.`,
      'Coloca a los participantes de la fiesta en el plano y descubre quién se quedó a solas con la víctima antes del entierro de la sardina.',
    ],
    frames: [
      'Según el sonido de los cencerros, ',
      'Debajo de una máscara olvidada apareció una nota: ',
      'El periódico de la comparsa publicó esto: ',
      'Entre confeti y serpentinas, alguien vio lo siguiente: ',
      'Las huellas de harina lo confirman: ',
      'Según la copla que cantó la comparsa, ',
      'Una foto del desfile demuestra esto: ',
      'El humo del horno de las filloas no dejaba ver bien, pero sí esto: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} se escondió detrás de la máscara para quedarse a solas con ${victim.name} ${roomIn}. Pero en el Entroido todo se sabe: al final, la máscara cayó.`,
  },
  letras: {
    intro: ({ victim }) => [
      'Se acerca el 17 de mayo y la biblioteca prepara su gran exposición por el Día de las Letras Gallegas: vitrinas llenas de primeras ediciones, cartas manuscritas y fotografías de escritores.',
      `La víspera de la inauguración, ${victim.name}, ${victim.role}, dio la alarma: había desaparecido la joya de la exposición, un ejemplar único firmado por su autor. Nadie salió del edificio, y solo una persona estuvo a solas con ${g(victim, 'él', 'ella')}.`,
      'Coloca a los asistentes en el plano y descubre a la persona culpable antes de que se abran las puertas al público.',
    ],
    frames: [
      'Según la ficha de préstamo, ',
      'En una dedicatoria escrita a lápiz se puede leer: ',
      'El libro de visitas de la exposición recoge esto: ',
      'Entre las hojas de un diccionario apareció esta nota: ',
      'La tinta todavía fresca de una pluma delata esto: ',
      'Según el registro de la imprenta, ',
      'En una carta sin remitente se puede leer: ',
      'El silencio de la sala de lectura lo rompió este detalle: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} se quedó a solas con ${victim.name} ${roomIn} y escondió el ejemplar dentro de una carpeta. Apareció intacto y volvió a su vitrina a tiempo para la fiesta de las letras.`,
  },
  honorees: {
    neira: {
      name: 'Letras Gallegas: Neira Vilas',
      tagline: 'Un misterio en el homenaje a Xosé Neira Vilas, autor de «Memorias dun neno labrego».',
      story: 'En la exposición de homenaje a Xosé Neira Vilas ha desaparecido un ejemplar de la primera edición de «Memorias dun neno labrego». Coloca a los asistentes en el plano y descubre quién estuvo a solas con la víctima del robo.',
      titles: [['Las memorias', 'perdidas'], ['El secreto', 'de Balbino'], ['La primera', 'edición'], ['De Gres', 'a Buenos Aires']],
      intro: ({ victim }) => [
        'El Día de las Letras Gallegas de 2027 está dedicado a Xosé Neira Vilas (Gres, Vila de Cruces, 1928–2015), autor de «Memorias dun neno labrego» (1961), el libro en el que Balbino, un chaval de aldea, cuenta el mundo que lo rodea. La biblioteca prepara una exposición sobre su vida: de Gres a Buenos Aires y a Cuba, y de vuelta a su tierra.',
        `La víspera de la inauguración, ${victim.name}, ${victim.role}, dio la alarma: había desaparecido la pieza más valiosa de la muestra, un ejemplar de la primera edición de «Memorias dun neno labrego», impresa en Buenos Aires.`,
        'Como Balbino, tendrás que mirar con atención. Coloca a los asistentes en el plano y descubre quién estuvo a solas con la víctima del robo.',
      ],
      frames: [
        'Según el catálogo de la exposición, ',
        'En un cuaderno de notas, al estilo de Balbino, alguien escribió: ',
        'El libro de visitas del homenaje recoge esto: ',
        'Entre las fotos de la emigración en Buenos Aires apareció esta nota: ',
        'Según la ficha de la vitrina dedicada a Cuba, ',
        'En una carta sin remitente se puede leer: ',
        'El silencio de la sala de lectura lo rompió este detalle: ',
        'La tinta todavía fresca de una pluma delata esto: ',
      ],
      epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} se quedó a solas con ${victim.name} ${roomIn} y escondió el ejemplar entre otros libros. Se recuperó a tiempo: en el Día de las Letras Gallegas, las memorias de Balbino vuelven a estar a la vista de todo el mundo.`,
    },
  },
  ui: {
    pdfInvestigation: (i, n) => `CASO ${i} / ${n} · INVESTIGACIÓN`,
    pdfNotes: (i, n) => `CASO ${i} / ${n} · NOTAS`,
    pdfNotesTitle: 'NOTAS DEL DETECTIVE',
    pdfNotesBoard: 'PLANO PARA HACER PRUEBAS',
    pdfNotesHint: 'Usa este plano en blanco para hacer pruebas a lápiz antes de pasarlas a limpio.',
    epilogueTitle: 'CÓMO OCURRIÓ',
  },
};
