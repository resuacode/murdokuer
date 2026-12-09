// Histórias dos eventos em português europeu: introdução, fontes das pistas e epílogo.

const g = (person, masc, fem) => (person.gender === 'f' ? fem : masc);

export default {
  nadal: {
    intro: ({ victim }) => [
      'É noite de consoada e a casa cheira a bacalhau com couve-flor e a torrão, como todos os anos na Galiza. A família juntou-se à volta da mesa, o gaiteiro afinou a gaita e alguém pendurou uma estrela torta no topo da árvore.',
      `Quando chegou a hora dos presentes, ${victim.name}, ${victim.role}, não apareceu. Foi encontrad${g(victim, 'o', 'a')} sem vida pouco depois e, desde então, ninguém se atreve a tocar na sobremesa.`,
      'Analisa o que contam a neve, as fotografias e os cânticos de Natal, coloca cada pessoa no mapa e descobre quem ficou sozinho com a vítima antes que chegue o Apalpador com o seu saco de castanhas.',
    ],
    frames: [
      'Segundo as pegadas na neve, ',
      'Nas fotografias da ceia vê-se bem: ',
      'A vizinha da frente, que não perde um pormenor, garante isto: ',
      'Um postal de Natal sem assinatura diz assim: ',
      'Entre um cântico e outro, alguém reparou num pormenor: ',
      'O papel de embrulho rasgado denuncia o seguinte: ',
      'Pelas migalhas de torrão que ficaram no chão, sabe-se isto: ',
      'O vídeo que a sobrinha gravou mostra-o claramente: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} aproveitou a algazarra dos cânticos para ficar sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn}. No fim, a surpresa mais amarga desta consoada tinha a sua assinatura.`,
  },
  samain: {
    intro: ({ victim }) => [
      'Na noite de 31 de outubro, a velha casa de família enche-se de abóboras acesas, de cheiro a castanhas assadas e de histórias de almas penadas. Diz-se que nesta noite a fronteira entre os vivos e os mortos é mais fina do que nunca.',
      `De manhã, ${victim.name}, ${victim.role}, foi encontrad${g(victim, 'o', 'a')} sem vida, e a queimada — a aguardente flamejada galega — ainda fumegava na cozinha.`,
      'Como diz o ditado galego, as bruxas não existem… mas que as há, há. Coloca cada pessoa no mapa e descobre quem ficou sozinho com a vítima.',
    ],
    frames: [
      'Segundo o esconjuro da queimada, ',
      'À luz de uma abóbora acesa via-se bem: ',
      'A coruja do campanário, testemunha de tudo, deixou-o claro: ',
      'Entre os uivos do vento, alguém ouviu isto: ',
      'Nas folhas de castanheiro do adro ficou a pegada: ',
      'Um papel meio queimado conserva esta frase: ',
      'Segundo a velhota que conta histórias de almas, ',
      'No nevoeiro da meia-noite distinguia-se o seguinte: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} pensou que, entre tantas abóboras e disfarces, ninguém ${g(murderer, 'o', 'a')} veria sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn}. Mas as almas falam, e as pistas também.`,
  },
  veran: {
    intro: ({ victim }) => [
      'Agosto, areia quente e o parque de campismo cheio a abarrotar. Os veraneantes passam o dia entre a praia, a piscina e o quiosque dos gelados, e à noite há arraial no passeio.',
      `Mas esta manhã, quando a maré baixou, ${victim.name}, ${victim.role}, não voltou do areal. Ninguém se lembra bem de onde estava cada um, mas todos deixaram algum rasto.`,
      'Coloca os veraneantes no mapa e descobre quem ficou sozinho com a vítima antes que a próxima maré apague as pegadas.',
    ],
    frames: [
      'Segundo as pegadas na areia molhada, ',
      'No livro de ocorrências do posto de salvamento consta isto: ',
      'Uma fotografia para as redes, cheia de filtros, prova o seguinte: ',
      'Entre o barulho das ondas, alguém ouviu isto: ',
      'O vendedor de bolas de Berlim, que percorre todo o areal, jura isto: ',
      'Segundo o talão do quiosque, ',
      'A toalha esquecida debaixo do chapéu de sol denuncia isto: ',
      'Uma gaivota muito atenta deixou-o claro: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} esperou que toda a gente estivesse na água para ficar sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn}. A maré não apagou todas as pegadas.`,
  },
  volta: {
    intro: ({ victim }) => [
      'Amanhã começam as aulas e a escola cheira a tinta fresca e a livros novos. O pessoal passou a tarde a preparar as salas, a afixar os horários e a encher os quadros de mensagens de boas-vindas.',
      `Ao fim da tarde, ${victim.name}, ${victim.role}, descobriu que os testes finais tinham desaparecido. Não há feridos, mas houve um roubo, e a chave está em saber quem esteve sozinho com ${g(victim, 'ele', 'ela')}.`,
      'Coloca o pessoal no mapa da escola e descobre o culpado antes que toque a campainha do primeiro dia.',
    ],
    frames: [
      'Segundo o registo da fotocopiadora, ',
      'Num papel afixado no quadro de avisos pode ler-se: ',
      'O livro de serviço dos professores regista isto: ',
      'Pelas marcas de giz no chão, sabe-se isto: ',
      'Segundo o horário afixado na porta, ',
      'A câmara do recreio gravou-o: ',
      'Uma pegada de sapatilha no ginásio denuncia isto: ',
      'No grupo de mensagens dos professores, alguém escreveu: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} ficou sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn} e aproveitou um descuido para levar os testes. Apareceram, bem guardados, numa pasta com o seu nome.`,
  },
  entroido: {
    intro: ({ victim }) => [
      'Chegou o Entroido, o Entrudo galego, e a vila não dorme: os chocalhos dos peliqueiros soam pelas ruas, as comparsas ensaiam na praça e o forno não tem mãos a medir com as filloas e as orellas.',
      `Em plena festa, ${victim.name}, ${victim.role}, perdeu-se entre as máscaras e foi encontrad${g(victim, 'o', 'a')} sem vida. Com tantas máscaras, qualquer pessoa podia ser qualquer outra.`,
      'Coloca os foliões no mapa e descobre quem ficou sozinho com a vítima antes do enterro da sardinha.',
    ],
    frames: [
      'Segundo o som dos chocalhos, ',
      'Debaixo de uma máscara esquecida apareceu um bilhete: ',
      'O jornal da comparsa publicou isto: ',
      'Entre confetes e serpentinas, alguém viu o seguinte: ',
      'As pegadas de farinha confirmam-no: ',
      'Segundo a cantiga que a comparsa cantou, ',
      'Uma fotografia do desfile prova isto: ',
      'O fumo do forno das filloas não deixava ver bem, mas isto sim: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} escondeu-se atrás de uma máscara para ficar sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn}. Mas no Entroido tudo se sabe: no fim, a máscara caiu.`,
  },
  letras: {
    intro: ({ victim }) => [
      'Aproxima-se o 17 de maio e a biblioteca prepara a sua grande exposição para o Dia das Letras Galegas: vitrinas cheias de primeiras edições, cartas manuscritas e fotografias de escritores.',
      `Na véspera da inauguração, ${victim.name}, ${victim.role}, deu o alarme: tinha desaparecido a joia da exposição, um exemplar único autografado pelo autor. Ninguém saiu do edifício, e só uma pessoa esteve sozinha com ${g(victim, 'ele', 'ela')}.`,
      'Coloca os presentes no mapa e descobre o culpado antes de as portas abrirem ao público.',
    ],
    frames: [
      'Segundo a ficha de empréstimo, ',
      'Numa dedicatória escrita a lápis pode ler-se: ',
      'O livro de visitas da exposição regista isto: ',
      'Entre as folhas de um dicionário apareceu este bilhete: ',
      'A tinta ainda fresca de uma caneta de tinta permanente denuncia isto: ',
      'Segundo o registo da tipografia, ',
      'Numa carta sem remetente pode ler-se: ',
      'O silêncio da sala de leitura foi quebrado por este pormenor: ',
    ],
    epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} ficou sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn} e escondeu o exemplar dentro de uma pasta. Apareceu intacto e voltou à sua vitrina a tempo da festa das letras.`,
  },
  honorees: {
    neira: {
      name: 'Letras Galegas: Neira Vilas',
      tagline: 'Um mistério na homenagem a Xosé Neira Vilas, autor de «Memorias dun neno labrego».',
      story: 'Na exposição de homenagem a Xosé Neira Vilas desapareceu um exemplar da primeira edição de «Memorias dun neno labrego». Coloca os presentes no mapa e descobre quem esteve sozinho com a vítima do roubo.',
      titles: [['As memórias', 'perdidas'], ['O segredo', 'de Balbino'], ['A primeira', 'edição'], ['De Gres', 'a Buenos Aires']],
      intro: ({ victim }) => [
        'O Dia das Letras Galegas de 2027 é dedicado a Xosé Neira Vilas (Gres, Vila de Cruces, 1928–2015), autor de «Memorias dun neno labrego» (1961), o livro em que Balbino, um rapaz de aldeia, conta o mundo que o rodeia. A biblioteca prepara uma exposição sobre a sua vida: de Gres a Buenos Aires e a Cuba, e de regresso à sua terra.',
        `Na véspera da inauguração, ${victim.name}, ${victim.role}, deu o alarme: tinha desaparecido a peça mais valiosa da mostra, um exemplar da primeira edição de «Memorias dun neno labrego», impresso em Buenos Aires.`,
        'Tal como Balbino, vais ter de observar com atenção. Coloca os presentes no mapa e descobre quem esteve sozinho com a vítima do roubo.',
      ],
      frames: [
        'Segundo o catálogo da exposição, ',
        'Num caderno de notas, à maneira de Balbino, alguém escreveu: ',
        'O livro de visitas da homenagem regista isto: ',
        'Entre as fotografias da emigração em Buenos Aires apareceu este bilhete: ',
        'Segundo a legenda da vitrina dedicada a Cuba, ',
        'Numa carta sem remetente pode ler-se: ',
        'O silêncio da sala de leitura foi quebrado por este pormenor: ',
        'A tinta ainda fresca de uma caneta de tinta permanente denuncia isto: ',
      ],
      epilogue: ({ murderer, victim, roomIn }) => `${murderer.name} ficou sozinh${g(murderer, 'o', 'a')} com ${victim.name} ${roomIn} e escondeu o exemplar entre outros livros. Foi recuperado a tempo: no Dia das Letras Galegas, as memórias de Balbino voltam a estar à vista de todos.`,
    },
  },
  ui: {
    pdfInvestigation: (i, n) => `CASO ${i} / ${n} · INVESTIGAÇÃO`,
    pdfNotes: (i, n) => `CASO ${i} / ${n} · NOTAS`,
    pdfNotesTitle: 'NOTAS DO DETETIVE',
    pdfNotesBoard: 'MAPA PARA FAZER TESTES',
    pdfNotesHint: 'Usa este mapa em branco para fazer testes a lápis antes de passares a limpo.',
    epilogueTitle: 'COMO ACONTECEU',
  },
};
