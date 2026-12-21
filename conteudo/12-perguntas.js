secao({
  id: 'perguntas',
  numero: 12,
  titulo: 'Como Fazer Perguntas',
  resumo: 'Palavras interrogativas, question tags e perguntas indiretas.',
  intro:
    'Ordem: **(Palavra interrogativa) + Auxiliar + Sujeito + Verbo principal**. Exemplo: *Where do you live?*',
  blocos: [
    tabela('', ['Palavra', 'Significado', 'Exemplo'], `
What | o que, qual | What is your name? | Qual é o seu nome?
Which | qual (entre opções) | Which color do you prefer? | Qual cor você prefere?
Who | quem | Who called you? | Quem te ligou?
Whom | quem (objeto, formal) | To whom did you speak? | Com quem você falou?
Whose | de quem | Whose bag is this? | De quem é esta bolsa?
Where | onde | Where are you from? | De onde você é?
When | quando | When does it start? | Quando começa?
Why | por que | Why are you sad? | Por que você está triste?
How | como | How do you say this in English? | Como se diz isso em inglês?
How much | quanto (incontável/preço) | How much is it? | Quanto custa?
How many | quantos | How many brothers do you have? | Quantos irmãos você tem?
How long | quanto tempo | How long have you lived here? | Há quanto tempo você mora aqui?
How often | com que frequência | How often do you exercise? | Com que frequência você se exercita?
How old | quantos anos | How old are you? | Quantos anos você tem?
How far | qual a distância | How far is the airport? | Qual a distância até o aeroporto?
`, { cartoes: { baralho: 'Palavras interrogativas', frente: 0, verso: [1] } }),

    subtitulo('12.1 Question tags (né? não é?)'),
    paragrafo('Afirmativa → tag negativa; negativa → tag afirmativa, usando o mesmo auxiliar.'),
    exemplos(`
You're Brazilian, aren't you? | Você é brasileiro, não é?
She doesn't smoke, does she? | Ela não fuma, fuma?
They went home, didn't they? | Eles foram para casa, não foram?
I'm late, aren't I? | Estou atrasado, não estou? (exceção: aren't I)
`),

    subtitulo('12.2 Perguntas indiretas (mais educadas)'),
    paragrafo('Na pergunta indireta, a ordem volta a ser a da afirmativa (sem auxiliar invertido).'),
    exemplos(`
Where is the station? → Could you tell me where the station is? | Onde fica a estação? → Poderia me dizer onde fica a estação?
What time does it open? → Do you know what time it opens? | Que horas abre? → Você sabe que horas abre?
`),
  ],
});
