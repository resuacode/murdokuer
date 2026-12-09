// Récits des événements en français : introduction, sources des indices et épilogue.

const NB = ' ';
const g = (person, masc, fem) => (person.gender === 'f' ? fem : masc);

export default {
  nadal: {
    intro: ({ victim }) => [
      'C’est le réveillon de Noël et la maison sent la morue au chou-fleur et le touron, comme chaque année en Galice. La famille s’est réunie autour de la table, le joueur de cornemuse a accordé son instrument et quelqu’un a accroché une étoile de travers au sommet du sapin.',
      `À l’heure des cadeaux, ${victim.name}, ${victim.role}, n’est pas venu${g(victim, '', 'e')}. On l’a retrouvé${g(victim, '', 'e')} sans vie peu après, et depuis personne n’ose toucher au dessert.`,
      'Examinez ce que racontent la neige, les photos et les chants de Noël, placez chaque personne sur le plan et découvrez qui s’est retrouvé seul avec la victime avant que l’Apalpador n’arrive avec son sac de châtaignes.',
    ],
    frames: [
      'D’après les traces de pas dans la neige, ',
      `Sur les photos du dîner, on le voit bien${NB}: `,
      `La voisine d’en face, qui ne rate rien, l’affirme${NB}: `,
      `Une carte de Noël non signée dit ceci${NB}: `,
      `Entre deux chants de Noël, quelqu’un a remarqué un détail${NB}: `,
      `Le papier cadeau déchiré trahit ceci${NB}: `,
      `D’après les miettes de touron restées par terre, on sait ceci${NB}: `,
      `La vidéo tournée par la nièce le montre clairement${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} a profité du brouhaha des chants de Noël pour se retrouver seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn}. Au bout du compte, la surprise la plus amère de ce réveillon portait sa signature.`,
  },
  samain: {
    intro: ({ victim }) => [
      'La nuit du 31 octobre, la vieille maison de famille se remplit de citrouilles allumées, d’odeur de châtaignes grillées et d’histoires d’âmes errantes. On dit que cette nuit-là, la frontière entre les vivants et les morts est plus mince que jamais.',
      `Au matin, ${victim.name}, ${victim.role}, a été retrouvé${g(victim, '', 'e')} sans vie, et la queimada — le punch flambé galicien — fumait encore dans la cuisine.`,
      `Comme dit le proverbe galicien${NB}: les sorcières n’existent pas… mais il y en a. Placez chaque personne sur le plan et découvrez qui s’est retrouvé seul avec la victime.`,
    ],
    frames: [
      'D’après l’incantation de la queimada, ',
      `À la lueur d’une citrouille allumée, on voyait bien ceci${NB}: `,
      `La chouette du clocher, témoin de tout, a été claire${NB}: `,
      `Dans les hurlements du vent, quelqu’un a entendu ceci${NB}: `,
      `Les feuilles de châtaignier du parvis ont gardé l’empreinte${NB}: `,
      `Un papier à moitié brûlé conserve cette phrase${NB}: `,
      'D’après la vieille dame qui raconte des histoires d’âmes, ',
      `Dans le brouillard de minuit, on distinguait ceci${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} pensait qu’au milieu de tant de citrouilles et de déguisements, personne ne ${g(murderer, 'le', 'la')} verrait seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn}. Mais les âmes parlent, et les indices aussi.`,
  },
  veran: {
    intro: ({ victim }) => [
      'Août, sable brûlant et camping plein à craquer. Les vacanciers passent la journée entre la plage, la piscine et le kiosque à glaces, et le soir il y a bal sur la promenade.',
      `Mais ce matin, à marée basse, ${victim.name}, ${victim.role}, n’est jamais revenu${g(victim, '', 'e')} de la plage. Personne ne se souvient bien où était chacun, mais tout le monde a laissé une trace.`,
      'Placez les vacanciers sur le plan et découvrez qui s’est retrouvé seul avec la victime avant que la prochaine marée n’efface les traces.',
    ],
    frames: [
      'D’après les traces de pas dans le sable mouillé, ',
      `Le registre du poste de secours indique ceci${NB}: `,
      `Une photo pour les réseaux, bourrée de filtres, prouve ceci${NB}: `,
      `Dans le bruit des vagues, quelqu’un a entendu ceci${NB}: `,
      `Le vendeur de beignets, qui arpente toute la plage, le jure${NB}: `,
      'D’après le ticket du kiosque, ',
      `La serviette oubliée sous le parasol trahit ceci${NB}: `,
      `Une mouette très observatrice a été claire${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} a attendu que tout le monde soit dans l’eau pour se retrouver seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn}. La marée n’a pas effacé toutes les traces.`,
  },
  volta: {
    intro: ({ victim }) => [
      'La rentrée, c’est demain, et l’école sent la peinture fraîche et les livres neufs. Le personnel a passé l’après-midi à préparer les classes, afficher les emplois du temps et couvrir les tableaux de messages de bienvenue.',
      `En fin de journée, ${victim.name}, ${victim.role}, a découvert que les sujets d’examen avaient disparu. Personne n’est blessé, mais il y a eu un vol, et tout repose sur une question${NB}: qui s’est retrouvé seul avec ${g(victim, 'lui', 'elle')}${NB}?`,
      'Placez le personnel sur le plan de l’école et démasquez le coupable avant que la cloche ne sonne le premier jour.',
    ],
    frames: [
      'D’après le registre de la photocopieuse, ',
      `Sur une note punaisée au tableau d’affichage, on peut lire${NB}: `,
      `Le cahier de surveillance des professeurs indique ceci${NB}: `,
      `D’après les traces de craie au sol, on sait ceci${NB}: `,
      'D’après l’emploi du temps affiché sur la porte, ',
      `La caméra de la cour l’a filmé${NB}: `,
      `Une empreinte de basket dans le gymnase trahit ceci${NB}: `,
      `Dans le groupe de discussion des professeurs, quelqu’un a écrit${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} s’est retrouvé${g(murderer, '', 'e')} seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn} et a profité d’un moment d’inattention pour emporter les sujets. On les a retrouvés, bien rangés, dans une chemise à son nom.`,
  },
  entroido: {
    intro: ({ victim }) => [
      'L’Entroido, le carnaval galicien, est arrivé et la ville ne dort plus : les sonnailles des peliqueiros résonnent dans les rues, les troupes répètent sur la place et le four n’arrive plus à suivre la demande de filloas et d’orellas.'.replace(' :', `${NB}:`),
      `En pleine fête, ${victim.name}, ${victim.role}, s’est perdu${g(victim, '', 'e')} parmi les masques et a été retrouvé${g(victim, '', 'e')} sans vie. Avec tant de masques, n’importe qui pourrait être n’importe qui.`,
      'Placez les fêtards sur le plan et découvrez qui s’est retrouvé seul avec la victime avant l’enterrement de la sardine.',
    ],
    frames: [
      'D’après le son des sonnailles, ',
      `Sous un masque oublié, on a trouvé une note${NB}: `,
      `Le journal de la troupe a publié ceci${NB}: `,
      `Entre confettis et serpentins, quelqu’un a vu ceci${NB}: `,
      `Les traces de farine le confirment${NB}: `,
      'D’après la chanson de la troupe, ',
      `Une photo du défilé le prouve${NB}: `,
      `La fumée du four à filloas cachait beaucoup de choses, mais pas ceci${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} s’est caché${g(murderer, '', 'e')} derrière un masque pour se retrouver seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn}. Mais pendant l’Entroido, tout finit par se savoir${NB}: le masque est tombé.`,
  },
  letras: {
    intro: ({ victim }) => [
      'Le 17 mai approche et la bibliothèque prépare sa grande exposition pour la Journée des lettres galiciennes : vitrines pleines de premières éditions, de lettres manuscrites et de photographies d’écrivains.'.replace(' :', `${NB}:`),
      `La veille de l’inauguration, ${victim.name}, ${victim.role}, a donné l’alerte${NB}: le joyau de l’exposition, un exemplaire unique dédicacé par son auteur, avait disparu. Personne n’a quitté le bâtiment, et une seule personne s’est retrouvée seule avec ${g(victim, 'lui', 'elle')}.`,
      'Placez les invités sur le plan et démasquez le coupable avant l’ouverture des portes au public.',
    ],
    frames: [
      'D’après la fiche de prêt, ',
      `Sur une dédicace écrite au crayon, on peut lire${NB}: `,
      `Le livre d’or de l’exposition indique ceci${NB}: `,
      `Entre les pages d’un dictionnaire, on a trouvé cette note${NB}: `,
      `L’encre encore fraîche d’un stylo-plume trahit ceci${NB}: `,
      'D’après le registre de l’imprimerie, ',
      `Dans une lettre sans expéditeur, on peut lire${NB}: `,
      `Le silence de la salle de lecture a été rompu par ce détail${NB}: `,
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} s’est retrouvé${g(murderer, '', 'e')} seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn} et a caché l’exemplaire dans une chemise. On l’a retrouvé intact, et il a regagné sa vitrine à temps pour la fête des lettres.`,
  },
  honorees: {
    neira: {
      name: 'Letras Galegas : Neira Vilas'.replace(' :', `${NB}:`),
      tagline: 'Un mystère lors de l’hommage à Xosé Neira Vilas, auteur de « Memorias dun neno labrego ».',
      story: 'Lors de l’exposition en hommage à Xosé Neira Vilas, un exemplaire de la première édition de « Memorias dun neno labrego » a disparu. Placez les invités sur le plan et découvrez qui s’est retrouvé seul avec la victime du vol.',
      titles: [['Les mémoires', 'perdus'], ['Le secret', 'de Balbino'], ['La première', 'édition'], ['De Gres', 'à Buenos Aires']],
      intro: ({ victim }) => [
        'La Journée des lettres galiciennes 2027 est dédiée à Xosé Neira Vilas (Gres, Vila de Cruces, 1928–2015), auteur de « Memorias dun neno labrego » (1961), le livre dans lequel Balbino, un garçon de village, raconte le monde qui l’entoure. La bibliothèque prépare une exposition sur sa vie : de Gres à Buenos Aires et à Cuba, puis le retour au pays.',
        `La veille de l’inauguration, ${victim.name}, ${victim.role}, a donné l’alerte${NB}: la pièce la plus précieuse de l’exposition, un exemplaire de la première édition de «${NB}Memorias dun neno labrego${NB}», imprimé à Buenos Aires, avait disparu.`,
        'Comme Balbino, il faudra bien observer. Placez les invités sur le plan et découvrez qui s’est retrouvé seul avec la victime du vol.',
      ],
      frames: [
        'D’après le catalogue de l’exposition, ',
        `Dans un carnet, à la manière de Balbino, quelqu’un a écrit${NB}: `,
        `Le livre d’or de l’hommage indique ceci${NB}: `,
        `Parmi les photos de l’émigration à Buenos Aires, on a trouvé cette note${NB}: `,
        'D’après le cartel de la vitrine consacrée à Cuba, ',
        `Dans une lettre sans expéditeur, on peut lire${NB}: `,
        `Le silence de la salle de lecture a été rompu par ce détail${NB}: `,
        `L’encre encore fraîche d’un stylo-plume trahit ceci${NB}: `,
      ],
      epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} s’est retrouvé${g(murderer, '', 'e')} seul${g(murderer, '', 'e')} avec ${victim.name} ${roomIn} et a caché l’exemplaire parmi d’autres livres. Il a été retrouvé à temps${NB}: pour la Journée des lettres galiciennes, les mémoires de Balbino sont de nouveau exposés aux yeux de tous.`,
    },
  },
  ui: {
    pdfInvestigation: (i, n) => `AFFAIRE ${i} / ${n} · ENQUÊTE`,
    pdfNotes: (i, n) => `AFFAIRE ${i} / ${n} · NOTES`,
    pdfNotesTitle: 'NOTES DE L’ENQUÊTEUR',
    pdfNotesBoard: 'PLAN POUR FAIRE DES ESSAIS',
    pdfNotesHint: 'Utilisez ce plan vierge pour faire des essais au crayon avant de reporter votre réponse.',
    epilogueTitle: 'COMMENT C’EST ARRIVÉ',
  },
};
