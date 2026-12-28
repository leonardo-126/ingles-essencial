secao({
  id: 'colocacoes',
  numero: 16,
  titulo: 'Combinações: HACER, TOMAR, DAR, PONER, ECHAR',
  resumo: 'As combinações que nativos usam: hacer cola, dar un paseo, echar de menos, ponerse triste…',
  intro: 'Certas palavras andam juntas. Dizer *echar de menos* em vez de traduzir "sentir falta" é o que faz o espanhol soar natural.',
  blocos: [
    tabela('16.1 HACER, TOMAR, DAR', ['HACER', 'TOMAR', 'DAR'], `
hacer una pregunta (fazer uma pergunta) | tomar una decisión (tomar uma decisão) | dar un paseo (dar um passeio)
hacer la compra (fazer compras de mercado) | tomar el sol (tomar sol) | dar las gracias (agradecer)
hacer cola / fila (fazer fila) | tomar un café (tomar um café) | dar una vuelta (dar uma volta)
hacer la cama (arrumar a cama) | tomar el autobús (pegar o ônibus) | dar clases (dar aulas)
hacer ejercicio (fazer exercício) | tomar notas (tomar nota) | dar vergüenza (dar vergonha)
hacer las maletas (fazer as malas) | tomar asiento (sentar-se) | dar un beso (dar um beijo)
hacer daño (machucar) | tomar en serio (levar a sério) | dar pena (dar pena; dar vergonha no México)
hacer caso (dar atenção, obedecer) | tomar el pelo (zoar alguém) | dar a luz (dar à luz)
`, { ouvir: [] }),
    tabela('16.2 PONER, ECHAR, LLEVAR', ['PONER', 'ECHAR', 'LLEVAR'], `
poner la mesa (pôr a mesa) | echar de menos (sentir falta, Esp.) | llevar gafas (usar óculos)
poner música (colocar música) | echar una mano (dar uma mão) | llevar ropa (vestir)
poner atención (prestar atenção, Am.) | echar un vistazo (dar uma olhada) | llevar a alguien (dar carona, levar)
poner la tele (ligar a TV) | echar la culpa (pôr a culpa) | llevarse bien (dar-se bem)
poner una excusa (dar uma desculpa) | echar una siesta (tirar um cochilo) | llevar tiempo (levar tempo)
`, { ouvir: [] }),
    tabela('16.3 "Ficar" e "virar": verbos de mudança', ['Verbo', 'Uso', 'Exemplo'], `
ponerse | mudança passageira (humor, cor, saúde) | Se puso triste. | Ficou triste.
quedarse | resultado, estado que fica; permanecer | Se quedó sordo. Me quedé en casa. | Ficou surdo. Fiquei em casa.
volverse | mudança de caráter | Se volvió muy egoísta. | Ficou muito egoísta.
hacerse | profissão, religião, evolução | Se hizo rica. Se hizo abogado. | Ficou rica. Virou advogado.
convertirse en | transformação | Se convirtió en un héroe. | Virou um herói.
llegar a ser | conquista depois de esforço | Llegó a ser presidenta. | Chegou a ser presidente.
`, { cartoes: { baralho: 'Verbos de mudança', frente: 0, verso: [1], pergunta: 'Quando se usa' } }),
    atencao('"Ficar" de localização é **estar** ou **quedar**: *El museo **queda** cerca*. E "ficar com" (escolher algo) é **quedarse con**: *Me quedo con este*.'),
    tabela('16.4 Outras combinações frequentes', ['Espanhol', 'Português'], `
prestar atención | prestar atenção
perder el tiempo | perder tempo
perder el tren | perder o trem
ahorrar dinero | economizar dinheiro
gastar dinero | gastar dinheiro
pasarlo bien | divertir-se
tener sentido | fazer sentido
decir la verdad | dizer a verdade
decir mentiras | contar mentiras
cumplir años | fazer aniversário
cumplir una promesa | cumprir uma promessa
sacar una foto | tirar uma foto
sacar buenas notas | tirar boas notas
enamorarse | apaixonar-se
extrañar a alguien | sentir falta de alguém (América)
quedar con alguien | marcar de encontrar alguém (Espanha)
ir de compras | ir às compras
estar de acuerdo | concordar
montar en bicicleta | andar de bicicleta
tocar la guitarra | tocar violão
`, { cartoes: { baralho: 'Combinações', frente: 0, verso: [1] } }),
    dica('**Estar de acuerdo** usa *estar*: *Estoy de acuerdo contigo* (concordo com você). *Concordar* existe, mas quase não se usa na conversa.'),
  ],
});
