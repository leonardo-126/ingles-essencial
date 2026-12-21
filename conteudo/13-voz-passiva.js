secao({
  id: 'voz-passiva',
  numero: 13,
  titulo: 'Voz Passiva e Discurso Indireto',
  resumo: 'be + particípio em cada tempo, e como relatar o que alguém disse.',
  intro: 'Duas estruturas muito usadas em textos, notícias e conversas do dia a dia.',
  blocos: [
    subtitulo('13.1 Voz Passiva: be + particípio'),
    paragrafo('Usada quando a ação é mais importante do que quem a pratica. Quem pratica é introduzido por **by**.'),
    tabela('', ['Tempo', 'Ativa', 'Passiva'], `
Simple Present | They make cars here. | Cars are made here.
Present Continuous | They are painting the house. | The house is being painted.
Simple Past | Someone stole my bike. | My bike was stolen.
Present Perfect | They have sold the house. | The house has been sold.
Future | They will build a school. | A school will be built.
Modal | You must finish the report. | The report must be finished.
`, { ingles: [1, 2] }),
    exemplos(`
This book was written by Machado de Assis. | Este livro foi escrito por Machado de Assis.
`),

    subtitulo('13.2 Have / get something done (mandar fazer)'),
    paragrafo(
      'Quando outra pessoa faz o serviço para você, use **have/get + objeto + particípio**: *I had my hair cut* = cortei o cabelo (no salão). ' +
        'Dizer *I cut my hair* significa que você mesmo cortou.'
    ),
    exemplos(`
I had my hair cut yesterday. | Cortei o cabelo ontem (no salão).
We are having the house painted. | Estamos mandando pintar a casa.
I need to get my car fixed. | Preciso mandar consertar o carro.
`),

    subtitulo('13.3 Discurso indireto (Reported Speech)'),
    paragrafo('Ao relatar o que alguém disse, o tempo verbal geralmente "volta" um passo no passado.'),
    tabela('', ['Direto', 'Indireto'], `
"I am tired." (present) | She said (that) she was tired.
"I work here." (present) | He said he worked there.
"I saw it." (past) | He said he had seen it.
"I have finished." (present perfect) | She said she had finished.
"I will call." (will) | He said he would call.
"I can swim." (can) | She said she could swim.
"Are you OK?" (pergunta) | He asked if I was OK.
"Close the door." (ordem) | She told me to close the door.
`, { ingles: [0, 1] }),
    paragrafo(
      'Marcadores também mudam: *now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that*.'
    ),
    regra(
      '**say** não leva objeto direto de pessoa: *She said that...*. **tell** leva: *She told me that...*. Errado: ~~She said me~~.'
    ),
  ],
});
