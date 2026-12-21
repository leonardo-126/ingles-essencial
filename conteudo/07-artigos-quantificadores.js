secao({
  id: 'artigos-quantificadores',
  numero: 7,
  titulo: 'Artigos, Substantivos e Quantificadores',
  resumo: 'a / an / the, plural, contáveis x incontáveis, much, many, some, any…',
  intro: 'Quando usar artigo, como formar o plural e como falar de quantidades.',
  blocos: [
    tabela('7.1 Artigos', ['Artigo', 'Uso', 'Exemplo'], `
a | antes de som de consoante (singular, não específico) | a car, a university (som de "iu") | um carro, uma universidade
an | antes de som de vogal | an apple, an hour (h mudo) | uma maçã, uma hora
the | algo específico, já mencionado ou único | The sun is hot. I saw a dog. The dog was big. | O sol é quente. Vi um cachorro. O cachorro era grande.
sem artigo | generalizações, plural/incontável geral, refeições, idiomas, esportes | Dogs are loyal. I love music. I speak English. | Cachorros são leais. Amo música. Falo inglês.
`, { ingles: [2] }),
    atencao(
      'Em português usamos artigo com generalizações ("A vida é bela", "Os brasileiros gostam de futebol"). ' +
        'Em inglês não: *Life is beautiful. Brazilians like soccer.*'
    ),
    lista([
      'Profissões levam **a/an**: *She is a doctor* (não ~~She is doctor~~).',
      'Sem artigo: *go to school / work / bed / church, at home, by car / bus*.',
      'Com **the**: rios, oceanos, cadeias de montanhas, alguns países (the USA, the UK, the Netherlands), instrumentos musicais (play the piano; no inglês americano também se diz play piano).',
    ]),

    tabela('7.2 Plural dos substantivos', ['Regra', 'Exemplo'], `
Geral: + s | book → books
-s, -ss, -sh, -ch, -x: + es; muitas em -o também | bus → buses, box → boxes, potato → potatoes (mas photo → photos, piano → pianos, video → videos)
consoante + y → -ies | city → cities, baby → babies
vogal + y: só + s | boy → boys, day → days
-f / -fe → -ves (na maioria) | leaf → leaves, knife → knives, wife → wives (mas roof → roofs, chef → chefs, belief → beliefs)
Irregulares | man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice
Iguais no singular e plural | sheep, fish, deer, series, species
`, { ingles: [1] }),

    subtitulo('7.3 Contáveis x Incontáveis'),
    paragrafo(
      'Incontáveis não têm plural nem usam *a/an*: **water, money, information, advice, news, furniture, luggage, homework, bread, rice, ' +
        'music, work, knowledge, traffic, weather**. Para contar, use uma unidade: *a piece of advice, a glass of water, a slice of bread*.'
    ),
    atencao(
      '**information, advice, news, furniture** são contáveis em português mas incontáveis em inglês. ' +
        'Errado: ~~informations~~, ~~an advice~~. Certo: *some information, a piece of advice*.'
    ),

    tabela('7.4 Quantificadores', ['Palavra', 'Usa com', 'Exemplo'], `
much | incontáveis (negativa/pergunta) | I don't have much time. | Não tenho muito tempo.
many | contáveis plural | How many books? | Quantos livros?
a lot of / lots of | ambos (mais comum na afirmativa; também vale em negativa e pergunta) | She has a lot of friends. | Ela tem muitos amigos.
little / a little | incontáveis (pouco / um pouco) | I have a little money. | Tenho um pouco de dinheiro.
few / a few | contáveis (poucos / alguns) | A few people came. | Algumas pessoas vieram.
some | afirmativas e ofertas/pedidos | Would you like some coffee? | Quer um pouco de café?
any | negativas e perguntas | I don't have any money. | Não tenho dinheiro nenhum.
no / none | nenhum | There is no milk. None of them came. | Não tem leite. Nenhum deles veio.
enough | suficiente | We don't have enough chairs. | Não temos cadeiras suficientes.
every / each | cada, todo (singular) | Every student has a book. | Todo aluno tem um livro.
all | todos, tudo | All my friends are here. | Todos os meus amigos estão aqui.
`),
    dica('**few / little** (sem "a") têm sentido negativo ("quase nenhum"). **a few / a little** são positivos ("alguns, um pouco").'),
  ],
});
