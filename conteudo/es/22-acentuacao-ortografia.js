secao({
  id: 'acentuacao-ortografia',
  numero: 22,
  titulo: 'Acentuação e Ortografia',
  resumo: 'Onde vai o acento, si x sí, os sinais ¿ ¡, a letra ñ e as diferenças de escrita.',
  intro:
    'O espanhol só tem **um acento** (´). Não há circunflexo, crase nem til de nasal. E as regras são curtas: três tipos de palavra.',
  blocos: [
    tabela('22.1 As três regras', ['Sílaba forte', 'Leva acento quando…', 'Exemplo'], `
Última (aguda) | termina em vogal, -n ou -s | café, canción, inglés (mas: papel, ciudad)
Penúltima (llana) | NÃO termina em vogal, -n ou -s | árbol, fácil, lápiz (mas: casa, joven, lunes)
Antepenúltima (esdrújula) | sempre | música, teléfono, sábado
`, { ouvir: [2] }),
    regra(
      '**Hiato:** *i* ou *u* fortes ao lado de *a, e, o* sempre levam acento: *día, país, oír, Raúl, policía*. ' +
        'Por isso *polic**í**a* tem acento em espanhol e "polícia" tem outro som em português.'
    ),
    atencao(
      'Palavras em **-ía** têm o "i" forte: *energ**í**a*, *alegr**í**a*. Já *familia, historia, academia, farmacia* não levam acento.'
    ),
    tabela('22.2 Acento que muda o sentido', ['Sem acento', 'Significado', 'Com acento', 'Significado'], `
el | o (artigo) | él | ele
tu | teu, seu | tú | você
mi | meu | mí | mim
si | se | sí | sim
se | se | sé | sei; seja
te | te | té | chá
de | de | dé | dê
mas | mas (literário) | más | mais
aun | até, inclusive | aún | ainda
que | que | qué | que? o quê
como | como | cómo | como?
`, { ouvir: [0, 2] }),
    dica(
      'Hoje **solo** (sozinho ou "somente") e os demonstrativos **este, ese, aquel** se escrevem **sem acento**. Você ainda verá *sólo* e *éste* em textos antigos. ' +
        'Monossílabos como *fue, dio, vio, ti* nunca levam.'
    ),
    subtitulo('22.3 Pontuação'),
    exemplos(`
¿Cómo te llamas? | Como você se chama?
¡Qué alegría verte! | Que alegria te ver!
Ana, ¿vienes mañana? | Ana, você vem amanhã?
`),
    paragrafo('O sinal de abertura vai **onde a pergunta começa**, não necessariamente no início da frase.'),
    subtitulo('22.4 Diferenças de escrita'),
    tabela('', ['Português', 'Espanhol', 'Exemplo'], `
-ção | -ción | nação → nación
-são | -sión | televisão → televisión
-dade | -dad | cidade → ciudad
-agem | -aje | viagem → viaje
-vel | -ble | possível → posible
nh | ñ | Espanha → España
lh | j (muitas vezes) | filho → hijo, mulher → mujer
ch | ll (muitas vezes) | chuva → lluvia, chave → llave
f- | h- (muitas vezes) | fazer → hacer, farinha → harina
ç | z ou c | braço → brazo, cabeça → cabeza
ss | s | passar → pasar
qua- | cua- | quatro → cuatro, quando → cuando
-m no fim | -n | bem → bien, jardim → jardín
`, { ouvir: [] }),
    regra(
      'Em espanhol **não existem** *ç, ss, nh, lh, ã, õ*. As únicas consoantes dobradas são **c, r, l, n**: *a**cc**ión, pe**rr**o, ca**ll**e, pere**nn**e* (dica: as letras de **"CaRoLiNa"**).'
    ),
    tabela('22.5 Mudanças para manter o som', ['Verbo', 'Mudança', 'Exemplo'], `
-car | c → qu antes de e | buscar → busqué
-gar | g → gu antes de e | llegar → llegué
-zar | z → c antes de e | empezar → empecé
-ger / -gir | g → j antes de a, o | elegir → elijo
`, { ouvir: [2] }),
    tabela('22.6 Maiúsculas', ['Regra', 'Exemplo'], `
Dias, meses e idiomas: minúscula | lunes, enero, español
Nacionalidades: minúscula | Soy brasileño.
Países e nomes: maiúscula | Colombia, Ana López
Tratamento por extenso: minúscula | el señor López
Abreviado: maiúscula | Sr. López, Ud.
`, { ouvir: [] }),
  ],
});
