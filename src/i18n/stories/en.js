// Event stories in British English: introduction, clue sources and epilogue.

const g = (person, masc, fem) => (person.gender === 'f' ? fem : masc);

export default {
  nadal: {
    intro: ({ victim }) => [
      'It is Christmas Eve and the house smells of salt cod, cauliflower and nougat, as it does every year in Galicia. The family has gathered round the table, the bagpiper has tuned up and someone has hung a crooked star on top of the tree.',
      `When it was time for the presents, ${victim.name}, ${victim.role}, did not appear. ${g(victim, 'He', 'She')} was found dead shortly afterwards, and since then nobody has dared touch the pudding.`,
      'Go through what the snow, the photos and the carols reveal, place everyone on the floor plan and work out who was left alone with the victim before the Apalpador arrives with his sack of chestnuts.',
    ],
    frames: [
      'According to the footprints in the snow, ',
      'The photos from dinner show it clearly: ',
      'The neighbour across the road, who misses nothing, insists on this: ',
      'An unsigned Christmas card reads: ',
      'Between one carol and the next, someone noticed a detail: ',
      'The torn wrapping paper gives this away: ',
      'From the nougat crumbs left on the floor, we know this: ',
      'The video the niece recorded shows it clearly: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} used the noise of the carols as cover to be alone with ${victim.name} ${roomIn}. In the end, the bitterest surprise of this Christmas Eve bore ${g(murderer, 'his', 'her')} signature.`,
  },
  samain: {
    intro: ({ victim }) => [
      'On the night of 31 October, the old family house fills with glowing pumpkins, the smell of roast chestnuts and tales of wandering souls. They say that on this night the border between the living and the dead is thinner than ever.',
      `In the morning, ${victim.name}, ${victim.role}, was found dead, and the queimada — the flaming Galician punch — was still smoking in the kitchen.`,
      'As the Galician saying goes, there are no witches… but they do exist. Place everyone on the floor plan and work out who was left alone with the victim.',
    ],
    frames: [
      'According to the queimada spell, ',
      'By the light of a glowing pumpkin, it was plain to see: ',
      'The owl in the bell tower, witness to everything, made it clear: ',
      'Amid the howling of the wind, someone heard this: ',
      'The chestnut leaves in the churchyard kept the footprint: ',
      'A half-burnt scrap of paper still reads: ',
      'According to the old woman who tells ghost stories, ',
      'Through the midnight fog, this could be made out: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} thought that, among so many pumpkins and costumes, nobody would see ${g(murderer, 'him', 'her')} alone with ${victim.name} ${roomIn}. But souls talk, and so do clues.`,
  },
  veran: {
    intro: ({ victim }) => [
      'August, hot sand and a campsite packed to the rafters. Holidaymakers spend the day between the beach, the pool and the ice-cream kiosk, and at night there is a dance on the promenade.',
      `But this morning, when the tide went out, ${victim.name}, ${victim.role}, never came back from the sand. Nobody quite remembers where everyone was, but everyone left some trace.`,
      'Place the holidaymakers on the floor plan and work out who was left alone with the victim before the next tide washes the footprints away.',
    ],
    frames: [
      'According to the footprints in the wet sand, ',
      'The lifeguard post’s logbook records this: ',
      'A heavily filtered holiday snap proves the following: ',
      'Over the sound of the waves, someone heard this: ',
      'The doughnut seller, who walks the whole beach, swears to this: ',
      'According to the kiosk receipt, ',
      'The towel left behind under the beach umbrella gives this away: ',
      'A very observant seagull made it clear: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} waited until everyone was in the water to be alone with ${victim.name} ${roomIn}. The tide did not wash away every footprint.`,
  },
  volta: {
    intro: ({ victim }) => [
      'Term starts tomorrow and the school smells of fresh paint and new books. The staff have spent the afternoon getting the classrooms ready, putting up timetables and filling the boards with welcome messages.',
      `As evening fell, ${victim.name}, ${victim.role}, discovered that the final exam papers had vanished. Nobody is hurt, but there has been a theft, and the key is working out who was alone with ${g(victim, 'him', 'her')}.`,
      'Place the staff on the school floor plan and find the culprit before the bell rings on the first day.',
    ],
    frames: [
      'According to the photocopier log, ',
      'A note pinned to the noticeboard reads: ',
      'The staff duty book records this: ',
      'From the chalk marks on the floor, we know this: ',
      'According to the timetable on the door, ',
      'The playground camera recorded it: ',
      'A trainer print in the gym gives this away: ',
      'In the staff group chat, someone wrote: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} was alone with ${victim.name} ${roomIn} and took the exam papers while nobody was looking. They turned up, neatly filed, in a folder with ${g(murderer, 'his', 'her')} name on it.`,
  },
  entroido: {
    intro: ({ victim }) => [
      'Entroido, the Galician carnival, has arrived and the town never sleeps: the cowbells of the peliqueiros clang through the streets, the troupes rehearse in the square and the bakehouse can barely keep up with the filloas and orellas.',
      `In the middle of the festivities, ${victim.name}, ${victim.role}, slipped away among the masks and was found dead. With so many masks around, anyone could be anyone.`,
      'Place the revellers on the floor plan and work out who was left alone with the victim before the Burial of the Sardine.',
    ],
    frames: [
      'Going by the sound of the cowbells, ',
      'A note turned up under a forgotten mask: ',
      'The troupe’s newsletter printed this: ',
      'Amid the confetti and streamers, someone saw the following: ',
      'The floury footprints confirm it: ',
      'According to the song the troupe sang, ',
      'A photo of the parade proves this: ',
      'The smoke from the filloa griddle hid a lot, but not this: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} hid behind a mask to be alone with ${victim.name} ${roomIn}. But at Entroido everything comes out: in the end, the mask slipped.`,
  },
  letras: {
    intro: ({ victim }) => [
      '17 May is coming and the library is preparing its big exhibition for Galician Literature Day: display cases full of first editions, handwritten letters and photographs of writers.',
      `On the eve of the opening, ${victim.name}, ${victim.role}, raised the alarm: the star of the exhibition, a unique copy signed by its author, had gone missing. Nobody left the building, and only one person was alone with ${g(victim, 'him', 'her')}.`,
      'Place the guests on the floor plan and find the culprit before the doors open to the public.',
    ],
    frames: [
      'According to the loan slip, ',
      'A dedication written in pencil reads: ',
      'The exhibition visitors’ book records this: ',
      'This note turned up between the pages of a dictionary: ',
      'The still-wet ink of a fountain pen gives this away: ',
      'According to the print shop’s ledger, ',
      'A letter with no return address reads: ',
      'The silence of the reading room was broken by this detail: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} was alone with ${victim.name} ${roomIn} and hid the copy inside a folder. It turned up undamaged and was back in its case in time for the celebration.`,
  },
  honorees: {
    neira: {
      name: 'Letras Galegas: Neira Vilas',
      tagline: 'A mystery at the tribute to Xosé Neira Vilas, author of “Memorias dun neno labrego”.',
      story: 'At the exhibition honouring Xosé Neira Vilas, a first-edition copy of “Memorias dun neno labrego” has gone missing. Place the guests on the floor plan and work out who was alone with the victim of the theft.',
      titles: [['The lost', 'memoirs'], ['Balbino’s', 'secret'], ['The first', 'edition'], ['From Gres', 'to Buenos Aires']],
      intro: ({ victim }) => [
        'Galician Literature Day 2027 is dedicated to Xosé Neira Vilas (Gres, Vila de Cruces, 1928–2015), author of “Memorias dun neno labrego” (1961), the book in which Balbino, a village boy, describes the world around him. The library is preparing an exhibition about his life: from Gres to Buenos Aires and Cuba, and back home again.',
        `On the eve of the opening, ${victim.name}, ${victim.role}, raised the alarm: the most valuable item in the show, a first-edition copy of “Memorias dun neno labrego”, printed in Buenos Aires, had gone missing.`,
        'Like Balbino, you will need to look closely. Place the guests on the floor plan and work out who was alone with the victim of the theft.',
      ],
      frames: [
        'According to the exhibition catalogue, ',
        'In a notebook, Balbino-style, someone wrote: ',
        'The tribute visitors’ book records this: ',
        'This note turned up among the photos of emigration to Buenos Aires: ',
        'According to the label on the Cuba display case, ',
        'A letter with no return address reads: ',
        'The silence of the reading room was broken by this detail: ',
        'The still-wet ink of a fountain pen gives this away: ',
      ],
      epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} was alone with ${victim.name} ${roomIn} and hid the copy among other books. It was recovered in time: on Galician Literature Day, Balbino’s memoirs are back on display for everyone.`,
    },
  },
  ui: {
    pdfInvestigation: (i, n) => `CASE ${i} / ${n} · INVESTIGATION`,
    pdfNotes: (i, n) => `CASE ${i} / ${n} · NOTES`,
    pdfNotesTitle: 'DETECTIVE’S NOTES',
    pdfNotesBoard: 'SCRATCH FLOOR PLAN',
    pdfNotesHint: 'Use this blank floor plan to try things out in pencil before committing to an answer.',
    epilogueTitle: 'WHAT HAPPENED',
  },
};
