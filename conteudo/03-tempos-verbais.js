secao({
  id: 'tempos-verbais',
  numero: 3,
  titulo: 'Tempos Verbais (Verb Tenses)',
  resumo: 'Os 12 tempos (e o going to) com fórmula, uso e palavras-chave, mais as regras de -s, -ed e -ing.',
  intro:
    'Cada tempo tem uma estrutura fixa. Aprenda a fórmula, o uso e as palavras que costumam acompanhá-lo (time expressions).',
  blocos: [
    tabela('Um verbo com cada pronome: work (trabalhar)', ['Pronome', 'Simple Present', 'Present Continuous', 'Simple Past', 'Present Perfect', 'Future (will)'], `
I | I work | I am working | I worked | I have worked | I will work
you | you work | you are working | you worked | you have worked | you will work
he | he works | he is working | he worked | he has worked | he will work
she | she works | she is working | she worked | she has worked | she will work
it | it works | it is working | it worked | it has worked | it will work
we | we work | we are working | we worked | we have worked | we will work
you | you work | you are working | you worked | you have worked | you will work
they | they work | they are working | they worked | they have worked | they will work
`, { ingles: [0, 1, 2, 3, 4, 5] }),
    dica(
      'Repare: no Simple Present e no Present Perfect, só **he, she, it** mudam (*works*, *has worked*). ' +
        'No Present Continuous o auxiliar muda: **I am**, **he/she/it is**, **you/we/they are**. ' +
        'No Simple Past e no futuro com will, a forma é a mesma para todos (exceção: o verbo *to be* — *I was, you were*).'
    ),

    tabela('Simple Present: negativa e pergunta com cada pronome', ['Pronome', 'Afirmativa', 'Negativa', 'Pergunta'], `
I | I work | I don't work | Do I work?
you | you work | you don't work | Do you work?
he | he works | he doesn't work | Does he work?
she | she works | she doesn't work | Does she work?
it | it works | it doesn't work | Does it work?
we | we work | we don't work | Do we work?
you | you work | you don't work | Do you work?
they | they work | they don't work | Do they work?
`, { ingles: [0, 1, 2, 3] }),
    regra(
      "Com **he, she, it** use **doesn't / does**, e o verbo volta para a forma sem -s: *She doesn't work. Does she work?* " +
        "(nunca ~~She doesn't works~~)."
    ),

    subtitulo('Os tempos verbais, um por um'),
    tempo('Simple Present', {
      afirmativa: 'S + verbo (he/she/it + s)',
      negativa: "S + don't/doesn't + verbo",
      interrogativa: 'Do/Does + S + verbo?',
      uso: 'Hábitos, rotinas, verdades gerais, horários fixos.',
      palavras: 'always, usually, often, sometimes, never, every day',
      exemplo: ['She works every day. The sun rises in the east.', 'Ela trabalha todo dia. O sol nasce no leste.'],
    }),
    tempo('Present Continuous', {
      afirmativa: 'S + am/is/are + verbo-ing',
      negativa: 'S + am/is/are not + -ing',
      interrogativa: 'Am/Is/Are + S + -ing?',
      uso: 'Ação acontecendo agora; situação temporária; planos futuros combinados.',
      palavras: 'now, right now, at the moment, today, this week',
      exemplo: ["I'm studying now. We're meeting John tomorrow.", 'Estou estudando agora. Vamos encontrar o John amanhã.'],
    }),
    tempo('Simple Past', {
      afirmativa: 'S + verbo-ed / irregular',
      negativa: "S + didn't + verbo",
      interrogativa: 'Did + S + verbo?',
      uso: 'Ação concluída em um momento definido do passado.',
      palavras: 'yesterday, last week, ago, in 2010, when I was a child',
      exemplo: ['I visited Paris last year. Did you watch the game yesterday?', 'Visitei Paris ano passado. Você viu o jogo ontem?'],
    }),
    tempo('Past Continuous', {
      afirmativa: 'S + was/were + -ing',
      negativa: "S + wasn't/weren't + -ing",
      interrogativa: 'Was/Were + S + -ing?',
      uso: 'Ação em andamento no passado, muitas vezes interrompida.',
      palavras: 'while, when, at 8 pm yesterday',
      exemplo: ['I was sleeping when the phone rang.', 'Eu estava dormindo quando o telefone tocou.'],
    }),
    tempo('Present Perfect', {
      afirmativa: 'S + have/has + particípio',
      negativa: "S + haven't/hasn't + particípio",
      interrogativa: 'Have/Has + S + particípio?',
      uso: 'Experiências de vida; ação passada sem tempo definido; algo que começou no passado e continua; resultado presente.',
      palavras: 'ever, never, already, yet, just, since, for, so far, recently',
      exemplo: ['I have been to London. She has lived here for ten years.', 'Já estive em Londres. Ela mora aqui há dez anos.'],
    }),
    tempo('Present Perfect Continuous', {
      afirmativa: 'S + have/has been + -ing',
      negativa: "S + haven't/hasn't been + -ing",
      interrogativa: 'Have/Has + S + been + -ing?',
      uso: 'Ação que começou no passado e continua (ênfase na duração).',
      palavras: 'for, since, all day, how long',
      exemplo: ["I've been working all day.", 'Estou trabalhando o dia todo.'],
    }),
    tempo('Past Perfect', {
      afirmativa: 'S + had + particípio',
      negativa: "S + hadn't + particípio",
      interrogativa: 'Had + S + particípio?',
      uso: 'Ação que aconteceu antes de outra ação no passado.',
      palavras: 'before, after, already, by the time',
      exemplo: ['When I arrived, the movie had started.', 'Quando cheguei, o filme já tinha começado.'],
    }),
    tempo('Past Perfect Continuous', {
      afirmativa: 'S + had been + -ing',
      negativa: "S + hadn't been + -ing",
      interrogativa: 'Had + S + been + -ing?',
      uso: 'Duração de uma ação até um ponto do passado.',
      palavras: 'for, since, before',
      exemplo: ['She had been waiting for an hour when he came.', 'Ela estava esperando havia uma hora quando ele chegou.'],
    }),
    tempo('Simple Future (will)', {
      afirmativa: 'S + will + verbo',
      negativa: "S + won't + verbo",
      interrogativa: 'Will + S + verbo?',
      uso: 'Decisões no momento, promessas, previsões, ofertas.',
      palavras: 'tomorrow, next week, soon, I think, probably',
      exemplo: ["I'll help you. It will rain tomorrow.", 'Vou te ajudar. Vai chover amanhã.'],
    }),
    tempo('Going to', {
      afirmativa: 'S + am/is/are going to + verbo',
      negativa: 'S + am/is/are not going to + verbo',
      interrogativa: 'Am/Is/Are + S + going to...?',
      uso: 'Planos e intenções já decididos; previsão com evidência.',
      palavras: 'tomorrow, next year, look!',
      exemplo: ["I'm going to travel in July. Look at the clouds! It's going to rain.", 'Vou viajar em julho. Olha as nuvens! Vai chover.'],
    }),
    tempo('Future Continuous', {
      afirmativa: 'S + will be + -ing',
      negativa: "S + won't be + -ing",
      interrogativa: 'Will + S + be + -ing?',
      uso: 'Ação em andamento num momento do futuro.',
      palavras: 'at this time tomorrow, at 10 am',
      exemplo: ['This time tomorrow I will be flying to NY.', 'Amanhã a esta hora estarei voando para NY.'],
    }),
    tempo('Future Perfect', {
      afirmativa: 'S + will have + particípio',
      negativa: "S + won't have + particípio",
      interrogativa: 'Will + S + have + particípio?',
      uso: 'Ação que estará concluída antes de um momento futuro.',
      palavras: 'by, by the time, before',
      exemplo: ['By 2030, I will have finished college.', 'Até 2030, terei terminado a faculdade.'],
    }),
    tempo('Future Perfect Continuous', {
      afirmativa: 'S + will have been + -ing',
      negativa: "S + won't have been + -ing",
      interrogativa: 'Will + S + have been + -ing?',
      uso: 'Duração de uma ação até um momento do futuro.',
      palavras: 'by, by the time, for',
      exemplo: ['By June, I will have been working here for ten years.', 'Em junho, vai fazer dez anos que eu trabalho aqui.'],
    }),

    tabela('3.1 Regras da terceira pessoa (he/she/it) no presente', ['Regra', 'Exemplo'], `
Regra geral: + s | work → works, play → plays
Termina em -s, -sh, -ch, -x, -o, -z: + es | watch → watches, go → goes, fix → fixes
Consoante + y: troca y por -ies | study → studies, cry → cries
Vogal + y: só + s | play → plays, buy → buys
Irregular | have → has
`, { ingles: [1] }),

    tabela('3.2 Regras do -ed (passado regular)', ['Regra', 'Exemplo'], `
Regra geral: + ed | work → worked
Termina em -e: + d | live → lived
Consoante + y: troca por -ied | study → studied
Vogal + y: só + ed | play → played, enjoy → enjoyed
CVC com a última sílaba tônica: dobra a consoante (nunca w, x, y) | stop → stopped, plan → planned, prefer → preferred (mas fix → fixed, visit → visited)
`, { ingles: [1] }),
    paragrafo(
      '**Pronúncia do -ed:** /t/ após sons surdos (worked, watched), /d/ após sons sonoros (played, lived), /ɪd/ após t ou d ' +
        '(wanted, needed). Só se pronuncia a sílaba extra "id" depois de **t** e **d**.'
    ),

    tabela('3.3 Regras do -ing', ['Regra', 'Exemplo'], `
Regra geral: + ing | read → reading
Termina em -e (mudo): tira o e | make → making, write → writing
Termina em -ie: troca por -ying | lie → lying, die → dying
CVC tônica: dobra a consoante | run → running, swim → swimming, begin → beginning
`, { ingles: [1] }),

    subtitulo('3.4 Present Perfect x Simple Past'),
    paragrafo(
      'Esta é a maior dúvida de brasileiros. A regra: se você **diz quando** aconteceu, use Simple Past. ' +
        'Se o tempo **não importa ou não terminou**, use Present Perfect.'
    ),
    tabela('', ['Simple Past', 'Present Perfect'], `
I saw that movie yesterday. | Vi esse filme ontem. | I've seen that movie. | Já vi esse filme.
She lived in Rio for 5 years. (não mora mais) | Ela morou no Rio por 5 anos. | She has lived in Rio for 5 years. (ainda mora) | Ela mora no Rio há 5 anos.
Did you call him this morning? (a manhã acabou) | Você ligou para ele hoje de manhã? | Have you called him today? (o dia não acabou) | Você ligou para ele hoje?
`, { traduzir: [0, 1] }),
    regra(
      '**For** = duração (for two years, for a long time). **Since** = ponto de início (since 2019, since Monday, since I was a child). ' +
        '"Moro aqui há 3 anos" = *I have lived here for 3 years* (nunca ~~I live here for 3 years~~).'
    ),

    subtitulo('3.5 Verbos de estado (não vão para o -ing)'),
    paragrafo(
      'Verbos que falam de estado, sentimento ou opinião — **know, like, love, hate, want, need, believe, understand, remember, own, belong** — ' +
        'normalmente não são usados no present continuous, mesmo falando de agora.'
    ),
    exemplos(`
I know the answer. | Eu sei a resposta. (nunca ~~I'm knowing~~)
I need help now. | Preciso de ajuda agora. (nunca ~~I'm needing~~)
She wants a coffee. | Ela quer um café.
`),
  ],
});
