secao({
  id: 'ser-estar-haber',
  numero: 2,
  titulo: 'Ser, Estar, Haber e Tener',
  resumo: 'A base de quase toda frase: ser x estar, hay x está, e o tener da idade, fome e frio.',
  intro:
    'A diferença entre **ser** e **estar** é quase igual à do português. As surpresas estão na localização, no **hay** (há, tem) e no verbo **tener**.',
  blocos: [
    tabela('2.1 Presente com cada pronome', ['Pronome', 'Ser', 'Estar', 'Tener', 'Haber (auxiliar)'], `
yo | soy | estoy | tengo | he
tú | eres | estás | tienes | has
él / ella / usted | es | está | tiene | ha
nosotros / nosotras | somos | estamos | tenemos | hemos
vosotros / vosotras | sois | estáis | tenéis | habéis
ellos / ellas / ustedes | son | están | tienen | han
`, { ouvir: [0, 1, 2, 3, 4] }),
    dica(
      '**Vosotros** (vocês, informal) só se usa na **Espanha**. Na América Latina, "vocês" é sempre **ustedes**. ' +
        'Na Argentina e no Uruguai, entre outros, **tú** vira **vos**: *vos sos, vos estás, vos tenés*.'
    ),

    tabela('2.2 Passado de ser e estar', ['Pronome', 'Ser: fui', 'Ser: era', 'Estar: estive', 'Estar: estava'], `
yo | fui | era | estuve | estaba
tú | fuiste | eras | estuviste | estabas
él / ella / usted | fue | era | estuvo | estaba
nosotros / nosotras | fuimos | éramos | estuvimos | estábamos
vosotros / vosotras | fuisteis | erais | estuvisteis | estabais
ellos / ellas / ustedes | fueron | eran | estuvieron | estaban
`, { ouvir: [0, 1, 2, 3, 4] }),

    tabela('2.3 Quando usar SER', ['Uso', 'Exemplo'], `
Identidade e profissão | Soy Ana. Soy profesora. | Sou a Ana. Sou professora.
Origem e nacionalidade | Somos de Brasil. Somos brasileños. | Somos do Brasil. Somos brasileiros.
Característica | Mi hermano es alto y simpático. | Meu irmão é alto e simpático.
Hora e data | Son las tres. Hoy es lunes. | São três horas. Hoje é segunda.
Material e posse | La mesa es de madera. Es de Juan. | A mesa é de madeira. É do Juan.
Onde acontece um evento | La fiesta es en mi casa. | A festa é na minha casa.
`, { ouvir: [1] }),
    tabela('2.4 Quando usar ESTAR', ['Uso', 'Exemplo'], `
Localização (sempre!) | El banco está en la esquina. | O banco fica na esquina.
Estado físico ou emocional | Estoy cansado, pero contento. | Estou cansado, mas contente.
Resultado de uma mudança | La puerta está abierta. | A porta está aberta.
Ação em andamento | Estamos comiendo. | Estamos comendo.
Estado civil (mais comum) | Está casada con Luis. | É casada com o Luis.
`, { ouvir: [1] }),
    atencao(
      'Em português dizemos "o banco **é** na esquina" ou "**fica** na esquina". Em espanhol, a localização de coisas e pessoas é sempre com **estar**: ' +
        '*¿Dónde **está** el baño?* (nunca ~~¿Dónde es el baño?~~). Só **eventos** usam *ser*: *El concierto **es** en el teatro*.'
    ),

    tabela('2.5 Adjetivos que mudam de sentido', ['Adjetivo', 'Com SER', 'Com ESTAR'], `
listo | inteligente, esperto | pronto
malo | mau, ruim | doente; estragado
bueno | bom, bondoso | gostoso; saudável
rico | rico | gostoso, delicioso
aburrido | chato, entediante | entediado
verde | verde (cor) | não maduro
seguro | seguro (sem perigo) | certo, convencido
vivo | esperto | vivo (com vida)
`, { cartoes: { baralho: 'Ser x estar: mudança de sentido', frente: 0, verso: [1, 2], pergunta: 'Com ser · com estar' } }),
    exemplos(`
Es aburrido. / Está aburrido. | Ele é chato. / Ele está entediado.
La sopa está muy rica. | A sopa está muito gostosa.
¿Estás listo? | Você está pronto?
`),

    subtitulo('2.6 Hay x está / están'),
    paragrafo(
      '**Hay** (há, tem) diz que algo **existe** e não muda no plural. **Está / están** diz **onde fica** algo já conhecido.'
    ),
    tabela('', ['Verbo', 'Vem com', 'Exemplo'], `
hay | un, una, números, muchos, algo, sem artigo | Hay un banco cerca. Hay dos bancos. | Tem um banco perto. Tem dois bancos.
está / están | el, la, los, las, mi, tu, nomes próprios | El banco está allí. Los libros están aquí. | O banco fica ali. Os livros estão aqui.
`),
    regra(
      'Nunca use **tener** para existência: "**Tem** muita gente" = ***Hay** mucha gente* (não ~~Tiene mucha gente~~). ' +
        'No passado: **había** (havia, tinha) e **hubo** (houve), sempre no singular: *Había muchas personas*.'
    ),

    tabela('2.7 Expressões com TENER', ['Espanhol', 'Português'], `
tener ... años | ter ... anos
tener hambre | estar com fome
tener sed | estar com sede
tener sueño | estar com sono
tener frío | estar com frio
tener calor | estar com calor
tener miedo | estar com medo
tener prisa | estar com pressa
tener razón | ter razão
tener suerte | ter sorte
tener ganas de | estar com vontade de
tener cuidado | tomar cuidado
tener éxito | ter sucesso
tener que | ter que
`, { cartoes: { baralho: 'Expressões com tener', frente: 0, verso: [1] } }),
    regra(
      'Onde o português diz "estar **com**" + sensação, o espanhol usa **tener**, sem *con*: *Tengo hambre* (nunca ~~Estoy con hambre~~). ' +
        'Para intensificar, use **mucho/mucha**: *Tengo **mucha** hambre, **mucho** sueño*.'
    ),
    tabela('2.8 O tempo (clima)', ['Espanhol', 'Português'], `
Hace frío. | Está frio.
Hace calor. | Está calor.
Hace sol. | Está sol.
Hace viento. | Está ventando.
Hace buen / mal tiempo. | O tempo está bom / ruim.
Está nublado. | Está nublado.
Está lloviendo. | Está chovendo.
`),
  ],
});
