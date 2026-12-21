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
forget | I'll never forget seeing it. | Nunca vou me esquecer de ter visto isso. | Don't forget to lock the door. | Não esqueça de trancar a porta.
try | Try restarting it. | Experimente reiniciar. | I tried to open it. | Tentei abrir (esforço).
`, { traduzir: [1, 2] }),
    regra(
      "Depois de **preposição**, o verbo vai sempre no **-ing**: *I'm good at cooking. Thanks for coming. Before leaving...* " +
        'Cuidado: em *look forward to*, *be used to* e *get used to*, o **to** é preposição: *I look forward to seeing you* (não ~~to see~~).'
    ),

    tabela('11.2 Verbo + pessoa + verbo', ['Estrutura', 'Exemplo'], `
want / ask / tell + pessoa + to + verbo | She asked me to wait. | Ela me pediu para esperar.
want + pessoa + to (nunca "that") | I want you to come. | Quero que você venha.
make + pessoa + verbo (sem to) | She made me laugh. | Ela me fez rir.
let + pessoa + verbo (sem to) | Let me help you. | Deixe-me te ajudar.
help + pessoa + verbo (com ou sem to) | Can you help me (to) carry this? | Você pode me ajudar a carregar isto?
`, { ingles: [1] }),
  ],
});
