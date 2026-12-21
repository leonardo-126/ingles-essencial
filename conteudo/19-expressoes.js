(function () {
  const colunas = ['Inglês', 'Português'];
  const cartoes = { baralho: 'Expressões úteis', frente: 0, verso: [1] };
  const situacoes = { baralho: 'Frases para situações do dia a dia', frente: 0, verso: [1] };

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
Exactly! / Absolutely! | Exatamente! / Com certeza!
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

      tabela('19.5 No restaurante', colunas, `
Can I see the menu, please? | Pode me trazer o cardápio, por favor?
I'd like the chicken, please. | Eu quero o frango, por favor.
Can I get a glass of water? | Pode me trazer um copo de água?
Could we have the check, please? | Pode trazer a conta, por favor?
Is service included? | O serviço está incluído?
For here or to go? | Para comer aqui ou para viagem?
`, { cartoes: situacoes }),

      tabela('19.6 Nas compras', colunas, `
How much is this? | Quanto custa isto?
Can I try this on? | Posso provar isto?
Do you have this in a smaller size? | Tem um tamanho menor?
Can I pay by card? | Posso pagar com cartão?
I'm just looking, thanks. | Só estou olhando, obrigado.
`, { cartoes: situacoes }),

      tabela('19.7 Pedir e dar direções', colunas, `
Excuse me, where is the station? | Com licença, onde fica a estação?
How do I get to the airport? | Como eu chego ao aeroporto?
Go straight ahead. | Siga em frente.
Turn left. / Turn right. | Vire à esquerda. / Vire à direita.
It's on the corner. | Fica na esquina.
It's next to the bank. | Fica ao lado do banco.
Is it far from here? | É longe daqui?
`, { cartoes: situacoes }),

      tabela('19.8 Ao telefone', colunas, `
Hello, this is Ana. | Alô, aqui é a Ana.
Who's calling? | Quem fala?
Can I speak to Mr. Silva? | Posso falar com o Sr. Silva?
Hold on, please. | Aguarde, por favor.
Can I leave a message? | Posso deixar um recado?
I'll call you back. | Eu te ligo de volta.
Sorry, wrong number. | Desculpe, número errado.
`, { cartoes: situacoes }),

      tabela('19.9 Expressões idiomáticas comuns', colunas, `
It's a piece of cake. | É moleza.
Break a leg! | Boa sorte! (artes)
Hit the books. | Estudar muito.
It's raining cats and dogs. | Está chovendo canivetes. (antiquada; hoje se diz mais "It's pouring")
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
