secao({
  id: 'gustar',
  numero: 10,
  titulo: 'Gustar e Verbos Parecidos',
  resumo: 'Me gusta, me encanta, me duele, me parece: a construção que mais confunde brasileiros.',
  intro:
    '**Gustar** não funciona como "gostar". A lógica é a de "**agradar**": *Me gusta el café* = "o café **me agrada**". ' +
    'Quem gosta vira *me, te, le…*, e o verbo concorda com **aquilo de que se gosta**.',
  blocos: [
    tabela('10.1 A estrutura', ['Quem gosta', 'Pronome', 'Uma coisa ou um verbo', 'Várias coisas'], `
(a mí) | me | me gusta el café | me gustan los gatos
(a ti) | te | te gusta el café | te gustan los gatos
(a él / ella / usted) | le | le gusta el café | le gustan los gatos
(a nosotros) | nos | nos gusta el café | nos gustan los gatos
(a vosotros) | os | os gusta el café | os gustan los gatos
(a ellos / ustedes) | les | les gusta el café | les gustan los gatos
`, { ouvir: [2, 3] }),
    regra(
      '**Gusta** + singular ou infinitivo: *Me gust**a** la playa*, *Me gust**a** bailar y cantar*. **Gustan** + plural: *Me gust**an** las playas*. ' +
        'Nunca use *de* nem *yo*: ~~Yo gusto de café~~. E o substantivo leva artigo: *Me gusta **el** café*.'
    ),
    dica(
      'O **a mí, a ti, a Juan** é opcional e serve para destacar ou esclarecer: ***A Juan** le gusta el fútbol, pero **a mí** no*. ' +
        'Mesmo com ele, o pronome continua obrigatório: *A Juan **le** gusta* (não ~~Juan gusta~~).'
    ),
    exemplos(`
¿Te gusta el chocolate? — Sí, me encanta. | Você gosta de chocolate? — Sim, adoro.
No me gustan las películas de terror. | Não gosto de filmes de terror.
A mis padres les gusta viajar. | Meus pais gostam de viajar.
Me gustaría vivir en Buenos Aires. | Eu gostaria de morar em Buenos Aires.
`),
    tabela('10.2 Concordar e discordar', ['Alguém diz', 'Você concorda', 'Você discorda'], `
Me gusta el té. | A mí también. | A mí no.
No me gusta el té. | A mí tampoco. | A mí sí.
Quiero ir. | Yo también. | Yo no.
No quiero ir. | Yo tampoco. | Yo sí.
`, { ouvir: [0, 1, 2] }),
    atencao('"Eu também não" = ***yo tampoco*** / ***a mí tampoco***, nunca ~~yo también no~~.'),
    tabela('10.3 Verbos que funcionam como gustar', ['Verbo', 'Significado', 'Exemplo'], `
encantar | adorar | Me encanta esta canción. | Adoro esta música.
interesar | interessar | Me interesa la historia. | Eu me interesso por história.
importar | importar | No me importa. | Não me importo.
molestar | incomodar | ¿Te molesta el ruido? | O barulho te incomoda?
doler | doer | Me duelen los pies. | Meus pés doem.
parecer | achar, parecer | Me parece caro. | Acho caro.
faltar | faltar | Me faltan dos páginas. | Faltam duas páginas para mim.
sobrar | sobrar | Nos sobra comida. | Está sobrando comida.
quedar | restar; ficar (roupa) | Te queda bien esa camisa. | Essa camisa fica bem em você.
apetecer | dar vontade (Espanha) | ¿Te apetece un café? | Está a fim de um café?
costar | custar, ter dificuldade | Me cuesta madrugar. | Tenho dificuldade de acordar cedo.
caer bien / mal | simpatizar / não ir com a cara | Tu amiga me cae bien. | Fui com a cara da sua amiga.
dar miedo | dar medo | Me dan miedo las arañas. | Tenho medo de aranhas.
dar igual | tanto fazer | Me da igual. | Tanto faz para mim.
hacer falta | fazer falta, precisar | Me hace falta dormir. | Estou precisando dormir.
pasar | acontecer | ¿Qué te pasa? | O que está acontecendo com você?
`, { cartoes: { baralho: 'Verbos como gustar', frente: 0, verso: [1] } }),
    dica('**Me encanta** já significa "adoro": não leva *mucho* (~~me encanta mucho~~). E para pessoas, *me gusta Ana* costuma indicar interesse amoroso; para simpatia, diga *Ana me cae bien*.'),
  ],
});
