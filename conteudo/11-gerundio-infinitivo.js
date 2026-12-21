secao({
  id: 'gerundio-infinitivo',
  numero: 11,
  titulo: 'Gerúndio (-ing) x Infinitivo (to + verbo)',
  resumo: 'Quais verbos pedem -ing, quais pedem to, e quando o sentido muda.',
  intro:
    'Alguns verbos exigem que o próximo verbo venha com **-ing**; outros, com **to**. Não há lógica fixa: memorize os mais comuns.',
  blocos: [
    tabela('', ['Verbo + -ING', 'Verbo + TO', 'Ambos (mesmo sentido)'], `
enjoy, finish, avoid | want, need, decide | like, love, hate
mind, keep, suggest | hope, plan, promise | start, begin, continue
consider, imagine, miss | learn, agree, refuse | prefer
practice, risk, deny | expect, offer, afford | —
can't stand, give up | manage, seem, would like | —
`, { ingles: [0, 1, 2] }),
    exemplos(`
I enjoy reading. She decided to leave. Would you mind closing the door? | Gosto de ler. Ela decidiu ir embora. Você se importaria de fechar a porta?
`),

    tabela('11.1 Mudança de sentido', ['Verbo', '+ -ing', '+ to'], `
stop | I stopped smoking. | Parei de fumar. | I stopped to smoke. | Parei para fumar.
remember | I remember meeting her. | Lembro de tê-la conhecido. | Remember to call her. | Lembre-se de ligar para ela.
forget | I'll never forget seeing it. | Nunca vou esquecer de ter visto. | Don't forget to lock the door. | Não esqueça de trancar a porta.
try | Try restarting it. | Experimente reiniciar. | I tried to open it. | Tentei abrir (esforço).
`, { traduzir: [1, 2] }),
    regra("Depois de **preposição**, o verbo vai sempre no **-ing**: *I'm good at cooking. Thanks for coming. Before leaving...*"),
  ],
});
