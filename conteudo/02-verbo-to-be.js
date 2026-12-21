secao({
  id: 'verbo-to-be',
  numero: 2,
  titulo: 'Estrutura da Frase e o Verbo To Be',
  resumo: 'Ordem da frase, pronomes pessoais e o verbo to be (ser / estar).',
  intro:
    'Em inglês a ordem básica é rígida: **Sujeito + Verbo + Objeto** (SVO). O sujeito quase nunca é omitido — diferente do português, ' +
    'não dá para dizer só "~~Is raining~~"; diga *It is raining*.',
  blocos: [
    tabela('2.1 Pronomes pessoais', ['Sujeito', 'Objeto', 'Possessivo (adj.)', 'Possessivo (pron.)', 'Reflexivo', 'Português'], `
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
This is my book. The book is mine. She gave it to me. I did it myself. | Este é o meu livro. O livro é meu. Ela deu para mim. Eu mesmo fiz.
`),
    atencao("**its** (possessivo, sem apóstrofo) ≠ **it's** (= it is). *The dog wagged its tail. It's a nice day.*"),

    tabela('2.2 Verbo To Be (ser / estar)', ['Afirmativa', 'Negativa', 'Interrogativa', 'Passado'], `
I am (I'm) | I am not (I'm not) | Am I? | I was
You are (you're) | You are not (aren't) | Are you? | You were
He/She/It is (he's) | He is not (isn't) | Is he? | He/She/It was
We/They are (we're) | We are not (aren't) | Are we? | We/They were
`, { ingles: [0, 1, 2, 3] }),
    lista([
      'Idade usa **to be**: *I am 30 years old* (e não ~~I have 30 years~~).',
      'Fome, sede, frio, calor, medo e razão também: *I am hungry / thirsty / cold / hot / afraid / right*.',
      '**There is / There are** = "há / tem" (existência): *There is a bank near here. There are two cars outside.*',
      'Passado: **there was / there were**. Futuro: **there will be**.',
    ]),
    regra('Em português dizemos "tem um carro lá fora". Em inglês não use *have* para isso: *There is a car outside.*'),
  ],
});
