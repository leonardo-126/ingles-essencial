secao({
  id: 'verbos-irregulares',
  numero: 4,
  titulo: 'Verbos Irregulares Mais Usados',
  resumo: 'As trocas de vogal (quiero, puedo, pido), os passados fortes (tuve, hice) e os particípios.',
  intro:
    'Os irregulares do espanhol seguem **padrões**. Aprenda o padrão e você acerta dezenas de verbos. ' +
    'Nas trocas de vogal, *nosotros* e *vosotros* ficam regulares.',
  blocos: [
    tabela('4.1 Trocas de vogal no presente', ['Pronome', 'e → ie: querer', 'o → ue: poder', 'e → i: pedir', 'u → ue: jugar'], `
yo | quiero | puedo | pido | juego
tú | quieres | puedes | pides | juegas
él / ella / usted | quiere | puede | pide | juega
nosotros / nosotras | queremos | podemos | pedimos | jugamos
vosotros / vosotras | queréis | podéis | pedís | jugáis
ellos / ellas / ustedes | quieren | pueden | piden | juegan
`, { ouvir: [0, 1, 2, 3, 4] }),
    tabela('Verbos que seguem cada padrão', ['Padrão', 'Verbos'], `
e → ie | pensar, empezar, cerrar, entender, perder, preferir, sentir, despertar
o → ue | dormir, volver, encontrar, contar, recordar, costar, morir, almorzar
e → i | servir, repetir, seguir, vestirse, reír, elegir
c → zc (só yo) | conocer: conozco, parecer: parezco, traducir: traduzco
`, { ouvir: [1] }),
    dica('Muitas vezes o ditongo aparece onde o português tem "é" ou "ó" aberto: *p**ie**rdo* = p**e**rco, *p**ue**rta* = p**o**rta, *s**ie**te* = s**e**te, *n**ue**ve* = n**o**ve.'),

    tabela('4.2 Presente dos irregulares mais comuns', ['Infinitivo', 'yo', 'tú', 'él / ella', 'nosotros', 'ellos', 'Tradução'], `
ir | voy | vas | va | vamos | van | ir
hacer | hago | haces | hace | hacemos | hacen | fazer
decir | digo | dices | dice | decimos | dicen | dizer
venir | vengo | vienes | viene | venimos | vienen | vir
poner | pongo | pones | pone | ponemos | ponen | pôr, colocar
salir | salgo | sales | sale | salimos | salen | sair
traer | traigo | traes | trae | traemos | traen | trazer
saber | sé | sabes | sabe | sabemos | saben | saber
dar | doy | das | da | damos | dan | dar
ver | veo | ves | ve | vemos | ven | ver
oír | oigo | oyes | oye | oímos | oyen | ouvir
caer | caigo | caes | cae | caemos | caen | cair
`, { ouvir: [0, 1, 2, 3, 4, 5] }),

    tabela('4.3 Passado irregular (indefinido)', ['Infinitivo', 'yo', 'tú', 'él / ella', 'nosotros', 'ellos', 'Tradução'], `
ser / ir | fui | fuiste | fue | fuimos | fueron | ser / ir
tener | tuve | tuviste | tuvo | tuvimos | tuvieron | ter
estar | estuve | estuviste | estuvo | estuvimos | estuvieron | estar
hacer | hice | hiciste | hizo | hicimos | hicieron | fazer
poder | pude | pudiste | pudo | pudimos | pudieron | poder
poner | puse | pusiste | puso | pusimos | pusieron | pôr
querer | quise | quisiste | quiso | quisimos | quisieron | querer
saber | supe | supiste | supo | supimos | supieron | saber
venir | vine | viniste | vino | vinimos | vinieron | vir
decir | dije | dijiste | dijo | dijimos | dijeron | dizer
traer | traje | trajiste | trajo | trajimos | trajeron | trazer
dar | di | diste | dio | dimos | dieron | dar
ver | vi | viste | vio | vimos | vieron | ver
dormir | dormí | dormiste | durmió | dormimos | durmieron | dormir
pedir | pedí | pediste | pidió | pedimos | pidieron | pedir
`, { ouvir: [0, 1, 2, 3, 4, 5] }),
    regra(
      'Os passados fortes **não levam acento**: *tuve, hice, dijo, vino* (não ~~tuvé~~, ~~dijó~~). ' +
        'E com **j** a terminação é **-eron**, sem i: *dijeron, trajeron* (nunca ~~dijieron~~).'
    ),
    tabela('4.4 Imperfecto: só três irregulares', ['Infinitivo', 'yo', 'tú', 'él / ella', 'nosotros', 'ellos'], `
ser | era | eras | era | éramos | eran
ir | iba | ibas | iba | íbamos | iban
ver | veía | veías | veía | veíamos | veían
`, { ouvir: [0, 1, 2, 3, 4, 5] }),
    tabela('4.5 Futuro e condicional: raiz irregular', ['Infinitivo', 'Futuro (yo)', 'Condicional (yo)'], `
tener | tendré | tendría
poder | podré | podría
hacer | haré | haría
decir | diré | diría
venir | vendré | vendría
poner | pondré | pondría
salir | saldré | saldría
saber | sabré | sabría
querer | querré | querría
haber | habré | habría
`, { ouvir: [0, 1, 2] }),

    tabela('4.6 Particípios irregulares', ['Infinitivo', 'Particípio', 'Tradução'], `
abrir | abierto | aberto
cubrir | cubierto | coberto
decir | dicho | dito
escribir | escrito | escrito
freír | frito / freído | frito
hacer | hecho | feito
imprimir | impreso / imprimido | impresso
morir | muerto | morto
poner | puesto | posto
resolver | resuelto | resolvido
romper | roto | quebrado
ver | visto | visto
volver | vuelto | voltado
`, { ouvir: [0, 1], cartoes: { baralho: 'Particípios irregulares', frente: 0, verso: [1], pergunta: 'Particípio de' } }),
    atencao('Vários verbos com particípio curto em português são **regulares** em espanhol: *he **pagado*** (não ~~pago~~), *he **ganado*** (não ~~gano~~), *he **gastado***, *he **aceptado***.'),

    tabela('4.7 Os irregulares para praticar', ['Infinitivo', 'yo (presente)', 'yo (passado)', 'Tradução'], `
andar | ando | anduve | andar
buscar | busco | busqué | procurar
caer | caigo | caí | cair
cerrar | cierro | cerré | fechar
conducir | conduzco | conduje | dirigir
conocer | conozco | conocí | conhecer
dar | doy | di | dar
decir | digo | dije | dizer
dormir | duermo | dormí | dormir
empezar | empiezo | empecé | começar
encontrar | encuentro | encontré | encontrar
estar | estoy | estuve | estar
hacer | hago | hice | fazer
ir | voy | fui | ir
jugar | juego | jugué | jogar, brincar
llegar | llego | llegué | chegar
oír | oigo | oí | ouvir
pedir | pido | pedí | pedir
perder | pierdo | perdí | perder
poder | puedo | pude | poder
poner | pongo | puse | pôr
querer | quiero | quise | querer
saber | sé | supe | saber
salir | salgo | salí | sair
seguir | sigo | seguí | seguir, continuar
sentir | siento | sentí | sentir
ser | soy | fui | ser
tener | tengo | tuve | ter
traer | traigo | traje | trazer
venir | vengo | vine | vir
ver | veo | vi | ver
volver | vuelvo | volví | voltar
`, { ouvir: [0, 1, 2], cartoes: { baralho: 'Verbos irregulares', frente: 0, verso: [1, 2, 3], pergunta: 'Presente (yo) · passado (yo) · tradução de' } }),
  ],
});
