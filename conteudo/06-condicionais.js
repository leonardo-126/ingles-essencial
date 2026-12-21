secao({
  id: 'condicionais',
  numero: 6,
  titulo: 'Frases Condicionais (Conditionals)',
  resumo: 'Zero, first, second, third e mista, mais wish / if only.',
  intro: 'São frases com **if**. A vírgula é usada quando a oração com *if* vem primeiro.',
  blocos: [
    tabela('', ['Tipo', 'Estrutura', 'Uso', 'Exemplo'], `
Zero | If + presente, presente | Verdades gerais, fatos científicos | If you heat ice, it melts. | Se você aquece gelo, ele derrete.
First | If + presente, will + verbo | Situação real/provável no futuro | If it rains, I will stay home. | Se chover, ficarei em casa.
Second | If + passado, would + verbo | Situação hipotética no presente ou futuro improvável | If I had money, I would travel. | Se eu tivesse dinheiro, viajaria.
Third | If + past perfect, would have + PP | Passado que não aconteceu (arrependimento) | If I had studied, I would have passed. | Se eu tivesse estudado, teria passado.
Mista | If + past perfect, would + verbo | Passado irreal com consequência no presente | If I had taken the job, I would be rich now. | Se eu tivesse aceitado o emprego, seria rico agora.
`, { ingles: [3] }),
    regra(
      'No Second Conditional usa-se **were** para todas as pessoas no inglês formal: *If I were you, I would accept.* (Se eu fosse você, aceitaria.)'
    ),
    atencao(
      'Na oração com *if* que expressa condição, não use *will*: ~~If it will rain~~ → *If it rains*. ' +
        '(Quando *if* introduz uma pergunta indireta, *will* é normal: *I wonder if he will come*.)'
    ),

    tabela('6.1 Wish / If only (desejos e arrependimentos)', ['Estrutura', 'Sentido', 'Exemplo'], `
wish + passado | desejo sobre o presente | I wish I had a car. | Queria ter um carro.
wish + past perfect | arrependimento sobre o passado | I wish I had listened to you. | Queria ter te ouvido.
wish + would | irritação / desejo de mudança | I wish you would stop. | Queria que você parasse.
if only + passado / past perfect | = wish, mais enfático | If only I had more time! | Se ao menos eu tivesse mais tempo!
`, { ingles: [2] }),
  ],
});
