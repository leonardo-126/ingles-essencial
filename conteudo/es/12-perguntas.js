secao({
  id: 'perguntas',
  numero: 12,
  titulo: 'Como Fazer Perguntas',
  resumo: 'Palavras interrogativas, os sinais ¿ ¡ e as perguntas indiretas.',
  intro:
    'A pergunta abre com **¿** e fecha com **?**. As palavras interrogativas **sempre levam acento**. O sujeito, quando aparece, vai **depois do verbo**: *¿Dónde vive Ana?*',
  blocos: [
    tabela('', ['Palavra', 'Significado', 'Exemplo'], `
qué | que, o que | ¿Qué quieres? | O que você quer?
cuál / cuáles | qual / quais | ¿Cuál es tu número? | Qual é o seu número?
quién / quiénes | quem (um / vários) | ¿Quiénes son ellos? | Quem são eles?
de quién | de quem | ¿De quién es este bolso? | De quem é esta bolsa?
dónde | onde | ¿Dónde está el baño? | Onde fica o banheiro?
adónde | aonde | ¿Adónde vas? | Aonde você vai?
de dónde | de onde | ¿De dónde eres? | De onde você é?
cuándo | quando | ¿Cuándo empieza? | Quando começa?
por qué | por que | ¿Por qué estás triste? | Por que você está triste?
para qué | para que | ¿Para qué sirve? | Para que serve?
cómo | como | ¿Cómo se dice esto en español? | Como se diz isto em espanhol?
cuánto / cuánta | quanto / quanta | ¿Cuánto cuesta? | Quanto custa?
cuántos / cuántas | quantos / quantas | ¿Cuántos años tienes? | Quantos anos você tem?
cuánto tiempo | quanto tempo | ¿Cuánto tiempo llevas aquí? | Há quanto tempo você está aqui?
a qué hora | a que horas | ¿A qué hora sale el tren? | A que horas sai o trem?
qué tal | como vai, que tal | ¿Qué tal el viaje? | Que tal a viagem?
`, { cartoes: { baralho: 'Palavras interrogativas', frente: 0, verso: [1] } }),
    regra(
      '**Qué** + substantivo; **cuál** + verbo ou *de*: *¿**Qué** libro lees?*, *¿**Cuál** es tu libro?*, *¿**Cuál de** los dos?* ' +
        '"Qual é o seu nome?" se diz *¿Cómo te llamas?* ou *¿Cuál es tu nombre?*'
    ),
    subtitulo('12.1 Os quatro porquês'),
    tabela('', ['Forma', 'Uso', 'Exemplo'], `
por qué | pergunta | ¿Por qué no viniste? | Por que você não veio?
porque | resposta | Porque estaba enfermo. | Porque eu estava doente.
el porqué | o motivo (substantivo) | No entiendo el porqué. | Não entendo o porquê.
por que | pelo qual (raro) | La razón por que lo hizo. | A razão pela qual fez isso.
`),
    subtitulo('12.2 Confirmar: ¿no?, ¿verdad?'),
    exemplos(`
Eres brasileño, ¿no? | Você é brasileiro, não é?
Vienes mañana, ¿verdad? | Você vem amanhã, né?
Está rico, ¿a que sí? | Está gostoso, não está? (Espanha)
`),
    subtitulo('12.3 Perguntas indiretas'),
    paragrafo('Sem ¿?, mas o **acento continua**. Em perguntas de sim/não, use **si**.'),
    exemplos(`
¿Dónde está la estación? → ¿Me puede decir dónde está la estación? | Onde fica a estação? → Pode me dizer onde fica a estação?
No sé qué hacer. | Não sei o que fazer.
¿Sabes si está abierto? | Você sabe se está aberto?
`),
    subtitulo('12.4 Exclamações'),
    exemplos(`
¡Qué bonito! | Que bonito!
¡Qué día tan largo! | Que dia longo!
¡Cuánta gente! | Quanta gente!
¡Cómo llueve! | Como chove!
`),
    subtitulo('12.5 Respostas curtas'),
    paragrafo('Em português repetimos o verbo ("Quer? — Quero."). Em espanhol o normal é responder **sí** ou **no**, com ou sem o verbo.'),
    exemplos(`
¿Quieres café? — Sí, por favor. | Quer café? — Quero, por favor.
¿Hablas español? — Sí, un poco. | Você fala espanhol? — Falo, um pouco.
¿Tienes hijos? — No, no tengo. | Você tem filhos? — Não, não tenho.
`),
  ],
});
