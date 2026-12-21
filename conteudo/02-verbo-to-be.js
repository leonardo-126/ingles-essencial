secao({
  id: 'verbo-to-be',
  numero: 2,
  titulo: 'Estrutura da Frase e o Verbo To Be',
  resumo: 'Os pronomes (I, you, he, she…), a ordem da frase e os verbos to be e have com cada pronome.',
  intro:
    'Em inglês a ordem básica é rígida: **Sujeito + Verbo + Objeto** (SVO). O sujeito quase nunca é omitido — diferente do português, ' +
    'não dá para dizer só "~~Is raining~~"; diga *It is raining*.',
  blocos: [
    tabela('2.1 Pronomes pessoais: quem faz a ação', ['Pronome', 'Significado', 'Exemplo'], `
I | eu | I am a student. | Eu sou estudante.
you | você | You are my friend. | Você é meu amigo.
he | ele | He is tall. | Ele é alto.
she | ela | She is a doctor. | Ela é médica.
it | ele / ela (coisa ou animal) | It is a big house. | É uma casa grande.
we | nós | We are Brazilian. | Nós somos brasileiros.
you | vocês | You are late. | Vocês estão atrasados.
they | eles / elas | They are at home. | Eles estão em casa.
`),
    lista([
      '**I** é sempre com letra maiúscula, mesmo no meio da frase: *Yesterday I went out*.',
      '**you** serve para "você" e para "vocês": o contexto mostra qual é.',
      '**he** é para homem e **she** para mulher. **it** é para coisas e animais — e para frases sem sujeito: *It is raining. It is 5 o\'clock.*',
      '**they** serve para "eles" e "elas", tanto para pessoas quanto para coisas.',
    ]),

    tabela('2.2 Todos os pronomes: sujeito, objeto, possessivo e reflexivo', ['Sujeito', 'Objeto', 'Possessivo (adj.)', 'Possessivo (pron.)', 'Reflexivo', 'Português'], `
I | me | my | mine | myself | eu / me / meu
you | you | your | yours | yourself | você / te / seu
he | him | his | his | himself | ele / o / dele
she | her | her | hers | herself | ela / a / dela
it | it | its | — | itself | ele/ela (coisa, animal)
we | us | our | ours | ourselves | nós / nos / nosso
you | you | your | yours | yourselves | vocês / seus
they | them | their | theirs | themselves | eles(as) / os / deles
`, { ingles: [0, 1, 2, 3, 4] }),
    exemplos(`
She loves me. | Ela me ama. (objeto: recebe a ação; vem depois do verbo ou da preposição)
This is my book. | Este é o meu livro. (possessivo adjetivo: vem antes do substantivo)
The book is mine. | O livro é meu. (possessivo pronome: fica no lugar do substantivo)
I hurt myself. | Eu me machuquei. (reflexivo: a ação volta para quem a pratica)
I did it myself. | Eu mesmo fiz. (ênfase: a própria pessoa, sem ajuda)
`),
    atencao("**its** (possessivo, sem apóstrofo) ≠ **it's** (= it is). *The dog wagged its tail. It's a nice day.*"),

    tabela('2.3 Verbo To Be (ser / estar) com cada pronome', ['Pronome', 'Afirmativa', 'Negativa', 'Pergunta', 'Passado'], `
I | I am (I'm) | I am not (I'm not) | Am I? | I was
you | you are (you're) | you are not (you aren't) | Are you? | you were
he | he is (he's) | he is not (he isn't) | Is he? | he was
she | she is (she's) | she is not (she isn't) | Is she? | she was
it | it is (it's) | it is not (it isn't) | Is it? | it was
we | we are (we're) | we are not (we aren't) | Are we? | we were
you | you are (you're) | you are not (you aren't) | Are you? | you were
they | they are (they're) | they are not (they aren't) | Are they? | they were
`, { ingles: [0, 1, 2, 3, 4] }),
    dica('Só três formas no presente: **am** (com I), **is** (com he, she, it) e **are** (com you, we, they). No passado: **was** e **were**.'),
    lista([
      'Idade usa **to be**: *I am 30 years old* (e não ~~I have 30 years~~).',
      'Fome, sede, frio, calor, medo e razão também: *I am hungry / thirsty / cold / hot / afraid / right*.',
      '**There is / There are** = "há / tem" (existência): *There is a bank near here. There are two cars outside.*',
      'Passado: **there was / there were**. Futuro: **there will be**.',
    ]),
    regra('Em português dizemos "tem um carro lá fora". Em inglês não use *have* para isso: *There is a car outside.*'),

    tabela('2.4 Verbo Have (ter) com cada pronome', ['Pronome', 'Afirmativa', 'Negativa', 'Pergunta', 'Passado'], `
I | I have | I don't have | Do I have? | I had
you | you have | you don't have | Do you have? | you had
he | he has | he doesn't have | Does he have? | he had
she | she has | she doesn't have | Does she have? | she had
it | it has | it doesn't have | Does it have? | it had
we | we have | we don't have | Do we have? | we had
you | you have | you don't have | Do you have? | you had
they | they have | they don't have | Do they have? | they had
`, { ingles: [0, 1, 2, 3, 4] }),
    atencao(
      'Com **he, she, it** é **has**: *She has a car* (nunca ~~She have a car~~). Mas na negativa e na pergunta volta para **have**: ' +
        "*She doesn't have a car. Does she have a car?*"
    ),

    tabela('2.5 Demonstrativos: this, that, these, those', ['Palavra', 'Uso', 'Exemplo'], `
this | isto, este/esta (perto, singular) | This is my phone. | Este é o meu celular.
these | estes/estas (perto, plural) | These are my keys. | Estas são as minhas chaves.
that | aquilo, aquele/aquela (longe, singular) | That car is new. | Aquele carro é novo.
those | aqueles/aquelas (longe, plural) | Those people are tourists. | Aquelas pessoas são turistas.
`),
    dica(
      'Pense em **here** (aqui) para *this / these* e em **there** (ali) para *that / those*. ' +
        'Ao telefone, para se apresentar: *This is Ana* (Aqui é a Ana).'
    ),

    tabela('2.6 Imperativo: ordens, pedidos e convites', ['Uso', 'Exemplo'], `
Ordem ou instrução | Open the door. | Abra a porta.
Negativa: Don't + verbo | Don't touch it. | Não toque nisso.
Pedido educado: please | Please sit down. | Sente-se, por favor.
Convite ou sugestão: Let's + verbo | Let's go! | Vamos!
Sugestão negativa: Let's not | Let's not argue. | Não vamos discutir.
`, { ingles: [1] }),
    regra('O imperativo é o verbo na forma básica, **sem sujeito**, igual para uma ou várias pessoas: *Come here!* (Venha aqui! / Venham aqui!).'),
  ],
});
