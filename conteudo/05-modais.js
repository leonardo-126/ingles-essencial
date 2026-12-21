secao({
  id: 'modais',
  numero: 5,
  titulo: 'Verbos Modais (Modal Verbs)',
  resumo: 'can, could, may, might, must, should, would… e os modais no passado.',
  intro:
    'Modais expressam habilidade, permissão, obrigação, possibilidade e conselho. Regras de ouro: **não recebem -s** na 3ª pessoa, ' +
    '**não usam "to"** depois (exceto ought to) e **formam negativa e pergunta sozinhos**, sem do/does. ' +
    'Já **have to, need to e used to** funcionam como verbos comuns: *She has to go. Does she need to go? Did you use to play?*',
  blocos: [
    tabela('', ['Modal', 'Uso', 'Exemplo'], `
can | habilidade, permissão informal, possibilidade | I can swim. Can I sit here? | Eu sei nadar. Posso sentar aqui?
could | habilidade no passado, pedido educado, possibilidade | Could you help me? I could run fast as a kid. | Você poderia me ajudar? Eu conseguia correr rápido quando criança.
may | permissão formal, possibilidade | May I come in? It may rain. | Posso entrar? Pode ser que chova.
might | possibilidade (um pouco menos certa que may) | I might go to the party. | Talvez eu vá à festa.
must | obrigação forte, dedução lógica | You must wear a seatbelt. He must be tired. | Você deve usar cinto. Ele deve estar cansado.
mustn't | proibição | You mustn't smoke here. | Você não pode fumar aqui.
have to | obrigação externa (regra, situação) | I have to work tomorrow. | Tenho que trabalhar amanhã.
don't have to | não é necessário | You don't have to come. | Você não precisa vir.
should | conselho, recomendação | You should see a doctor. | Você deveria ir ao médico.
ought to | conselho (mais formal) | You ought to apologize. | Você deveria pedir desculpas.
would | condicional, pedidos educados, hábito no passado | Would you like some tea? I would travel if I could. | Você gostaria de chá? Eu viajaria se pudesse.
will | futuro, promessa, decisão | I'll call you later. | Te ligo mais tarde.
shall | sugestão/oferta (Shall I/we...?) | Shall we dance? | Vamos dançar?
need to | necessidade | I need to sleep. | Preciso dormir.
had better | aviso forte ("é melhor...") | You'd better hurry. | É melhor você se apressar.
used to | hábito no passado que não existe mais | I used to play soccer. | Eu costumava jogar futebol.
`, { cartoes: { baralho: 'Verbos modais', frente: 0, verso: [1] } }),
    atencao(
      "**mustn't** = proibido. **don't have to** = não é obrigatório. São coisas muito diferentes! " +
        "*You mustn't tell him* (não conte de jeito nenhum) x *You don't have to tell him* (você não precisa contar)."
    ),
    dica(
      'Não confunda: **used to + verbo** = costumava (*I used to smoke*). **be used to + -ing** = estar acostumado ' +
        "(*I'm used to waking up early*). **get used to + -ing** = acostumar-se (*You will get used to living here*)."
    ),

    tabela('5.1 Modais no passado (modal + have + particípio)', ['Estrutura', 'Sentido', 'Exemplo'], `
should have + PP | deveria ter (arrependimento/crítica) | I should have studied more. | Eu deveria ter estudado mais.
could have + PP | poderia ter (possibilidade não realizada) | You could have called me. | Você poderia ter me ligado.
would have + PP | teria (condicional passado) | I would have gone. | Eu teria ido.
must have + PP | deve ter (dedução sobre o passado) | She must have forgotten. | Ela deve ter esquecido.
can't have + PP | não pode ter (impossível) | He can't have done it. | Ele não pode ter feito isso.
might have + PP | pode ter, talvez tenha | They might have left. | Eles podem ter ido embora.
`, { ingles: [2] }),
  ],
});
