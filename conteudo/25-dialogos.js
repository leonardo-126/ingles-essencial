secao({
  id: 'dialogos',
  numero: 25,
  titulo: 'Diálogos do Dia a Dia',
  resumo: 'Seis conversas completas para ouvir e repetir: café, hotel, aeroporto, médico, entrevista e convite.',
  intro:
    'Aqui as regras dos outros capítulos aparecem juntas, em conversas reais. **Primeiro ouça** sem ler; depois acompanhe o texto; ' +
    'por fim, repita as falas de uma das pessoas em voz alta.',
  blocos: [
    dialogo('25.1 No café', 'Ana pede um café e um lanche para viagem.', `
Barista | Hi there! What can I get you? | Oi! O que vai querer?
Ana | Can I get a medium latte, please? | Me vê um latte médio, por favor?
Barista | Sure. Anything to eat? | Claro. Algo para comer?
Ana | Yes, I'll have a cheese sandwich. | Sim, vou querer um sanduíche de queijo.
Barista | Would you like it toasted? | Quer que esquente na chapa?
Ana | Yes, please. How much is that? | Sim, por favor. Quanto fica?
Barista | That's nine fifty. For here or to go? | Nove e cinquenta. Para comer aqui ou para viagem?
Ana | To go, please. Can I pay by card? | Para viagem, por favor. Posso pagar com cartão?
Barista | Of course. Here you go. Have a nice day! | Claro. Aqui está. Tenha um bom dia!
Ana | Thanks, you too! | Obrigada, você também!
`),
    dica(
      'Para pedir, use **Can I get…?**, **I\'ll have…** ou **I\'d like…**. Dizer *I want a coffee* não está errado, mas soa seco. ' +
        'Ao entregar algo, diz-se **Here you go** ou *Here you are* (aqui está).'
    ),

    dialogo('25.2 Check-in no hotel', 'Paulo chega ao hotel com uma reserva para três noites.', `
Receptionist | Good evening. How can I help you? | Boa noite. Como posso ajudar?
Paulo | Hi, I have a reservation under the name Paulo Lima. | Oi, tenho uma reserva em nome de Paulo Lima.
Receptionist | Let me check. A double room for three nights, right? | Deixe-me ver. Um quarto duplo por três noites, certo?
Paulo | That's right. Is breakfast included? | Isso mesmo. O café da manhã está incluído?
Receptionist | Yes, it's served from seven to ten. | Sim, é servido das sete às dez.
Paulo | Great. What time is check-out? | Ótimo. A que horas é o check-out?
Receptionist | At eleven. Could you fill out this form, please? | Às onze. Poderia preencher este formulário, por favor?
Paulo | Sure. Could you tell me what the Wi-Fi password is? | Claro. Poderia me dizer qual é a senha do Wi-Fi?
Receptionist | It's on your key card. Your room is on the fifth floor. | Está no seu cartão-chave. Seu quarto fica no quinto andar.
Paulo | Thank you very much. | Muito obrigado.
`),
    regra(
      'Repare na pergunta indireta: *Could you tell me what the password **is**?* O verbo vai para o fim, sem inversão ' +
        '(não ~~what is the password~~). Veja o capítulo 12.'
    ),

    dialogo('25.3 Na imigração do aeroporto', 'Júlia responde às perguntas mais comuns do agente.', `
Officer | Good morning. Passport, please. | Bom dia. Passaporte, por favor.
Julia | Here it is. | Aqui está.
Officer | What's the purpose of your visit? | Qual é o motivo da sua viagem?
Julia | I'm here on vacation. | Estou aqui de férias.
Officer | How long are you staying? | Quanto tempo vai ficar?
Julia | Ten days. I'm flying back on the twentieth. | Dez dias. Volto no dia vinte.
Officer | Where are you staying? | Onde vai ficar hospedada?
Julia | At a hotel downtown. Here's the address. | Num hotel no centro. Aqui está o endereço.
Officer | Have you been here before? | Já esteve aqui antes?
Julia | No, it's my first time. | Não, é a minha primeira vez.
Officer | All right. Enjoy your stay. | Tudo certo. Aproveite a estadia.
`),
    atencao(
      'Os planos já marcados vão no **Present Continuous**: *How long **are you staying**?*, *I**\'m flying** back on the twentieth*. ' +
        'E "de férias" é **on** vacation (EUA) ou **on** holiday (Reino Unido), nunca ~~in vacation~~.'
    ),

    dialogo('25.4 No médico', 'Marcos não está bem e explica o que sente.', `
Doctor | So, what seems to be the problem? | Então, o que o senhor está sentindo?
Marcos | I have a sore throat and a headache. | Estou com dor de garganta e dor de cabeça.
Doctor | How long have you had these symptoms? | Há quanto tempo está com esses sintomas?
Marcos | I've had them for three days. | Há três dias.
Doctor | Do you have a fever? | Está com febre?
Marcos | I had one last night, but I feel a bit better now. | Tive ontem à noite, mas agora estou um pouco melhor.
Doctor | Are you allergic to any medicine? | É alérgico a algum remédio?
Marcos | Yes, I'm allergic to penicillin. | Sim, sou alérgico a penicilina.
Doctor | OK. Take this twice a day and get some rest. | Certo. Tome isto duas vezes ao dia e descanse.
Marcos | Thank you, doctor. Should I come back? | Obrigado, doutor. Devo voltar?
Doctor | Only if you don't feel better by Friday. | Só se não melhorar até sexta.
`),
    dica(
      'Sintomas usam **have**: *I have a headache / a fever / a sore throat*. Para dizer há quanto tempo, use o present perfect: ' +
        '*I**\'ve had** it **for** three days* (não ~~I have it for three days~~).'
    ),

    dialogo('25.5 Entrevista de emprego', 'Carla conversa com a gerente de uma empresa.', `
Manager | Thanks for coming in. Tell me a little about yourself. | Obrigada por vir. Fale um pouco sobre você.
Carla | I'm from Recife, and I've worked in sales for six years. | Sou de Recife e trabalho com vendas há seis anos.
Manager | Why do you want to work here? | Por que quer trabalhar aqui?
Carla | I admire your products, and I'm looking for a new challenge. | Admiro os produtos de vocês e estou procurando um novo desafio.
Manager | What are your strengths? | Quais são os seus pontos fortes?
Carla | I'm organized, and I'm good at solving problems. | Sou organizada e boa em resolver problemas.
Manager | Can you tell me about a difficult situation at work? | Pode me contar uma situação difícil no trabalho?
Carla | Last year we lost a big client, so I came up with a new plan and we won them back. | No ano passado perdemos um cliente grande, então bolei um novo plano e nós o reconquistamos.
Manager | Impressive. Do you have any questions for me? | Impressionante. Tem alguma pergunta para mim?
Carla | Yes. What would a typical day look like? | Sim. Como seria um dia típico?
`),
    regra(
      '*I**\'ve worked** in sales **for** six years* = comecei e **continuo**. *I **worked** in sales for six years* = trabalhei e **parei**. ' +
        'Numa entrevista, a diferença importa.'
    ),

    dialogo('25.6 Combinando de sair', 'Dois amigos marcam um cinema por telefone.', `
Ben | Hey, are you doing anything on Saturday? | Ei, você vai fazer alguma coisa no sábado?
Lucas | Not really. Why? | Nada de mais. Por quê?
Ben | Do you feel like going to the movies? | Está a fim de ir ao cinema?
Lucas | Sounds good! What's on? | Boa ideia! O que está passando?
Ben | There's a new comedy. It starts at eight. | Tem uma comédia nova. Começa às oito.
Lucas | Could we go a bit earlier? I have to get up early on Sunday. | Dá para ir um pouco mais cedo? Tenho que acordar cedo no domingo.
Ben | Sure. There's one at five thirty. Shall we meet at five? | Claro. Tem uma às cinco e meia. A gente se encontra às cinco?
Lucas | Perfect. I'll pick you up. | Perfeito. Eu passo para te buscar.
Ben | Great, see you then! | Ótimo, até lá!
`),
    dica(
      '**feel like + -ing** = estar a fim de: *Do you feel like **going** out?* Para aceitar: *Sounds good!*, *I\'d love to!* ' +
        'Para recusar com educação: *I\'d love to, but I can\'t* (eu adoraria, mas não posso).'
    ),

    tabela('25.7 Frases para levar dos diálogos', ['Inglês', 'Português'], `
Can I get a medium latte? | Me vê um latte médio?
Here you go. | Aqui está. (ao entregar)
Have a nice day! | Tenha um bom dia!
I have a reservation under the name... | Tenho uma reserva em nome de...
Is breakfast included? | O café da manhã está incluído?
I'm here on vacation. | Estou aqui de férias.
It's my first time here. | É a minha primeira vez aqui.
I have a sore throat. | Estou com dor de garganta.
I'm allergic to penicillin. | Sou alérgico a penicilina.
I'm good at solving problems. | Sou bom em resolver problemas.
Do you feel like going out? | Está a fim de sair?
Sounds good! | Boa ideia!
I'd love to, but I can't. | Eu adoraria, mas não posso.
See you then! | Até lá!
`, { cartoes: { baralho: 'Frases dos diálogos', frente: 0, verso: [1] } }),
  ],
});
