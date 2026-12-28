secao({
  id: 'preposicoes',
  numero: 9,
  titulo: 'Preposições',
  resumo: 'A, en, de, por x para, o "a" de pessoa e os verbos com preposição diferente do português.',
  intro: 'As preposições são parecidas com as nossas, e por isso enganam. Foque nas que **mudam**: *a*, *en*, *por* e *para*.',
  blocos: [
    tabela('9.1 As principais', ['Preposição', 'Uso', 'Exemplo'], `
a | destino, hora, objeto direto de pessoa | Voy a Madrid. Llego a las ocho. | Vou a Madri. Chego às oito.
en | lugar (em, dentro, sobre), transporte, mês e ano | Estoy en casa. Viajo en tren. | Estou em casa. Viajo de trem.
de | origem, posse, material, assunto | Soy de Brasil. El libro de Ana. | Sou do Brasil. O livro da Ana.
con | companhia, instrumento | Voy con mi madre. | Vou com a minha mãe.
sin | sem | Café sin azúcar. | Café sem açúcar.
desde ... hasta | de/desde ... até | Trabajo desde las nueve hasta las cinco. | Trabalho das nove às cinco.
entre | entre | Está entre el banco y el hotel. | Fica entre o banco e o hotel.
hacia | em direção a; por volta de | Camina hacia el parque. | Caminha em direção ao parque.
sobre | sobre, em cima de; por volta de | El libro está sobre la mesa. | O livro está sobre a mesa.
contra | contra | Juegan contra Uruguay. | Jogam contra o Uruguai.
durante | durante | Dormí durante el vuelo. | Dormi durante o voo.
`, { cartoes: { baralho: 'Preposições', frente: 0, verso: [1], pergunta: 'Qual é o uso de' } }),
    regra(
      '**Meios de transporte** usam **en**: *en coche, en autobús, en avión, en bicicleta* (nunca ~~de coche~~). Exceções: *a pie* (a pé) e *a caballo*.'
    ),
    subtitulo('9.2 O "a" de pessoa'),
    paragrafo(
      'Quando o objeto direto é uma **pessoa** definida (ou um bicho de estimação), o espanhol põe **a** antes. Em português não existe.'
    ),
    exemplos(`
Veo a María. | Vejo a Maria.
Busco a mi hermano. | Procuro meu irmão.
¿A quién llamaste? | Para quem você ligou?
Veo la tele. | Vejo TV. (coisa: sem "a")
`),
    dica('Com *tener*, normalmente não se usa: *Tengo dos hermanos*. E pessoa indefinida também dispensa: *Busco un médico* (qualquer médico).'),

    subtitulo('9.3 Por x para'),
    tabela('', ['Preposição', 'Uso', 'Exemplo'], `
para | finalidade | Estudio para aprender. | Estudo para aprender.
para | destinatário | Este regalo es para ti. | Este presente é para você.
para | prazo | Es para el lunes. | É para segunda.
para | destino | Salgo para Lima. | Saio para Lima.
para | opinião | Para mí, es fácil. | Para mim, é fácil.
por | causa, motivo | Lo hice por amor. | Fiz isso por amor.
por | lugar por onde se passa | Paseamos por el parque. | Passeamos pelo parque.
por | meio | Te llamo por teléfono. | Te ligo por telefone.
por | troca, preço | Lo compré por diez euros. | Comprei por dez euros.
por | parte do dia | Estudio por la mañana. | Estudo de manhã.
por | frequência | Dos veces por semana. | Duas vezes por semana.
`),
    atencao('**Por la mañana / tarde / noche** (na América também *en la mañana*). Mas com hora marcada: *a las ocho **de** la mañana*.'),

    tabela('9.4 Lugar', ['Espanhol', 'Português'], `
encima de | em cima de
debajo de | embaixo de
delante de | na frente de
detrás de | atrás de
al lado de | ao lado de
cerca de | perto de
lejos de | longe de
dentro de | dentro de
fuera de | fora de
enfrente de | em frente a
a la derecha de | à direita de
a la izquierda de | à esquerda de
alrededor de | ao redor de
al final de | no fim de
aquí / acá | aqui / cá
ahí | aí
allí / allá | ali / lá
arriba / abajo | em cima / embaixo
`, { cartoes: { baralho: 'Lugar', frente: 0, verso: [1] } }),

    tabela('9.5 Verbos com preposição (memorize!)', ['Espanhol', 'Português'], `
ir a | ir a, ir para
llegar a | chegar a, chegar em
jugar al (fútbol) | jogar (futebol)
parecerse a | parecer-se com
ayudar a | ajudar a
aprender a | aprender a
invitar a | convidar para
pensar en | pensar em
confiar en | confiar em
fijarse en | reparar em
tardar en | demorar para
soñar con | sonhar com
casarse con | casar com
contar con | contar com
enojarse con / enfadarse con | ficar bravo com
acordarse de | lembrar-se de
olvidarse de | esquecer-se de
enamorarse de | apaixonar-se por
darse cuenta de | perceber
quejarse de | reclamar de
tratar de | tentar
preocuparse por | preocupar-se com
interesarse por | interessar-se por
preguntar por | perguntar por
entrar en / entrar a | entrar em
`, { cartoes: { baralho: 'Verbos + preposição', frente: 0, verso: [1] } }),
    atencao(
      'Sem preposição em espanhol: *necesito ayuda* (preciso **de** ajuda), *recuerdo su nombre* (me lembro **do** nome dele), *me gusta el café* (gosto **de** café). ' +
        'E movimento pede **a**, não *en*: *Llegué **a** casa* (cheguei **em** casa), *Fui **al** cine*.'
    ),
    tabela('9.6 Pronomes depois de preposição', ['Pronome', 'Com preposição', 'Com "con"'], `
yo | para mí | conmigo
tú | para ti | contigo
él / ella / usted | para él, para ella, para usted | con él, con ella, con usted
nosotros | para nosotros | con nosotros
ellos / ustedes | para ellos, para ustedes | con ellos, con ustedes
`, { ouvir: [0, 1, 2] }),
  ],
});
