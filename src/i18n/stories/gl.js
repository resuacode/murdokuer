// Relatos dos eventos en galego: introdución, fontes das pistas e epílogo.
// As fontes ("frames") van diante de cada pista; todas as linguas teñen o mesmo número.

const g = (person, masc, fem) => (person.gender === 'f' ? fem : masc);

export default {
  nadal: {
    intro: ({ victim }) => [
      'É Noiteboa e a casa cheira a bacallau con coliflor e a turrón. A familia xuntouse arredor da mesa, o gaiteiro afinou a gaita e alguén colgou unha estrela torta no cumio da árbore.',
      `Cando chegou a hora dos agasallos, ${victim.name}, ${victim.role}, non apareceu. ${g(victim, 'Atopárono', 'Atopárona')} pouco despois sen vida, e desde entón ninguén se atreve a tocar a sobremesa.`,
      'Revisa o que contan a neve, as fotos e as panxoliñas, coloca cada persoa no plano e descobre quen quedou a soas coa vítima antes de que chegue o Apalpador co seu saco de castañas.',
    ],
    frames: [
      'Segundo as pegadas na neve, ',
      'Nas fotos da cea vese ben: ',
      'A veciña de enfronte, que non perde detalle, asegura isto: ',
      'Unha postal de Nadal sen asinar di así: ',
      'Entre panxoliña e panxoliña, alguén reparou nun detalle: ',
      'O papel de agasallo rachado delata o seguinte: ',
      'Polas migas de turrón que quedaron no chan, sábese isto: ',
      'O vídeo que gravou a sobriña móstrao claramente: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} aproveitou o barullo das panxoliñas para quedar a soas con ${victim.name} ${roomIn}. Ao final, a sorpresa máis amarga desta Noiteboa levaba a súa sinatura.`,
  },
  samain: {
    intro: ({ victim }) => [
      'Na noite do 31 de outubro, a vella casa familiar énchese de cabazas acendidas, de cheiro a castañas asadas e de historias de ánimas. Dise que nesta noite a fronteira entre os vivos e os mortos é máis fina ca nunca.',
      `Pola mañá, ${victim.name}, ${victim.role}, apareceu sen vida, e a queimada aínda fumegaba na cociña.`,
      'Eu non creo nas meigas, pero habelas, hainas. Coloca cada persoa no plano e descobre quen quedou a soas coa vítima.',
    ],
    frames: [
      'Segundo o conxuro da queimada, ',
      'Á luz dunha cabaza acendida víase ben: ',
      'A curuxa do campanario, testemuña de todo, deixouno claro: ',
      'Entre os ouveos do vento, alguén escoitou isto: ',
      'Nas follas de castiñeiro do adro quedou a pegada: ',
      'Un papel queimado a medias conserva esta frase: ',
      'Segundo a vella que conta contos de ánimas, ',
      'Na néboa da medianoite distinguíase o seguinte: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} pensou que, entre tantas cabazas e disfraces, ninguén ${g(murderer, 'o', 'a')} ía ver a soas con ${victim.name} ${roomIn}. Pero as ánimas falan, e as pistas tamén.`,
  },
  veran: {
    intro: ({ victim }) => [
      'Agosto, area quente e o cámping cheo ata a bandeira. Os veraneantes pasan o día entre a praia, a piscina e o quiosco dos xeados, e pola noite hai verbena no paseo.',
      `Pero esta mañá, cando baixou a marea, ${victim.name}, ${victim.role}, non volveu do areal. Ninguén lembra ben onde estaba cada quen, pero todos deixaron algún rastro.`,
      'Coloca os veraneantes no plano e descobre quen quedou a soas coa vítima antes de que a seguinte marea borre as pegadas.',
    ],
    frames: [
      'Segundo as pegadas na area mollada, ',
      'No caderno de garda do posto de socorro consta isto: ',
      'Unha foto para as redes, chea de filtros, demostra o seguinte: ',
      'Entre o ruído das ondas, alguén escoitou isto: ',
      'O vendedor de bolas de Berlín, que percorre todo o areal, xura isto: ',
      'Segundo o tíquet do quiosco, ',
      'A toalla esquecida baixo o parasol delata isto: ',
      'Unha gaivota moi observadora deixouno claro: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} agardou a que todo o mundo estivese na auga para quedar a soas con ${victim.name} ${roomIn}. A marea non borrou todas as pegadas.`,
  },
  volta: {
    intro: ({ victim }) => [
      'Mañá empeza o curso e o colexio cheira a pintura fresca e a libros novos. O persoal pasou a tarde preparando as aulas, colocando os horarios e enchendo os encerados de benvidas.',
      `Ao caer a tarde, ${victim.name}, ${victim.role}, descubriu que os exames finais desapareceran. Non hai ningún ferido, pero si un roubo, e a clave está en saber quen estivo a soas con ${g(victim, 'el', 'ela')}.`,
      'Coloca o persoal no plano do colexio e descobre a persoa culpable antes de que soe o timbre do primeiro día.',
    ],
    frames: [
      'Segundo o rexistro da fotocopiadora, ',
      'Nunha nota pegada no taboleiro de anuncios pódese ler: ',
      'O caderno de gardas do profesorado recolle isto: ',
      'Polas manchas de xiz no chan, sábese isto: ',
      'Segundo o horario colgado na porta, ',
      'A cámara do patio gravouno: ',
      'Unha pegada de zapatilla no ximnasio delata isto: ',
      'Nas mensaxes do grupo do claustro, alguén escribiu: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} quedou a soas con ${victim.name} ${roomIn} e aproveitou un descoido para levar os exames. Apareceron, ben gardados, nunha carpeta co seu nome.`,
  },
  entroido: {
    intro: ({ victim }) => [
      'Chegou o Entroido e a vila non dorme: as chocas dos peliqueiros soan pola rúa, as comparsas ensaian na praza e no forno non dan feito filloas e orellas.',
      `No medio da festa, ${victim.name}, ${victim.role}, perdeuse entre as máscaras e apareceu sen vida. Con tanta careta, calquera podería ser calquera.`,
      'Coloca os participantes da festa no plano e descobre quen quedou a soas coa vítima antes do enterro da sardiña.',
    ],
    frames: [
      'Segundo o son das chocas, ',
      'Debaixo dunha máscara esquecida apareceu unha nota: ',
      'O xornal da comparsa publicou isto: ',
      'Entre confeti e serpentinas, alguén viu o seguinte: ',
      'As pegadas de fariña confírmano: ',
      'Segundo a copla que cantou a comparsa, ',
      'Unha foto do desfile demostra isto: ',
      'O fume do forno das filloas non deixaba ver ben, pero si isto: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} agochouse detrás da máscara para quedar a soas con ${victim.name} ${roomIn}. Pero no Entroido todo se sabe: ao final, a máscara caeu.`,
  },
  letras: {
    intro: ({ victim }) => [
      'Achégase o 17 de maio e a biblioteca prepara a súa gran exposición polo Día das Letras Galegas: vitrinas cheas de primeiras edicións, cartas manuscritas e fotografías de escritores.',
      `A véspera da inauguración, ${victim.name}, ${victim.role}, deu a alarma: desapareceu a xoia da exposición, un exemplar único asinado polo seu autor. Ninguén saíu do edificio, e só unha persoa estivo a soas con ${g(victim, 'el', 'ela')}.`,
      'Coloca os asistentes no plano e descobre a persoa culpable antes de que se abran as portas ao público.',
    ],
    frames: [
      'Segundo a ficha de préstamo, ',
      'Nunha dedicatoria escrita a lapis pódese ler: ',
      'O libro de visitas da exposición recolle isto: ',
      'Entre as follas dun dicionario apareceu esta nota: ',
      'A tinta aínda fresca dunha pluma delata isto: ',
      'Segundo o rexistro da imprenta, ',
      'Nunha carta sen remite pódese ler: ',
      'O silencio da sala de lectura rompeuno este detalle: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} quedou a soas con ${victim.name} ${roomIn} e agochou o exemplar dentro dunha carpeta. Apareceu intacto e volveu á súa vitrina a tempo para a festa das letras.`,
  },
  // Persoas homenaxeadas no Día das Letras Galegas (ver src/events.js).
  honorees: {
    neira: {
      name: 'Letras Galegas: Neira Vilas',
      tagline: 'Un misterio na homenaxe a Xosé Neira Vilas, autor de «Memorias dun neno labrego».',
      story: 'Na exposición de homenaxe a Xosé Neira Vilas desapareceu un exemplar da primeira edición de «Memorias dun neno labrego». Coloca os asistentes no plano e descobre quen estivo a soas coa vítima do roubo.',
      titles: [['As memorias', 'perdidas'], ['O segredo', 'de Balbino'], ['A primeira', 'edición'], ['De Gres', 'a Buenos Aires']],
      intro: ({ victim }) => [
        'O Día das Letras Galegas de 2027 está dedicado a Xosé Neira Vilas (Gres, Vila de Cruces, 1928–2015), o autor de «Memorias dun neno labrego» (1961), o libro no que Balbino, un rapaz de aldea, conta o mundo que o arrodea. A biblioteca prepara unha exposición sobre a súa vida: de Gres a Buenos Aires e a Cuba, e de volta á súa terra.',
        `A véspera da inauguración, ${victim.name}, ${victim.role}, deu a alarma: desapareceu a peza máis valiosa da mostra, un exemplar da primeira edición de «Memorias dun neno labrego», impresa en Buenos Aires.`,
        'Como Balbino, terás que mirar con atención. Coloca os asistentes no plano e descobre quen estivo a soas coa vítima do roubo.',
      ],
      frames: [
        'Segundo o catálogo da exposición, ',
        'Nun caderno de notas, ao xeito de Balbino, alguén escribiu: ',
        'O libro de visitas da homenaxe recolle isto: ',
        'Entre as fotos da emigración en Buenos Aires apareceu esta nota: ',
        'Segundo a ficha da vitrina dedicada a Cuba, ',
        'Nunha carta sen remite pódese ler: ',
        'O silencio da sala de lectura rompeuno este detalle: ',
        'A tinta aínda fresca dunha pluma delata isto: ',
      ],
      epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} quedou a soas con ${victim.name} ${roomIn} e escondeu o exemplar entre outros libros. Recuperouse a tempo: no Día das Letras Galegas, as memorias de Balbino volven estar á vista de todo o mundo.`,
    },
  },
  ui: {
    pdfInvestigation: (i, n) => `CASO ${i} / ${n} · INVESTIGACIÓN`,
    pdfNotes: (i, n) => `CASO ${i} / ${n} · NOTAS`,
    pdfNotesTitle: 'NOTAS DO DETECTIVE',
    pdfNotesBoard: 'PLANO PARA FACER PROBAS',
    pdfNotesHint: 'Usa este plano en branco para facer probas a lapis antes de pasalas ao bo.',
    epilogueTitle: 'COMO PASOU',
  },
};
