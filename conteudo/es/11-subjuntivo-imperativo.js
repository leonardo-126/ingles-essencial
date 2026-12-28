secao({
  id: 'subjuntivo-imperativo',
  numero: 11,
  titulo: 'Subjuntivo e Imperativo',
  resumo: 'Quiero que vengas, cuando llegues, ven, no vengas: desejos, dúvidas e ordens.',
  intro:
    'O subjuntivo aparece quase nos mesmos casos do português. As diferenças: o espanhol usa o **presente do subjuntivo** onde nós usamos o futuro do subjuntivo ("quando eu chegar").',
  blocos: [
    tabela('11.1 Presente de subjuntivo', ['Pronome', '-ar: hablar', '-er: comer', '-ir: vivir', 'ser', 'ir'], `
yo | hable | coma | viva | sea | vaya
tú | hables | comas | vivas | seas | vayas
él / ella / usted | hable | coma | viva | sea | vaya
nosotros / nosotras | hablemos | comamos | vivamos | seamos | vayamos
vosotros / vosotras | habléis | comáis | viváis | seáis | vayáis
ellos / ellas / ustedes | hablen | coman | vivan | sean | vayan
`, { ouvir: [0, 1, 2, 3, 4, 5] }),
    tabela('Irregulares: saem do "yo" do presente', ['Infinitivo', 'yo (presente)', 'Subjuntivo (yo)', 'Tradução'], `
tener | tengo | tenga | tenha
hacer | hago | haga | faça
venir | vengo | venga | venha
decir | digo | diga | diga
poner | pongo | ponga | ponha
salir | salgo | salga | saia
conocer | conozco | conozca | conheça
poder | puedo | pueda | possa
querer | quiero | quiera | queira
estar | estoy | esté | esteja
dar | doy | dé | dê
saber | sé | sepa | saiba
haber | he | haya | haja
`, { ouvir: [0, 1, 2], cartoes: { baralho: 'Subjuntivo irregular', frente: 0, verso: [2], pergunta: 'Subjuntivo (yo) de' } }),
    tabela('11.2 Quando usar', ['Situação', 'Exemplo'], `
Desejo e vontade | Quiero que vengas. | Quero que você venha.
Pedido e conselho | Te recomiendo que pruebes el ceviche. | Recomendo que você prove o ceviche.
Emoção | Me alegra que estés aquí. | Fico feliz que você esteja aqui.
Dúvida e negação de opinião | No creo que sea verdad. | Não acho que seja verdade.
Avaliação impessoal | Es importante que estudies. | É importante que você estude.
Finalidade (para que) | Te aviso para que no olvides. | Te aviso para você não esquecer.
Futuro com cuando, en cuanto, hasta que | Cuando llegues, llámame. | Quando você chegar, me ligue.
Algo desconhecido | Busco un hotel que tenga piscina. | Procuro um hotel que tenha piscina.
Ojalá | Ojalá haga sol. | Tomara que faça sol.
`, { ouvir: [1] }),
    regra(
      '"Quando eu **chegar**", "assim que você **puder**", "quem **quiser**" → presente do subjuntivo: *cuando **llegue***, *en cuanto **puedas***, *quien **quiera***. ' +
        'Só com **si** vai o indicativo: *si **llego***, *si **puedes***.'
    ),
    atencao(
      'Opinião **afirmativa** pede indicativo: *Creo que **es** verdad*. **Negativa** pede subjuntivo: *No creo que **sea** verdad*. ' +
        'E "para eu/você fazer" vira *para que* + subjuntivo: *para que yo lo **haga***.'
    ),

    subtitulo('11.3 Imperativo'),
    tabela('', ['Pessoa', 'hablar', 'comer', 'vivir', 'Negativa'], `
tú | habla | come | vive | no hables, no comas
vos (Arg., Uru.…) | hablá | comé | viví | no hables, no comas
usted | hable | coma | viva | no hable, no coma
ustedes | hablen | coman | vivan | no hablen, no coman
vosotros (Espanha) | hablad | comed | vivid | no habléis, no comáis
nosotros | hablemos | comamos | vivamos | no hablemos, no comamos
`, { ouvir: [1, 2, 3, 4] }),
    tabela('Oito imperativos irregulares de tú', ['Infinitivo', 'Afirmativo', 'Negativo', 'Tradução'], `
decir | di | no digas | diga
hacer | haz | no hagas | faça
ir | ve | no vayas | vá
poner | pon | no pongas | ponha
salir | sal | no salgas | saia
ser | sé | no seas | seja
tener | ten | no tengas | tenha
venir | ven | no vengas | venha
`, { ouvir: [0, 1, 2], cartoes: { baralho: 'Imperativos irregulares', frente: 0, verso: [1, 2], pergunta: 'Imperativo de tú (sim · não) de' } }),
    regra(
      'No imperativo **afirmativo**, o pronome vai **colado no fim**: *dime, siéntate, dámelo, llámame*. ' +
        'No **negativo**, vai **antes**: *no me digas, no te sientes, no me lo des*.'
    ),
    exemplos(`
Pasa y siéntate, por favor. | Entre e sente-se, por favor.
No te preocupes. | Não se preocupe.
Oiga, ¿me trae la cuenta? | Por favor, me traz a conta?
Vámonos. | Vamos embora.
`),
  ],
});
