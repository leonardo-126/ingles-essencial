secao({
  id: 'pronuncia',
  numero: 23,
  titulo: 'Pronúncia e Sotaques',
  resumo: 'J, ll, z, rr, vogais limpas, sílabas que enganam e as diferenças entre os países.',
  intro:
    'O espanhol se lê quase como se escreve. Para um brasileiro, o segredo é **não** trazer os hábitos do português: vogais nasais, "tch", "dj" e "u" no fim. Ouça cada exemplo no 🔊 e repita.',
  blocos: [
    tabela('23.1 Letras com som diferente', ['Letra', 'Som', 'Exemplo'], `
j | "rr" de "carro", mais raspado | jamón, trabajo | presunto, trabalho
g + e, i | igual ao j | gente, gimnasio | gente, academia
h | sempre muda | hola, ahora | olá, agora
ll / y | varia: "i", "dj" ou "x" (Argentina) | calle, yo | rua, eu
ñ | "nh" | mañana, niño | amanhã, menino
z / c + e, i | "s" na América; "th" do inglês em quase toda a Espanha | zapato, cena | sapato, jantar
s | sempre "ss", nunca "z" | casa, rosa | casa, rosa
ch | "tch" | mucho, noche | muito, noite
rr / r inicial | r vibrado, com a língua | perro, rojo | cachorro, vermelho
r entre vogais | como em "caro" | pero, caro | mas, caro
b / v | o mesmo som, "b" | vaca, beber | vaca, beber
d entre vogais | suave, quase "th" de "this" | nada, dedo | nada, dedo
que, qui / gue, gui | o "u" não se pronuncia | queso, guitarra | queijo, violão
güe, güi | com trema, o "u" se pronuncia | pingüino, vergüenza | pinguim, vergonha
`, { ouvir: [2] }),
    subtitulo('23.2 Hábitos do português para largar'),
    lista([
      '**Cinco vogais limpas**: *a, e, i, o, u*, sempre com o mesmo som. Não há "é/ê" nem "ó/ô": *café* tem o "e" médio.',
      '**e** e **o** no fim não viram "i" e "u": *noche* (não ~~"notchi"~~), *gato* (não ~~"gatu"~~).',
      '**t** e **d** antes de "i" não viram "tch" e "dj": *tía, día, diferente*.',
      '**l** no fim não vira "u": *Brasil, hotel, mal* com a língua atrás dos dentes.',
      '**Nada de vogal nasal**: em *canción, pan, también*, diga a vogal limpa e depois um "n" bem claro.',
      '**s** entre vogais não vira "z": *casa* soa "cassa", *mesa* soa "messa".',
      'Emende as palavras: *mis amigos* soa "mi-sa-mi-gos", sem "z".',
    ]),
    tabela('23.3 Pares que mudam o sentido', ['Palavra', 'Significado', 'Palavra', 'Significado'], `
pero | mas | perro | cachorro
caro | caro | carro | carro
ahora | agora | ahorra | economiza
ano | ânus | año | ano
hablo | eu falo | habló | ele falou
papa | batata; Papa | papá | papai
hombre | homem | hambre | fome
cuatro | quatro | cuarto | quarto
`, { ouvir: [0, 2] }),
    atencao('Capriche no **ñ**: *Tengo veinte **años***. Sem ele, a frase muda completamente.'),
    tabela('23.4 Heterotônicos: a sílaba forte muda', ['Espanhol', 'Português', 'Sílaba forte em espanhol'], `
academia | academia | -de-
alguien | alguém | al-
atmósfera | atmosfera | -mós-
cerebro | cérebro | -re-
democracia | democracia | -cra-
demagogia | demagogia | -go-
gaucho | gaúcho | gau-
héroe | herói | hé-
imbécil | imbecil | -bé-
límite | limite | lí-
magia | magia | ma-
micrófono | microfone | -cró-
nivel | nível | -vel
oxígeno | oxigênio | -xí-
océano | oceano | -cé-
periferia | periferia | -fe-
policía | polícia | -cí-
régimen | regime | ré-
síntoma | sintoma | sín-
teléfono | telefone | -lé-
tráquea | traqueia | trá-
vértigo | vertigem | vér-
`, { cartoes: { baralho: 'Heterotônicos', frente: 0, verso: [2], pergunta: 'Qual é a sílaba forte de' } }),
    tabela('23.5 Sotaques e diferenças entre os países', ['Lugar', 'O que você vai notar', 'Exemplo'], `
Espanha | "z" com a língua entre os dentes; vosotros; he comido | ¿Habéis comido ya?
México | fala clara; diminutivos; ahorita | Ahorita vengo.
Argentina e Uruguai | vos; ll e y com som de "x" | ¿Vos cómo te llamás?
Caribe | "s" aspirado ou mudo; ritmo rápido | ¿Cómo tú estás?
Colômbia | usted até entre amigos em várias regiões | ¿Usted qué hace?
Chile | fala rápida; "s" aspirado; po no fim | Sí, po.
`, { ouvir: [2] }),
    dica('Escolha **um** sotaque como modelo (séries, músicas, amigos) e imite. Todos são corretos, e todos se entendem.'),
  ],
});
