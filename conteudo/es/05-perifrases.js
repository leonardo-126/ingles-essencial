secao({
  id: 'perifrases',
  numero: 5,
  titulo: 'Perífrases: poder, deber, tener que…',
  resumo: 'Combinações de verbos para obrigação, possibilidade, começo, repetição e hábito.',
  intro:
    'Perífrases são dois verbos que funcionam como um: *tengo que salir*, *voy a comer*. ' +
    'O primeiro é conjugado; o segundo fica no infinitivo, no gerúndio ou no particípio. A **preposição** no meio é o que mais engana.',
  blocos: [
    tabela('5.1 Obrigação, conselho e possibilidade', ['Perífrase', 'Significado', 'Exemplo'], `
tener que + infinitivo | ter que | Tengo que trabajar mañana. | Tenho que trabalhar amanhã.
hay que + infinitivo | é preciso (para todos) | Hay que comprar pan. | É preciso comprar pão.
deber + infinitivo | dever | Debes descansar más. | Você deve descansar mais.
deber de + infinitivo | dever (suposição) | Debe de ser tarde. | Deve ser tarde.
haber de + infinitivo | haver de, dever (formal) | Hemos de respetar las normas. | Devemos respeitar as regras.
poder + infinitivo | poder; conseguir | ¿Puedo pasar? No puedo dormir. | Posso entrar? Não consigo dormir.
saber + infinitivo | saber (ter a habilidade) | ¿Sabes nadar? | Você sabe nadar?
querer + infinitivo | querer | Quiero aprender español. | Quero aprender espanhol.
necesitar + infinitivo | precisar | Necesito hablar contigo. | Preciso falar com você.
`, { cartoes: { baralho: 'Perífrases', frente: 0, verso: [1] } }),
    atencao(
      '"Precisar **de**" é *necesitar* **sem preposição**: *Necesito ayuda* (nunca ~~Necesito de ayuda~~). E o **que** de *tener que* é obrigatório: *Tengo **que** ir* (nunca ~~Tengo ir~~ nem ~~Tengo de ir~~).'
    ),
    tabela('5.2 Tempo: antes, durante e depois', ['Perífrase', 'Significado', 'Exemplo'], `
ir a + infinitivo | ir (futuro próximo) | Vamos a cenar fuera. | Vamos jantar fora.
estar por + infinitivo | estar para (América) | Estoy por salir. | Estou para sair.
estar a punto de + infinitivo | estar prestes a | El tren está a punto de salir. | O trem está prestes a sair.
empezar a + infinitivo | começar a | Empezó a llover. | Começou a chover.
ponerse a + infinitivo | pôr-se a, começar a | Se puso a llorar. | Começou a chorar.
estar + gerundio | estar (fazendo) | Estoy leyendo. | Estou lendo.
seguir + gerundio | continuar (fazendo) | Sigo viviendo en Bogotá. | Continuo morando em Bogotá.
llevar + tempo + gerundio | há (tanto tempo) fazendo | Llevo dos años estudiando español. | Estudo espanhol há dois anos.
acabar de + infinitivo | acabar de | Acabo de llegar. | Acabei de chegar.
terminar de + infinitivo | terminar de | Terminé de leer el libro. | Terminei de ler o livro.
dejar de + infinitivo | parar de, deixar de | Dejé de fumar. | Parei de fumar.
volver a + infinitivo | voltar a, fazer de novo | No lo volveré a hacer. | Não farei isso de novo.
soler + infinitivo | costumar | Suelo desayunar en casa. | Costumo tomar café em casa.
acabar + gerundio | acabar (fazendo) | Acabamos pidiendo pizza. | Acabamos pedindo pizza.
`, { cartoes: { baralho: 'Perífrases', frente: 0, verso: [1] } }),
    regra(
      'O futuro próximo leva **a**: *Voy **a** comer* (nunca ~~Voy comer~~). É o erro mais comum de brasileiros. ' +
        'Só não aparece depois de um verbo sem preposição: *Quiero comer, puedo comer*.'
    ),
    dica(
      '**Acabo de llegar** fica no **presente** em espanhol, mas em português dizemos no passado: "**acabei** de chegar".'
    ),
    tabela('Ir a, com cada pronome', ['Pronome', 'Afirmativa', 'Negativa', 'Pergunta'], `
yo | voy a comer | no voy a comer | ¿voy a comer?
tú | vas a comer | no vas a comer | ¿vas a comer?
él / ella / usted | va a comer | no va a comer | ¿va a comer?
nosotros / nosotras | vamos a comer | no vamos a comer | ¿vamos a comer?
vosotros / vosotras | vais a comer | no vais a comer | ¿vais a comer?
ellos / ellas / ustedes | van a comer | no van a comer | ¿van a comer?
`, { ouvir: [0, 1, 2, 3] }),
    tabela('5.3 Pedidos educados', ['Espanhol', 'Português'], `
¿Puedes ayudarme? | Você pode me ajudar?
¿Podría ayudarme, por favor? | O senhor poderia me ajudar, por favor?
¿Te importaría cerrar la puerta? | Você se importaria de fechar a porta?
Quisiera un café, por favor. | Eu gostaria de um café, por favor.
Deberías hablar con ella. | Você deveria falar com ela.
`),
  ],
});
