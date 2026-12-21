secao({
  id: 'pronuncia',
  numero: 23,
  titulo: 'Pronúncia: Sons Difíceis para Brasileiros',
  resumo: 'Pares que mudam o sentido (ship/sheep), o th, o h, o r e as letras mudas.',
  intro:
    'Alguns sons do inglês não existem no português e mudam o sentido da palavra. Ouça cada exemplo no 🔊 e repita em voz alta.',
  blocos: [
    tabela('Pares que mudam o sentido', ['Palavra', 'Significado', 'Palavra', 'Significado'], `
ship | navio | sheep | ovelha
live | morar, viver | leave | sair, deixar
sit | sentar | seat | assento
full | cheio | fool | bobo
think | pensar | sink | pia; afundar
three | três | tree | árvore
bad | ruim | bed | cama
hat | chapéu | hot | quente
work | trabalhar | walk | caminhar
`, { ingles: [0, 2] }),
    dica(
      'Nos pares *ship / sheep*, *live / leave* e *sit / seat*, a primeira vogal é **curta e relaxada** (fica entre o "i" e o "ê") ' +
        'e a segunda é um "i" **longo**, bem esticado. Em *bad / bed*, *bad* abre mais a boca (entre "a" e "é") e *bed* é um "é" normal.'
    ),

    subtitulo('Sons que não existem em português'),
    lista([
      '**th**: coloque a ponta da língua entre os dentes. Só com ar, sem vibrar a garganta, em *think, three, thank*; com a garganta vibrando (como um "d" bem suave) em *this, that, mother*. Não é "f", "t" nem "d".',
      '**h** no começo da palavra é um sopro, parecido com o "rr" de "carro" em muitos sotaques do Brasil, só que bem mais leve: *house, hello, have*. ' +
        'Só fica mudo em poucas palavras, como *hour* e *honest*.',
      '**r** inglês: a língua não encosta no céu da boca: *red, car, very*.',
      '**l** no fim da palavra não vira "u": em *school, people, hotel* a língua encosta atrás dos dentes de cima.',
      '**t** e **d** antes de "i" não viram "tch" e "dj": *tea, did, different* (não ~~"tchi"~~, ~~"djid"~~).',
      'Não ponha "e" antes de s + consoante: *school, student, Spain* (não ~~"escool"~~, ~~"estudent"~~).',
      'Não acrescente "i" no fim das palavras: *big* não é ~~"bigui"~~, *Facebook* não é ~~"Feicebuqui"~~.',
      '**-ed** no passado só vira uma sílaba a mais depois de **t** e **d** (*wanted*, *needed*). *worked* soa "workt" e *played* soa "playd".',
    ]),

    tabela('Letras mudas (que não se pronunciam)', ['Palavra', 'Letra muda'], `
know | k
write | w
hour | h
listen | t
island | s
half | l
climb | b
Wednesday | d
`),
    dica('Use o 🔊 em todas as palavras deste capítulo e repita logo depois, imitando o ritmo (shadowing).'),
  ],
});
