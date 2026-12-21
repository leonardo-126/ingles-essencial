secao({
  id: 'numeros-datas-horas',
  numero: 21,
  titulo: 'Números, Datas e Horas',
  resumo: 'Contar, ordinais, anos, datas, horas, preços e telefone.',
  intro: 'Números aparecem o tempo todo: preços, telefones, horários e datas. Aprenda a escrever e a falar cada um.',
  blocos: [
    tabela('Números de 0 a 20', ['Inglês', 'Número'], `
zero | 0
one | 1
two | 2
three | 3
four | 4
five | 5
six | 6
seven | 7
eight | 8
nine | 9
ten | 10
eleven | 11
twelve | 12
thirteen | 13
fourteen | 14
fifteen | 15
sixteen | 16
seventeen | 17
eighteen | 18
nineteen | 19
twenty | 20
`, { grade: true, cartoes: { baralho: 'Números', frente: 0, verso: [1], pergunta: 'Que número é' } }),

    tabela('Dezenas, centenas e milhares', ['Número', 'Inglês'], `
21 | twenty-one
30 | thirty
40 | forty
50 | fifty
60 | sixty
70 | seventy
80 | eighty
90 | ninety
99 | ninety-nine
100 | one hundred / a hundred
101 | one hundred (and) one
250 | two hundred (and) fifty
1,000 | one thousand
1,500 | one thousand five hundred / fifteen hundred
10,000 | ten thousand
1,000,000 | one million
1,000,000,000 | one billion
`, { ingles: [1], cartoes: { baralho: 'Números', frente: 1, verso: [0] } }),
    atencao(
      '**forty** não tem "u" (~~fourty~~). Em inglês, a **vírgula separa milhares** e o **ponto separa decimais**: ' +
        '*1,500* = mil e quinhentos; *2.5* = dois e meio (*two point five*). É o contrário do português.'
    ),
    regra(
      'Com outro número antes, *hundred, thousand* e *million* ficam **sem -s**: *two hundred*, *three million* (nunca ~~two hundreds~~). ' +
        'Sem número antes, vão para o plural: *hundreds of people* (centenas de pessoas). ' +
        'No Reino Unido sempre se diz o *and* (*one hundred and one*); nos EUA ele costuma cair (*one hundred one*).'
    ),
    dica('**thirteen** x **thirty**: a diferença está na sílaba forte — thir**TEEN** (13) e **THIR**ty (30). Ouça com o 🔊 e repita.'),

    tabela('Ordinais (primeiro, segundo…)', ['Abreviação', 'Por extenso'], `
1st | first
2nd | second
3rd | third
4th | fourth
5th | fifth
8th | eighth
9th | ninth
11th | eleventh
12th | twelfth
13th | thirteenth
20th | twentieth
21st | twenty-first
22nd | twenty-second
23rd | twenty-third
31st | thirty-first
100th | hundredth / one hundredth
`, { ingles: [1] }),
    regra('**11, 12 e 13** terminam sempre em **-th**: *11th, 12th, 13th* (nunca ~~11st~~, ~~12nd~~, ~~13rd~~). Depois voltam ao normal: *21st, 22nd, 23rd*.'),
    dica('Ordinais são usados em datas e séculos: *on May 5th* (no dia cinco de maio), *the 21st century* (o século 21).'),

    tabela('Dias da semana e meses', ['Inglês', 'Português'], `
Monday | segunda-feira
Tuesday | terça-feira
Wednesday | quarta-feira
Thursday | quinta-feira
Friday | sexta-feira
Saturday | sábado
Sunday | domingo
January | janeiro
February | fevereiro
March | março
April | abril
May | maio
June | junho
July | julho
August | agosto
September | setembro
October | outubro
November | novembro
December | dezembro
`, { grade: true, cartoes: { baralho: 'Dias e meses', frente: 0, verso: [1] } }),
    regra('Dias da semana e meses são escritos com **letra maiúscula** em inglês: *Monday, January* (nunca ~~monday~~, ~~january~~).'),

    subtitulo('Datas e anos'),
    paragrafo(
      'Nos EUA a data é escrita **mês/dia/ano**: *12/25/2025* = 25 de dezembro. No Reino Unido é como no Brasil (dia/mês/ano). ' +
        'Para não haver confusão, escreva o mês por extenso.'
    ),
    exemplos(`
December 25, 2025 | 25 de dezembro de 2025 (forma americana; escreve-se sem "th", mas diga "December twenty-fifth")
25th December 2025 | 25 de dezembro de 2025 (forma britânica; diga "the twenty-fifth of December")
`),
    tabela('Como falar os anos', ['Ano', 'Como se fala'], `
1998 | nineteen ninety-eight
1900 | nineteen hundred
2000 | two thousand
2008 | two thousand (and) eight
2025 | twenty twenty-five / two thousand (and) twenty-five
`, { ingles: [1] }),

    tabela('Dizendo as horas', ['Hora', 'Jeito mais comum', 'Outro jeito'], `
7:00 | seven o'clock | seven a.m. / seven p.m.
7:05 | seven oh five | five past seven (UK) / five after seven (US)
7:15 | seven fifteen | a quarter past seven
7:30 | seven thirty | half past seven
7:45 | seven forty-five | a quarter to eight
7:50 | seven fifty | ten to eight
12:00 | twelve o'clock | noon (meio-dia) / midnight (meia-noite)
`, { ingles: [1, 2] }),
    exemplos(`
What time is it? — It's half past three. | Que horas são? — São três e meia.
The meeting is at 9 a.m. | A reunião é às 9 da manhã.
The store opens at 10 and closes at 6 p.m. | A loja abre às 10 e fecha às 6 da tarde.
`),
    dica(
      '**a.m.** = da meia-noite ao meio-dia; **p.m.** = do meio-dia à meia-noite. Cuidado: **12 p.m.** = meio-dia e **12 a.m.** = meia-noite ' +
        '(por isso muita gente prefere *noon* e *midnight*). Nos EUA quase não se usa o formato de 24 horas no dia a dia: 18h = *6 p.m.* ' +
        "*o'clock* é só para hora exata: *seven o'clock*, mas ~~seven thirty o'clock~~."
    ),

    subtitulo('Preços, telefone e porcentagem'),
    lista([
      'Preço: *$5.99* = "five ninety-nine" ou "five dollars and ninety-nine cents".',
      'Telefone: diga número por número; o 0 costuma virar **"oh"**: *555-0123* = "five five five, oh one two three".',
      'Porcentagem: *50%* = "fifty percent". Decimal: *2.5* = "two point five".',
    ]),
  ],
});
