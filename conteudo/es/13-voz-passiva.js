secao({
  id: 'voz-passiva',
  numero: 13,
  titulo: 'Voz Passiva, "Se" e Discurso Indireto',
  resumo: 'Se vende, se habla, fue construido por… e como relatar o que alguém disse.',
  intro: 'Na fala, o espanhol quase sempre prefere o **se** à passiva com *ser*. É a forma dos anúncios, receitas e avisos.',
  blocos: [
    subtitulo('13.1 Passiva com ser + participio'),
    paragrafo('Comum em textos e notícias. O particípio concorda com o sujeito, e quem faz vem com **por**.'),
    tabela('', ['Tempo', 'Ativa', 'Passiva'], `
Presente | El chef prepara los platos. | Los platos son preparados por el chef. | Os pratos são preparados pelo chef.
Indefinido | Gaudí diseñó la casa. | La casa fue diseñada por Gaudí. | A casa foi projetada por Gaudí.
Perfecto | Han vendido el hotel. | El hotel ha sido vendido. | O hotel foi vendido.
Futuro | Construirán una escuela. | Una escuela será construida. | Uma escola será construída.
`, { ouvir: [1, 2] }),
    subtitulo('13.2 Se passivo e impessoal'),
    tabela('', ['Uso', 'Exemplo'], `
Coisa no singular | Se vende casa. | Vende-se casa.
Coisa no plural: verbo no plural | Se venden casas. | Vendem-se casas.
"A gente", qualquer pessoa | Aquí se come bien. | Aqui se come bem.
Regra ou proibição | No se puede fumar. | Não se pode fumar.
Instrução | Se cortan las cebollas. | Cortam-se as cebolas.
Com pessoa + a: verbo no singular | Se busca a los culpables. | Procuram-se os culpados.
`, { ouvir: [1] }),
    dica(
      '"A gente" não tem tradução literal: diga **nosotros** (*vamos*) ou **se** (*aquí se come bien*). *La gente* significa "**as pessoas**" e pede verbo no singular: *La gente **es** amable*.'
    ),
    subtitulo('13.3 Se acidental: "se me cayó"'),
    paragrafo('Para algo que aconteceu sem querer: **se + me/te/le/nos/les + verbo**. O verbo concorda com a coisa.'),
    exemplos(`
Se me cayó el vaso. | Deixei cair o copo (sem querer).
Se me olvidaron las llaves. | Esqueci as chaves.
Se nos hizo tarde. | Ficou tarde para nós.
`),
    subtitulo('13.4 Discurso indireto'),
    paragrafo('Quando quem relata fala no passado (*dijo que…*), o verbo costuma voltar um passo, como em português.'),
    tabela('', ['Direto', 'Indireto'], `
"Estoy cansada." (presente) | Dijo que estaba cansada. | Disse que estava cansada.
"Trabajé ayer." (indefinido) | Dijo que había trabajado el día anterior. | Disse que tinha trabalhado no dia anterior.
"He terminado." (perfecto) | Dijo que había terminado. | Disse que tinha terminado.
"Llamaré mañana." (futuro) | Dijo que llamaría al día siguiente. | Disse que ligaria no dia seguinte.
"¿Tienes hambre?" (pergunta sim/não) | Me preguntó si tenía hambre. | Perguntou se eu estava com fome.
"¿Dónde vives?" (pergunta aberta) | Me preguntó dónde vivía. | Perguntou onde eu morava.
"Cierra la puerta." (ordem) | Me pidió que cerrara la puerta. | Pediu que eu fechasse a porta.
`, { ouvir: [0, 1] }),
    regra('Ordem ou pedido relatado leva **que + subjuntivo**: *Me dijo **que fuera*** (me disse **para ir**). Nunca ~~me dijo para ir~~.'),
    atencao('**Pedir** x **preguntar**: *pedir* é pedir algo (*Pedí un café*); *preguntar* é fazer uma pergunta (*Pregunté la hora*). "Fazer uma pergunta" = *hacer una pregunta*.'),
  ],
});
