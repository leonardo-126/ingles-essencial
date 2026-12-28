secao({
  id: 'pronomes',
  numero: 14,
  titulo: 'Pronomes: tú, vos, usted, lo, le, se lo…',
  resumo: 'Como tratar as pessoas em cada país, os pronomes de objeto, os relativos e os indefinidos.',
  intro:
    'O brasileiro costuma omitir o objeto ("Vi ontem") ou usar "ele" ("Vi ele"). Em espanhol, o pronome de objeto é **obrigatório** e tem forma própria: *Lo vi ayer*.',
  blocos: [
    tabela('14.1 Como dizer "você"', ['Pronome', 'Quem usa', 'Exemplo'], `
tú | informal: Espanha, México, Peru, Caribe… | ¿Tú eres de aquí? | Você é daqui?
vos | informal: Argentina, Uruguai, Paraguai, América Central… | ¿Vos sos de acá? | Você é daqui?
usted | formal em geral; na Colômbia e na Costa Rica, também informal | ¿Usted es de aquí? | O senhor é daqui?
vosotros / vosotras | "vocês" informal, só na Espanha | ¿Vosotros sois de aquí? | Vocês são daqui?
ustedes | "vocês": formal na Espanha, geral na América | ¿Ustedes son de aquí? | Vocês são daqui?
`),
    regra('**Usted** e **ustedes** usam o verbo de *él / ellos*, como o nosso "você": *usted **tiene***, *ustedes **tienen***. Nunca misture: ~~usted tienes~~.'),
    dica('O sujeito normalmente **não aparece**, porque o verbo já mostra quem é: *Hablo español*, não *Yo hablo español*. Use *yo, tú…* para contrastar: ***Yo** cocino y **tú** lavas*.'),

    tabela('14.2 Pronomes de objeto', ['Pessoa', 'Direto (o, a)', 'Indireto (lhe, para)', 'Reflexivo'], `
yo | me | me | me
tú / vos | te | te | te
él / ella / usted | lo, la | le | se
nosotros | nos | nos | nos
vosotros | os | os | os
ellos / ellas / ustedes | los, las | les | se
`, { ouvir: [1, 2, 3] }),
    exemplos(`
¿Viste la película? — Sí, la vi ayer. | Você viu o filme? — Sim, vi ontem.
A Luis lo conozco bien. | O Luis eu conheço bem.
Le di el libro a Ana. | Dei o livro para a Ana.
`),
    regra(
      '**Le** ou **les** antes de *lo, la, los, las* viram **se**: *Le doy el libro* → ***Se lo** doy* (nunca ~~le lo doy~~). A ordem é sempre indireto + direto: *me lo, te la, se los*.'
    ),
    atencao('Na Espanha é aceito dizer *le* no lugar de *lo* para **um homem**: *Le vi ayer*. Entenda, mas pode usar *lo* sempre.'),
    tabela('14.3 Onde vai o pronome', ['Verbo', 'Posição', 'Exemplo'], `
Conjugado | antes, separado | Te llamo mañana. | Te ligo amanhã.
Infinitivo | depois, colado | Quiero verte. | Quero te ver.
Gerúndio | depois, colado | Estoy esperándolo. | Estou esperando por ele.
Imperativo afirmativo | depois, colado | Llámame. | Me ligue.
Imperativo negativo | antes, separado | No me llames. | Não me ligue.
`, { ouvir: [2] }),
    dica('Com dois verbos há duas opções certas: *Quiero ver**te*** ou ***Te** quiero ver*. O que não existe é o pronome no meio: ~~Quiero te ver~~.'),

    tabela('14.4 Pronomes relativos', ['Pronome', 'Refere-se a', 'Exemplo'], `
que | pessoas e coisas (o mais usado) | El libro que leo es bueno. | O livro que leio é bom.
quien / quienes | pessoas, depois de preposição | La chica con quien hablé. | A moça com quem falei.
el que / la que | depois de preposição; "aquele que" | La casa en la que vivo. | A casa em que moro.
lo que | o que, aquilo que | No entiendo lo que dices. | Não entendo o que você diz.
donde | lugar | La ciudad donde nací. | A cidade onde nasci.
cuyo / cuya | cujo (formal) | El autor cuyo libro leí. | O autor cujo livro li.
el cual / la cual | o qual, a qual (formal) | La razón por la cual vine. | A razão pela qual vim.
`),
    tabela('14.5 Indefinidos', ['Espanhol', 'Português', 'Exemplo'], `
alguien | alguém | ¿Hay alguien ahí? | Tem alguém aí?
nadie | ninguém | No vino nadie. | Não veio ninguém.
algo | algo, alguma coisa | ¿Quieres algo? | Quer alguma coisa?
nada | nada | No quiero nada. | Não quero nada.
alguno / alguna | algum, alguma | ¿Alguno de ustedes habla inglés? | Algum de vocês fala inglês?
ninguno / ninguna | nenhum, nenhuma | Ninguna me gusta. | Não gosto de nenhuma.
todo el mundo | todo mundo | Todo el mundo lo sabe. | Todo mundo sabe.
cualquiera | qualquer um | Cualquiera puede hacerlo. | Qualquer um pode fazer isso.
`, { cartoes: { baralho: 'Pronomes indefinidos', frente: 0, verso: [1] } }),
    regra('Se a palavra negativa vem **depois** do verbo, o **no** é obrigatório: ***No** vino **nadie***. Se vem **antes**, o *no* some: ***Nadie** vino*.'),
  ],
});
