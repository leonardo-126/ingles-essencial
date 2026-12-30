secao({
  id: 'plano-de-estudo',
  numero: 24,
  titulo: 'Plano de Estudo — Do Portunhol ao Espanhol',
  resumo: 'Técnicas para quem já entende quase tudo, a ordem dos níveis e um plano semanal.',
  intro:
    'O brasileiro entende muito espanhol desde o primeiro dia, e aí mora o risco: parar no portunhol. O plano aqui é menos "aprender palavras" e mais **corrigir o que parece igual**.',
  blocos: [
    lista([
      '**Foque nas diferenças:** heterogenéricos (*la leche*), falsos cognatos (*oficina*), *gustar*, *ir a* e pronomes. É onde estão quase todos os erros.',
      '**Aprenda com o artigo:** nunca decore *viaje*, decore ***el** viaje*.',
      '**Repetição espaçada:** use os flashcards da aba **Praticar**. A **Revisão de hoje**, no menu, traz cada palavra de volta 1, 3, 7 e 30 dias depois.',
      '**Aprenda em blocos:** *echar de menos, tener ganas de, darse cuenta de*.',
      '**Fale devagar no começo:** a pressa puxa o português. Vogais limpas valem mais que velocidade.',
      '**Shadowing:** ouça um trecho curto e repita imitando entonação e ritmo. Use o botão 🔊 dos exemplos deste site.',
      '**Input diário:** séries e filmes com legenda **em espanhol** (não em português), podcasts para estudantes e músicas.',
      '**Escreva 5 linhas por dia** em espanhol e confira com o capítulo 20 (erros comuns).',
      '**Mude o idioma** do celular e dos aplicativos para espanhol.',
      '**Na dúvida, consulte o dicionário** da Real Academia Española (dle.rae.es), gratuito.',
    ]),
    tabela('A ordem dos assuntos por nível', ['Nível', 'Você consegue', 'Capítulos'], `
A1 | apresentar-se, pedir comida, falar da rotina | 2, 3 (presente), 7, 10, 12, 21 e 23
A2 | contar o que fez, combinar planos, comprar | 3 (passados), 4, 5, 8, 9 e 14
B1 | dar opinião, aconselhar, expressar desejos | 1, 6, 11, 16 e 20
B2 | argumentar, entender notícias e diferenças regionais | 6 (hipóteses), 13, 15, 19 e 22
`, { ouvir: [] }),
    dica('Essa divisão é uma sugestão inspirada nos níveis do Marco Europeu, os mesmos usados pelo Instituto Cervantes no exame **DELE**.'),
    tabela('Plano semanal sugerido', ['Dia', 'Foco', 'Atividade'], `
Segunda | Verbos | Um tempo verbal: conjugue 5 verbos e escreva 10 frases sobre sua rotina.
Terça | Vocabulário temático | Um tema do capítulo 17 + flashcards, sempre com o artigo.
Quarta | Falsos cognatos | 10 palavras do capítulo 15 e uma frase com cada.
Quinta | Gustar e pronomes | 10 frases com me gusta, me duele, se lo doy…
Sexta | Escuta | Um episódio de série ou podcast; anote 10 palavras novas.
Sábado | Fala | Grave um áudio de 2 minutos sobre sua semana e procure o portunhol.
Domingo | Revisão | Revise todos os flashcards e a lista de erros comuns.
`, { ouvir: [] }),
    exercicio(
      'Exercício modelo com conectores: leia o texto e identifique cada conector e sua função.',
      'El año pasado decidí estudiar español **porque** quería viajar por América Latina. **Al principio** parecía fácil; **sin embargo**, ' +
        'cometía muchos errores. **Por eso**, empecé a practicar todos los días **para** mejorar. **Además**, veía series con subtítulos en español. ' +
        '**Aunque** todavía me equivoco, ahora puedo conversar sin miedo. **En resumen**, valió la pena.',
      'porque (causa), al principio (tempo), sin embargo (contraste), por eso (consequência), para (finalidade), además (adição), ' +
        'aunque (concessão), en resumen (conclusão).'
    ),
  ],
});
