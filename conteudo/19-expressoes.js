(function () {
  const colunas = ['Inglês', 'Português'];
  const cartoes = { baralho: 'Expressões úteis', frente: 0, verso: [1] };

  secao({
    id: 'expressoes',
    numero: 19,
    titulo: 'Expressões e Frases Úteis',
    resumo: 'Frases prontas para conversa, e-mails e expressões idiomáticas.',
    intro: 'Frases prontas que você pode usar imediatamente em conversas reais.',
    blocos: [
      tabela('19.1 Cumprimentos e conversa', colunas, `
How are you doing? | Como você está?
What's up? | E aí? (informal)
Nice to meet you. | Prazer em conhecer.
Long time no see! | Quanto tempo!
See you later / soon. | Até mais / até logo.
Take care! | Se cuida!
You're welcome. | De nada.
No worries / No problem. | Sem problemas.
Never mind. | Deixa pra lá.
Excuse me. | Com licença.
I'm sorry. | Desculpe / sinto muito.
Cheers! | Saúde! / Valeu (UK)
`, { cartoes }),

      tabela('19.2 Quando você não entende', colunas, `
Could you repeat that, please? | Poderia repetir, por favor?
Could you speak more slowly? | Poderia falar mais devagar?
What does ... mean? | O que significa ...?
How do you spell it? | Como se soletra?
Sorry, I didn't catch that. | Desculpe, não entendi.
What do you mean? | Como assim?
I'm not sure I follow. | Não sei se estou acompanhando.
How do you pronounce this? | Como se pronuncia isto?
`, { cartoes }),

      tabela('19.3 Opinião, concordância e discordância', colunas, `
I agree with you. | Concordo com você.
I don't think so. | Acho que não.
Exactly! / Absolutely! | Exatamente!
That's a good point. | Bom argumento.
I see what you mean, but... | Entendo o que você quer dizer, mas...
I'm not so sure about that. | Não tenho tanta certeza.
It depends. | Depende.
Fair enough. | Justo.
`, { cartoes }),

      tabela('19.4 Trabalho e e-mails', colunas, `
I hope this email finds you well. | Espero que esteja bem.
Please find attached... | Segue em anexo...
Let me know if you have any questions. | Me avise se tiver dúvidas.
Looking forward to hearing from you. | Aguardo seu retorno.
Could we schedule a meeting? | Podemos agendar uma reunião?
Thank you for your prompt reply. | Obrigado pela resposta rápida.
As discussed... | Conforme conversamos...
Just to follow up on... | Só para dar seguimento a...
Best regards / Kind regards | Atenciosamente
I'll get back to you. | Te dou um retorno.
`, { cartoes }),

      tabela('19.5 Expressões idiomáticas comuns', colunas, `
It's a piece of cake. | É moleza.
Break a leg! | Boa sorte! (artes)
Hit the books. | Estudar muito.
It's raining cats and dogs. | Está chovendo canivetes.
Once in a blue moon. | Muito raramente.
Under the weather. | Meio doente, indisposto.
Cost an arm and a leg. | Custar os olhos da cara.
Call it a day. | Encerrar o dia (de trabalho).
Get the ball rolling. | Dar o pontapé inicial.
The ball is in your court. | A decisão é sua.
Better late than never. | Antes tarde do que nunca.
Kill two birds with one stone. | Matar dois coelhos com uma cajadada.
Speak of the devil! | Falando no diabo!
Spill the beans. | Contar o segredo, dar com a língua nos dentes.
Beat around the bush. | Enrolar, fazer rodeios.
On the same page. | Na mesma sintonia.
Keep an eye on. | Ficar de olho em.
Out of the blue. | Do nada, de repente.
`, { cartoes: { baralho: 'Expressões idiomáticas', frente: 0, verso: [1] } }),
    ],
  });
})();
