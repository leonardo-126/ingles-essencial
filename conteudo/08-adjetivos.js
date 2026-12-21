secao({
  id: 'adjetivos',
  numero: 8,
  titulo: 'Adjetivos, Comparativos e Superlativos',
  resumo: 'Comparativo, superlativo, ordem dos adjetivos, -ed x -ing e advérbios.',
  intro:
    'Adjetivos **não variam** em gênero nem número e vêm **antes do substantivo**: *a red car, red cars* (nunca ~~reds cars~~).',
  blocos: [
    tabela('8.1 Comparativo e superlativo', ['Tipo de adjetivo', 'Comparativo', 'Superlativo'], `
1 sílaba: + er / + est | tall → taller (than) | the tallest
Termina em -e: + r / + st | nice → nicer | the nicest
1 sílaba em consoante-vogal-consoante: dobra a consoante | big → bigger | the biggest
2 sílabas terminando em -y: -ier / -iest | happy → happier | the happiest
3+ sílabas e a maioria das de 2 sílabas: more / most | expensive → more expensive | the most expensive
Irregular | good → better | the best
Irregular | bad → worse | the worst
Irregular | far → farther/further | the farthest/furthest
Irregular | much/many → more | the most
Irregular | little → less | the least
`, { ingles: [1, 2] }),
    exemplos(`
My house is bigger than yours. This is the best day of my life. The more you practice, the better you get. | Minha casa é maior que a sua. Este é o melhor dia da minha vida. Quanto mais você pratica, melhor fica.
`),

    tabela('Igualdade e inferioridade', ['Estrutura', 'Exemplo'], `
as + adjetivo + as (tão... quanto) | She is as tall as her father. | Ela é tão alta quanto o pai.
not as + adjetivo + as (não tão... quanto) | This phone is not as expensive as that one. | Este celular não é tão caro quanto aquele.
less + adjetivo + than (menos... que) | This book is less interesting than the movie. | Este livro é menos interessante que o filme.
`, { ingles: [1] }),

    subtitulo('8.2 Ordem dos adjetivos'),
    paragrafo(
      'Quando há vários adjetivos, a ordem natural é: **Opinião → Tamanho → Idade → Forma → Cor → Origem → Material → Finalidade + Substantivo**.'
    ),
    exemplos(`
a beautiful big old round brown Italian wooden dining table | uma linda e grande mesa de jantar antiga, redonda, marrom, italiana, de madeira
`),

    subtitulo('8.3 Adjetivos com -ed e -ing'),
    paragrafo('**-ed** descreve como a pessoa se sente; **-ing** descreve o que causa o sentimento.'),
    tabela('', ['-ed (sentimento)', '-ing (causa)'], `
I am bored. | Estou entediado. | The movie is boring. | O filme é chato.
She is interested. | Ela está interessada. | The book is interesting. | O livro é interessante.
We were tired. | Estávamos cansados. | The trip was tiring. | A viagem foi cansativa.
I'm confused. | Estou confuso. | The rules are confusing. | As regras são confusas.
He was excited. | Ele estava empolgado. | The game was exciting. | O jogo foi empolgante.
`, { traduzir: [0, 1] }),

    subtitulo('8.4 Advérbios de frequência e modo'),
    paragrafo(
      'Advérbios de modo geralmente são o adjetivo + **-ly**: *quick → quickly, careful → carefully, happy → happily*. ' +
        'Irregulares: *good → well, fast → fast, hard → hard* (hardly = quase não!).'
    ),
    tabela('', ['Advérbio', '%', 'Exemplo'], `
always | 100% | I always wake up early. | Sempre acordo cedo.
usually | 90% | She usually takes the bus. | Ela geralmente pega ônibus.
often | 70% | We often eat out. | Frequentemente comemos fora.
sometimes | 50% | I sometimes cook. | Às vezes eu cozinho.
rarely / seldom | 10% | He rarely calls. | Ele raramente liga.
never | 0% | I never drink coffee. | Nunca bebo café.
`),
    regra(
      'Advérbios de frequência ficam **antes do verbo principal** e **depois do verbo to be, de auxiliares e de modais**: ' +
        '*I always study* / *I am always tired* / *I have never been there* / *I can always help*.'
    ),
  ],
});
