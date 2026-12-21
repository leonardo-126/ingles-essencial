secao({
  id: 'possessivo-contracoes-maiusculas',
  numero: 22,
  titulo: "Possessivo com 's, Contrações e Maiúsculas",
  resumo: "John's car, as contrações mais usadas (can't, won't…) e quando usar letra maiúscula.",
  intro: 'Três detalhes da escrita que brasileiros erram muito: o apóstrofo do possessivo, as contrações e as letras maiúsculas.',
  blocos: [
    tabela("Possessivo com 's (de alguém)", ['Regra', 'Exemplo'], `
Pessoa no singular: + 's | John's car | o carro do John
Plural terminado em -s: só o apóstrofo (') | my parents' house | a casa dos meus pais
Plural irregular: + 's | the children's toys | os brinquedos das crianças
Nome terminado em -s: + 's (ou só ') | James's book / James' book | o livro do James
Dois donos juntos: 's só no último | Ana and Paulo's apartment | o apartamento da Ana e do Paulo
`, { ingles: [1] }),
    regra(
      "Em português dizemos \"o carro **do** John\"; em inglês o dono vem **antes**: *John's car* (não ~~the car of John~~). " +
        'Para coisas, o normal é usar **of**: *the end of the movie* (o fim do filme).'
    ),
    atencao(
      "O apóstrofo **não** serve para fazer plural: ~~I have two car's~~ → *I have two cars*. E cuidado: **it's** = it is; **its** = dele/dela (coisa). " +
        "**who's** = who is; **whose** = de quem."
    ),

    tabela('Contrações mais comuns', ['Forma longa', 'Contração'], `
I am | I'm
I am not | I'm not
you are / we are / they are | you're / we're / they're
he is / she is / it is | he's / she's / it's
I have | I've
I will | I'll
I would / I had | I'd
is not / are not | isn't / aren't
do not / does not | don't / doesn't
did not | didn't
was not / were not | wasn't / weren't
cannot | can't
will not | won't
should not | shouldn't
would not / could not | wouldn't / couldn't
have not / has not | haven't / hasn't
let us | let's
`, { ingles: [0, 1], cartoes: { baralho: 'Contrações', frente: 0, verso: [1], pergunta: 'Qual é a contração de' } }),
    dica(
      "Contrações são normais na fala e em mensagens; em textos formais (trabalhos, contratos) prefira a forma longa. " +
        "Atenção: **he's** pode ser *he is* ou *he has*: *He's tired* (is: ele está cansado) / *He's seen that movie* (has: ele já viu esse filme). Não existe ~~amn't~~: diga *I'm not*."
    ),

    tabela('Quando usar letra maiúscula', ['Use maiúscula em', 'Exemplo'], `
o pronome I (eu) | Yesterday I went out.
dias da semana e meses | Monday, January
nacionalidades e idiomas | She is Brazilian. I speak English.
nomes de pessoas, cidades e países | Ana lives in São Paulo, Brazil.
feriados | Christmas, Easter
títulos (as palavras principais) | The Lord of the Rings
`, { ingles: [1] }),
    atencao(
      'Em português escrevemos "segunda-feira", "janeiro", "brasileiro" e "inglês" com minúscula. Em inglês, com **maiúscula**: ' +
        '~~monday~~, ~~brazilian~~, ~~english~~ → *Monday*, *Brazilian*, *English*.'
    ),
  ],
});
