secao({
  id: 'plano-de-estudo',
  numero: 24,
  titulo: 'Como Construir Vocabulário — Plano de Estudo',
  resumo: 'Técnicas que funcionam e um plano semanal pronto para seguir.',
  intro: 'Técnicas simples para aprender palavras novas e não esquecer mais.',
  blocos: [
    lista([
      '**Repetição espaçada:** use flashcards (a aba **Praticar** deste site, ou o Anki, gratuito no computador, no Android e na web). A **Revisão de hoje**, no menu, traz cada palavra de volta 1, 3, 7 e 30 dias depois.',
      '**Aprenda em blocos (chunks):** em vez de decorar "decision", decore "make a decision". Frases inteiras fixam melhor.',
      '**Crie suas próprias frases:** para cada palavra nova, escreva 2 frases sobre a sua vida real.',
      '**10 palavras por dia** = 300 por mês = mais de 3.600 por ano. Com cerca de 3.000 palavras (as mais frequentes) você já conhece cerca de 90% das palavras de uma conversa comum.',
      '**Input diário:** séries com legenda em inglês, podcasts, músicas e notícias fáceis (VOA Learning English, BBC Learning English).',
      '**Shadowing:** ouça um trecho curto e repita imitando entonação e ritmo. Excelente para pronúncia. Use o botão 🔊 dos exemplos deste site.',
      '**Fale sozinho:** narre o que está fazendo em inglês ("Now I\'m making coffee...").',
      '**Diário em inglês:** escreva 5 linhas por dia usando os conectores deste guia.',
      '**Mude o idioma** do celular e dos aplicativos para inglês.',
      '**Não traduza palavra por palavra:** tente pensar em blocos e em situações.',
    ]),

    tabela('Plano semanal sugerido', ['Dia', 'Foco', 'Atividade'], `
Segunda | Conectores | Escolha 5 conectores e escreva 2 frases com cada.
Terça | Tempos verbais | Revise um tempo verbal e escreva 10 frases sobre sua rotina.
Quarta | Vocabulário temático | Um tema do capítulo 17 + flashcards.
Quinta | Phrasal verbs | 10 phrasal verbs + uma pequena história usando todos.
Sexta | Listening | Um episódio de série ou podcast; anote 10 palavras novas.
Sábado | Speaking | Grave um áudio de 2 minutos falando sobre sua semana.
Domingo | Revisão | Revise todos os flashcards e a lista de erros comuns.
`, { ingles: [] }),

    exercicio(
      'Exercício modelo com conectores: leia o texto e identifique cada conector e sua função.',
      'Last year I decided to learn English **because** I wanted a better job. **At first**, it was difficult; **however**, ' +
        "I didn't give up. I studied every day **in order to** improve quickly. **In addition**, I watched TV shows with English subtitles. " +
        '**Although** I still make mistakes, I can now understand most conversations. **As a result**, I got a promotion. ' +
        '**In short**, studying English changed my life.',
      'because (causa), at first (tempo), however (contraste), in order to (finalidade), in addition (adição), ' +
        'although (contraste/concessão), as a result (consequência), in short (conclusão).'
    ),
  ],
});
