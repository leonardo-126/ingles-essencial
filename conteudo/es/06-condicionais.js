secao({
  id: 'condicionais',
  numero: 6,
  titulo: 'Condicionais (si…)',
  resumo: 'Si tengo tiempo, voy. Si tuviera tiempo, iría. Si hubiera tenido tiempo, habría ido.',
  intro:
    'A lógica é a do português, com uma diferença importante: o espanhol **não usa o futuro do subjuntivo** ("se eu tiver"). Use o **presente**.',
  blocos: [
    tabela('', ['Tipo', 'Estrutura', 'Uso', 'Exemplo'], `
Geral | si + presente, presente | verdades e hábitos | Si llueve, no salgo. | Se chove, não saio.
Real | si + presente, futuro / imperativo | possível no futuro | Si tengo tiempo, te llamaré. | Se eu tiver tempo, te ligo.
Hipotética | si + imperfecto de subjuntivo, condicional | improvável ou imaginário | Si tuviera dinero, viajaría. | Se eu tivesse dinheiro, viajaria.
Impossível | si + hubiera + particípio, habría + particípio | passado que não aconteceu | Si hubiera estudiado, habría aprobado. | Se eu tivesse estudado, teria passado.
`, { ouvir: [3] }),
    regra(
      'Depois de **si** nunca vai futuro, condicional nem presente do subjuntivo: ~~Si tendré tiempo~~, ~~Si tendría dinero~~, ~~Si tenga tiempo~~. ' +
        '"Se eu **tiver**" = *si **tengo***; "se você **quiser**" = *si **quieres***; "se eu **puder**" = *si **puedo***.'
    ),
    atencao('**Si** (sem acento) = se. **Sí** (com acento) = sim. E o "se" de *se levanta* é outra palavra: o pronome.'),
    tabela('6.1 Imperfecto de subjuntivo (tivesse, fosse…)', ['Pronome', 'hablar', 'tener', 'ser / ir', 'poder'], `
yo | hablara | tuviera | fuera | pudiera
tú | hablaras | tuvieras | fueras | pudieras
él / ella / usted | hablara | tuviera | fuera | pudiera
nosotros / nosotras | habláramos | tuviéramos | fuéramos | pudiéramos
vosotros / vosotras | hablarais | tuvierais | fuerais | pudierais
ellos / ellas / ustedes | hablaran | tuvieran | fueran | pudieran
`, { ouvir: [0, 1, 2, 3, 4] }),
    dica(
      'Truque: pegue *ellos* no indefinido, tire **-ron** e ponha **-ra**: *tuvie~~ron~~ → tuvie**ra***, *dije~~ron~~ → dije**ra***. ' +
        'Existe também a forma em **-se** (*tuviese, hablase*), com o mesmo sentido.'
    ),
    atencao('*Hablara, tuviera* parecem o nosso "falara, tivera", mas querem dizer "**falasse, tivesse**".'),
    tabela('6.2 Outras formas de condição', ['Expressão', 'Significado', 'Exemplo'], `
de + infinitivo | se (formal) | De haberlo sabido, no habría venido. | Se eu soubesse, não teria vindo.
como + subjuntivo | se (ameaça, aviso) | Como llegues tarde, me voy. | Se você chegar tarde, vou embora.
a no ser que + subjuntivo | a não ser que | Iré a no ser que llueva. | Irei, a não ser que chova.
siempre y cuando + subjuntivo | desde que | Ven, siempre y cuando avises. | Venha, desde que avise.
ojalá + subjuntivo | tomara; quem dera | Ojalá pudiera ir. | Quem dera eu pudesse ir.
yo que tú + condicional | no seu lugar | Yo que tú, no lo haría. | No seu lugar, eu não faria isso.
`),
  ],
});
