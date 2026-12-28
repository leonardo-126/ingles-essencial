secao({
  id: 'tempos-verbais',
  numero: 3,
  titulo: 'Tempos Verbais',
  resumo: 'Presente, passados, futuros e condicional, com as terminações de cada pronome.',
  intro:
    'O espanhol tem três grupos de verbos, como o português: **-ar**, **-er** e **-ir**. Aprenda as terminações regulares aqui; os irregulares estão no capítulo 4.',
  blocos: [
    tabela('Um verbo com cada pronome: hablar (falar)', ['Pronome', 'Presente', 'Pret. indefinido', 'Pret. imperfecto', 'Pret. perfecto', 'Futuro'], `
yo | hablo | hablé | hablaba | he hablado | hablaré
tú | hablas | hablaste | hablabas | has hablado | hablarás
él / ella / usted | habla | habló | hablaba | ha hablado | hablará
nosotros / nosotras | hablamos | hablamos | hablábamos | hemos hablado | hablaremos
vosotros / vosotras | habláis | hablasteis | hablabais | habéis hablado | hablaréis
ellos / ellas / ustedes | hablan | hablaron | hablaban | han hablado | hablarán
`, { ouvir: [0, 1, 2, 3, 4, 5] }),
    atencao('O acento muda a pessoa e o tempo: *hablo* (eu falo) x *habló* (ele falou). Ouça os dois no 🔊.'),

    tabela('Terminações do presente', ['Pronome', '-ar: hablar', '-er: comer', '-ir: vivir'], `
yo | hablo | como | vivo
tú | hablas | comes | vives
él / ella / usted | habla | come | vive
nosotros / nosotras | hablamos | comemos | vivimos
vosotros / vosotras | habláis | coméis | vivís
ellos / ellas / ustedes | hablan | comen | viven
`, { ouvir: [0, 1, 2, 3] }),
    tabela('Terminações do passado', ['Pronome', 'comer: indefinido', 'comer: imperfecto', 'vivir: indefinido', 'vivir: imperfecto'], `
yo | comí | comía | viví | vivía
tú | comiste | comías | viviste | vivías
él / ella / usted | comió | comía | vivió | vivía
nosotros / nosotras | comimos | comíamos | vivimos | vivíamos
vosotros / vosotras | comisteis | comíais | vivisteis | vivíais
ellos / ellas / ustedes | comieron | comían | vivieron | vivían
`, { ouvir: [0, 1, 2, 3, 4] }),
    dica(
      'No passado de *ellos*, a terminação é **-aron / -ieron**, com **n**: *hablaron, comieron*. ' +
        'O futuro e o condicional se formam com o **infinitivo inteiro** + terminação, igual para os três grupos: *hablar**é**, comer**é**, vivir**é***.'
    ),

    subtitulo('Os tempos verbais, um por um'),
    tempo('Presente', {
      afirmativa: 'hablo, comes, vive…',
      negativa: 'no + verbo',
      interrogativa: '¿ + verbo + ?',
      uso: 'Hábitos, verdades gerais, o que acontece agora e planos próximos.',
      palavras: 'siempre, a menudo, a veces, nunca, todos los días',
      exemplo: ['Trabajo todos los días. Mañana viajo a Lima.', 'Trabalho todo dia. Amanhã viajo para Lima.'],
    }),
    tempo('Estar + gerundio', {
      afirmativa: 'estoy hablando, estás comiendo',
      negativa: 'no estoy hablando',
      interrogativa: '¿Estás comiendo?',
      uso: 'Ação acontecendo neste momento.',
      palavras: 'ahora, ahora mismo, en este momento',
      exemplo: ['Estoy estudiando ahora mismo.', 'Estou estudando agora mesmo.'],
    }),
    tempo('Pretérito indefinido (perfecto simple)', {
      afirmativa: 'hablé, comiste, vivió',
      negativa: 'no hablé',
      interrogativa: '¿Hablaste?',
      uso: 'Ação concluída num momento terminado do passado. É o nosso "falei, comi".',
      palavras: 'ayer, anoche, la semana pasada, en 2010, hace dos años',
      exemplo: ['Ayer comí con mis padres.', 'Ontem almocei com meus pais.'],
    }),
    tempo('Pretérito perfecto (compuesto)', {
      afirmativa: 'he / has / ha… + particípio',
      negativa: 'no he hablado',
      interrogativa: '¿Has comido?',
      uso: 'Experiências de vida e passado ligado ao presente. Na Espanha, também o que aconteceu hoje.',
      palavras: 'ya, todavía no, alguna vez, nunca, hoy, esta semana',
      exemplo: ['¿Has estado alguna vez en Chile?', 'Você já esteve no Chile?'],
    }),
    tempo('Pretérito imperfecto', {
      afirmativa: 'hablaba, comía, vivía',
      negativa: 'no hablaba',
      interrogativa: '¿Hablabas?',
      uso: 'Hábitos, descrições e cenário no passado. É o nosso "falava, comia".',
      palavras: 'antes, siempre, de niño, todos los veranos, mientras',
      exemplo: ['De niño jugaba en la calle.', 'Quando criança eu brincava na rua.'],
    }),
    tempo('Pretérito pluscuamperfecto', {
      afirmativa: 'había / habías… + particípio',
      negativa: 'no había comido',
      interrogativa: '¿Habías comido?',
      uso: 'Ação anterior a outra no passado: "tinha falado".',
      palavras: 'cuando, ya, todavía no, antes',
      exemplo: ['Cuando llegué, el tren ya había salido.', 'Quando cheguei, o trem já tinha saído.'],
    }),
    tempo('Ir a + infinitivo', {
      afirmativa: 'voy / vas / va… a + verbo',
      negativa: 'no voy a hablar',
      interrogativa: '¿Vas a comer?',
      uso: 'Planos e futuro próximo. É o futuro mais usado na fala.',
      palavras: 'mañana, esta noche, la próxima semana',
      exemplo: ['Voy a viajar en julio.', 'Vou viajar em julho.'],
    }),
    tempo('Futuro simple', {
      afirmativa: 'hablaré, comerás, vivirá',
      negativa: 'no hablaré',
      interrogativa: '¿Hablarás?',
      uso: 'Previsões, promessas e suposições sobre o presente.',
      palavras: 'algún día, en el futuro, el año que viene',
      exemplo: ['Llamarán mañana. ¿Dónde estará Ana?', 'Vão ligar amanhã. Onde será que a Ana está?'],
    }),
    tempo('Condicional simple', {
      afirmativa: 'hablaría, comerías, viviría',
      negativa: 'no hablaría',
      interrogativa: '¿Hablarías?',
      uso: 'Hipóteses, desejos, conselhos e pedidos educados.',
      palavras: 'si…, en tu lugar, me gustaría',
      exemplo: ['Me gustaría un café. ¿Podrías ayudarme?', 'Eu gostaria de um café. Você poderia me ajudar?'],
    }),
    tempo('Futuro perfecto', {
      afirmativa: 'habré / habrás… + particípio',
      negativa: 'no habré terminado',
      interrogativa: '¿Habrás terminado?',
      uso: 'Ação que estará concluída antes de um momento futuro.',
      palavras: 'para el lunes, para entonces',
      exemplo: ['Para el viernes habré terminado.', 'Até sexta terei terminado.'],
    }),

    subtitulo('3.1 Indefinido x perfecto'),
    paragrafo(
      'O *pretérito perfecto* espanhol **não** é o nosso "tenho falado" (que indica repetição). *He hablado con Ana* = **falei** com a Ana. ' +
        'Para "tenho estudado muito" (repetição até agora), diga *Últimamente estudio mucho*, *He estudiado mucho* ou *He estado estudiando mucho*.'
    ),
    tabela('', ['Espanha', 'América Latina (geral)', 'Português'], `
Hoy he desayunado tarde. | Hoy desayuné tarde. | Hoje tomei café tarde.
Esta mañana he visto a Luis. | Esta mañana vi a Luis. | Hoje de manhã vi o Luis.
Ayer vi a Luis. | Ayer vi a Luis. | Ontem vi o Luis.
`, { ouvir: [0, 1] }),
    dica('Na dúvida, brasileiro acerta mais com o **indefinido** (*comí, hablé*): funciona em toda a América Latina e sempre com *ayer*, *en 2010* etc.'),
    atencao('O auxiliar é **haber**, nunca *tener*: *He comido* (não ~~Tengo comido~~). E nada fica entre os dois: *Ya **lo he visto***, não ~~He ya visto~~.'),

    subtitulo('3.2 Indefinido x imperfecto'),
    paragrafo('Funciona como em português: o **indefinido** conta o que aconteceu; o **imperfecto** descreve o cenário ou o hábito.'),
    exemplos(`
Dormía cuando sonó el teléfono. | Eu dormia quando o telefone tocou.
Antes vivíamos en Quito, pero en 2018 nos mudamos. | Antes morávamos em Quito, mas em 2018 nos mudamos.
`),

    tabela('3.3 Gerúndio e particípio', ['Regra', 'Exemplo'], `
Gerúndio de -ar: -ando | hablar → hablando
Gerúndio de -er e -ir: -iendo | comer → comiendo, vivir → viviendo
Vogal + -er / -ir: -yendo | leer → leyendo, oír → oyendo, ir → yendo
Particípio de -ar: -ado | hablar → hablado
Particípio de -er e -ir: -ido | comer → comido, vivir → vivido
`, { ouvir: [1] }),

    subtitulo('3.4 Pronomes reflexivos: levantarse'),
    tabela('', ['Pronome', 'Presente', 'Tradução'], `
yo | me levanto | eu me levanto
tú | te levantas | você se levanta
él / ella / usted | se levanta | ele se levanta
nosotros / nosotras | nos levantamos | nós nos levantamos
vosotros / vosotras | os levantáis | vocês se levantam (Espanha)
ellos / ellas / ustedes | se levantan | eles se levantam
`, { ouvir: [0, 1] }),
    dica(
      'Na rotina há mais reflexivos que no português: *me despierto* (acordo), *me ducho* (tomo banho), *me visto* (me visto), *me acuesto* (vou deitar), *me quedo* (fico).'
    ),
  ],
});
