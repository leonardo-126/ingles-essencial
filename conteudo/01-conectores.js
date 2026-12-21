(function () {
  const colunas = ['Conector', 'Significado', 'Exemplo'];
  const cartoes = { baralho: 'Conectores', frente: 0, verso: [1] };

  secao({
    id: 'conectores',
    numero: 1,
    titulo: 'Conectores (Linking Words)',
    resumo: 'Palavras que ligam ideias: adição, contraste, causa, consequência, tempo e mais.',
    intro:
      'Conectores ligam ideias e deixam sua fala e escrita naturais. Eles estão agrupados pela **função** que exercem. ' +
      'Em cada grupo, os primeiros da lista são os mais comuns; os marcados como "(formal)" aparecem mais na escrita.',
    blocos: [
      tabela('1.1 Adição — acrescentar ideias', colunas, `
and | e | I like coffee and tea. | Eu gosto de café e chá.
also | também | She also speaks French. | Ela também fala francês.
too | também (fim da frase) | I want to go too. | Eu quero ir também.
as well | também (fim da frase) | He plays the guitar as well. | Ele toca violão também.
as well as | assim como, além de | She speaks English as well as Spanish. | Ela fala inglês, além de espanhol.
besides | além disso, além de | Besides being cheap, it is fast. | Além de ser barato, é rápido.
in addition (to) | além disso, além de | In addition to the salary, they offer a bonus. | Além do salário, eles oferecem um bônus.
moreover | além disso (formal) | The plan is expensive. Moreover, it is risky. | O plano é caro. Além disso, é arriscado.
furthermore | além do mais (formal) | Furthermore, the results were positive. | Além do mais, os resultados foram positivos.
what is more | e mais, além disso | It's cheap and, what's more, it's good. | É barato e, além disso, é bom.
not only... but also | não só... mas também | He is not only smart but also kind. | Ele não só é inteligente, mas também gentil.
both... and | tanto... quanto | Both my mother and my father work here. | Tanto minha mãe quanto meu pai trabalham aqui.
either... or | ou... ou | You can either call or send an email. | Você pode ou ligar ou mandar um e-mail.
neither... nor | nem... nem | Neither John nor Mary came. | Nem John nem Mary vieram.
plus | mais, além disso (informal) | It's late, plus I'm tired. | Está tarde e, além disso, estou cansado.
`, { cartoes }),
      dica(
        '**too** e **as well** ficam no fim da frase; **also** fica antes do verbo principal (*I also work*) ou depois do verbo *to be* e do primeiro auxiliar/modal ' +
          "(*I am also tired*, *I can also help*). Em frases negativas use **either**: *I don't like it either* (Eu também não gosto)."
      ),

      tabela('1.2 Contraste e oposição', colunas, `
but | mas | I'm tired, but I'll go. | Estou cansado, mas vou.
however | no entanto, porém | It was cheap. However, it broke quickly. | Era barato. No entanto, quebrou rápido.
although | embora | Although it was raining, we went out. | Embora estivesse chovendo, nós saímos.
though | embora / porém (informal) | It's hard. I like it, though. | É difícil. Mas eu gosto.
even though | embora, mesmo (fato real, enfático; para hipótese use even if) | Even though he studied, he failed. | Mesmo tendo estudado, ele foi reprovado.
despite | apesar de (+ substantivo/-ing) | Despite the rain, we played. | Apesar da chuva, nós jogamos.
in spite of | apesar de (+ substantivo/-ing) | In spite of being tired, she worked. | Apesar de estar cansada, ela trabalhou.
whereas | enquanto que (comparação) | I like summer, whereas she prefers winter. | Eu gosto do verão, enquanto ela prefere o inverno.
while | enquanto (contraste) | While some agree, others do not. | Enquanto alguns concordam, outros não.
on the other hand | por outro lado | It is fast. On the other hand, it is expensive. | É rápido. Por outro lado, é caro.
on the contrary | pelo contrário | He isn't lazy. On the contrary, he works hard. | Ele não é preguiçoso. Pelo contrário, trabalha muito.
nevertheless | mesmo assim (formal) | It was difficult; nevertheless, we finished. | Foi difícil; mesmo assim, terminamos.
nonetheless | contudo, mesmo assim (formal) | The risk is small. Nonetheless, be careful. | O risco é pequeno. Mesmo assim, tome cuidado.
yet | porém, ainda assim | It is simple, yet effective. | É simples, porém eficaz.
still | ainda assim | It's expensive. Still, I want it. | É caro. Ainda assim, eu quero.
instead (of) | em vez de | Let's walk instead of taking a taxi. | Vamos andar em vez de pegar um táxi.
rather than | em vez de, ao invés de | I'd stay home rather than go out. | Eu ficaria em casa em vez de sair.
unlike | diferente de | Unlike his brother, he is shy. | Diferente do irmão, ele é tímido.
`, { cartoes }),
      regra(
        '**Although / even though** + frase completa (sujeito + verbo). **Despite / in spite of** + substantivo ou verbo com -ing. ' +
          'Errado: ~~Despite it was raining~~. Certo: *Despite the rain* / *Despite the fact that it was raining*.'
      ),

      tabela('1.3 Causa e motivo', colunas, `
because | porque | I stayed home because I was sick. | Fiquei em casa porque estava doente.
because of | por causa de (+ substantivo) | The game was cancelled because of the rain. | O jogo foi cancelado por causa da chuva.
since | já que, visto que | Since you're here, let's start. | Já que você está aqui, vamos começar.
as | como, já que | As it was late, we took a taxi. | Como era tarde, pegamos um táxi.
due to | devido a (+ substantivo) | The delay was due to traffic. | O atraso foi devido ao trânsito.
owing to | devido a (formal) | Owing to bad weather, the flight was delayed. | Devido ao mau tempo, o voo atrasou.
thanks to | graças a | Thanks to you, I passed the test. | Graças a você, passei na prova.
for | pois (formal/literário) | He was happy, for he had won. | Ele estava feliz, pois tinha vencido.
on account of | por conta de (formal) | He retired on account of his health. | Ele se aposentou por conta da saúde.
seeing that | visto que | Seeing that it is late, I will go. | Visto que está tarde, eu vou.
`, { cartoes }),

      tabela('1.4 Consequência e resultado', colunas, `
so | então, por isso | It was raining, so I took an umbrella. | Estava chovendo, então peguei um guarda-chuva.
therefore | portanto (formal) | He was late; therefore, he missed the bus. | Ele se atrasou; portanto, perdeu o ônibus.
thus | assim, desse modo (formal) | Prices rose, thus reducing sales. | Os preços subiram, reduzindo assim as vendas.
as a result | como resultado | He trained hard. As a result, he won. | Ele treinou muito. Como resultado, venceu.
consequently | consequentemente | She lost her job. Consequently, she moved. | Ela perdeu o emprego. Consequentemente, mudou-se.
hence | daí, por isso (formal) | The product is new, hence the high price. | O produto é novo, daí o preço alto.
that is why | é por isso que | I love music. That's why I play. | Eu amo música. É por isso que eu toco.
so... that | tão... que | It was so cold that we stayed in. | Estava tão frio que ficamos em casa.
such... that | tal/tão... que (+ substantivo) | It was such a good movie that I saw it twice. | Foi um filme tão bom que assisti duas vezes.
for this reason | por esse motivo | For this reason, we changed the plan. | Por esse motivo, mudamos o plano.
`, { cartoes }),

      tabela('1.5 Finalidade e propósito', colunas, `
to | para (+ verbo) | I came here to study. | Vim aqui para estudar.
in order to | a fim de, para | She saved money in order to travel. | Ela economizou dinheiro a fim de viajar.
so as to | de modo a | He left early so as not to be late. | Ele saiu cedo para não se atrasar.
so that | para que | Speak louder so that everyone can hear. | Fale mais alto para que todos possam ouvir.
for | para (+ substantivo; + -ing só para a função de um objeto) | This knife is for cutting bread. | Esta faca é para cortar pão.
`, { cartoes }),
      atencao(
        'Para dizer o propósito de alguém, use **to + verbo**, nunca **for + verbo** nem **for + -ing**. Errado: ~~I came for study~~ / ~~I came for studying~~. ' +
          'Certo: *I came to study*. **for + -ing** só descreve a função de um objeto: *a knife for cutting bread*.'
      ),

      tabela('1.6 Condição', colunas, `
if | se | If it rains, we will stay home. | Se chover, ficaremos em casa.
unless | a menos que, a não ser que | I won't go unless you come. | Não vou a menos que você venha.
as long as | desde que, contanto que | You can go as long as you come back early. | Você pode ir desde que volte cedo.
provided (that) | contanto que (formal) | I'll lend it provided you return it. | Empresto contanto que você devolva.
in case | por precaução, para o caso de (≠ if) | Take an umbrella in case it rains. | Leve um guarda-chuva caso chova.
otherwise | caso contrário, senão | Hurry, otherwise we'll be late. | Apresse-se, senão vamos nos atrasar.
even if | mesmo se | I'll go even if it rains. | Eu vou mesmo se chover.
whether or not | quer... quer não, ... ou não | I'll go whether or not it rains. | Eu vou, chova ou não.
suppose / supposing | suponha que | Suppose you won the lottery, what would you do? | Suponha que você ganhasse na loteria, o que faria?
`, { cartoes }),

      tabela('1.7 Tempo e sequência', colunas, `
first / firstly | primeiro | First, open the box. | Primeiro, abra a caixa.
then | então, depois | Then, add the sugar. | Depois, adicione o açúcar.
next | em seguida | Next, mix everything. | Em seguida, misture tudo.
after that | depois disso | After that, we had dinner. | Depois disso, jantamos.
afterwards | posteriormente, depois | We went to the cinema and afterwards to a bar. | Fomos ao cinema e depois a um bar.
finally / lastly | finalmente / por último | Finally, serve it hot. | Por fim, sirva quente.
before | antes (de) | Wash your hands before eating. | Lave as mãos antes de comer.
after | depois (de) | After the meeting, call me. | Depois da reunião, me ligue.
when | quando | Call me when you arrive. | Me ligue quando chegar.
while | enquanto | I read while she cooked. | Eu li enquanto ela cozinhava.
as soon as | assim que | I will call you as soon as I arrive. | Vou te ligar assim que eu chegar.
until / till | até (que) | Wait until I come back. | Espere até eu voltar.
since | desde | I've lived here since 2015. | Moro aqui desde 2015.
meanwhile | enquanto isso | Meanwhile, the others waited outside. | Enquanto isso, os outros esperaram lá fora.
eventually | por fim, no final das contas | Eventually, he found a job. | No fim, ele encontrou um emprego.
at first | no começo | At first, I didn't like it. | No começo, eu não gostava.
in the end | no final | In the end, everything was fine. | No final, tudo deu certo.
once | assim que, depois que | Once you finish, you can leave. | Assim que terminar, pode ir.
by the time | quando, até o momento em que | By the time I arrived, they had left. | Quando cheguei, eles já tinham ido.
`, { cartoes }),
      atencao(
        '**Eventually** é falso cognato! Não significa "eventualmente" (= ocasionalmente), e sim "no final, depois de algum tempo".'
      ),

      tabela('1.8 Exemplificação e esclarecimento', colunas, `
for example / for instance | por exemplo | Some fruits, for example apples, are cheap. | Algumas frutas, por exemplo maçãs, são baratas.
such as | tais como | I like sports such as soccer and tennis. | Gosto de esportes como futebol e tênis.
like | como (informal) | I love animals like dogs and cats. | Amo animais como cães e gatos.
namely | a saber, ou seja | Two countries took part, namely Brazil and Peru. | Dois países participaram, a saber, Brasil e Peru.
that is (i.e.) | isto é | The deadline is Friday, i.e., in two days. | O prazo é sexta, isto é, em dois dias.
in other words | em outras palavras | In other words, we need more time. | Em outras palavras, precisamos de mais tempo.
especially | especialmente | I love fruit, especially mangoes. | Adoro frutas, especialmente manga.
in particular | em particular | One problem in particular worries me. | Um problema em particular me preocupa.
to illustrate | para ilustrar | To illustrate, look at this chart. | Para ilustrar, olhe este gráfico.
`, { cartoes }),

      tabela('1.9 Ênfase', colunas, `
in fact | na verdade, de fato | He isn't poor. In fact, he is rich. | Ele não é pobre. Na verdade, é rico.
actually | na verdade | Actually, I don't agree. | Na verdade, eu não concordo.
indeed | de fato, realmente | It was indeed a great day. | Foi de fato um ótimo dia.
above all | acima de tudo | Above all, be honest. | Acima de tudo, seja honesto.
of course | claro, naturalmente | Of course you can come. | Claro que você pode vir.
certainly | certamente | She will certainly win. | Ela certamente vai vencer.
clearly / obviously | claramente / obviamente | Clearly, something is wrong. | Claramente, algo está errado.
even | até, mesmo | Even children can do it. | Até crianças conseguem fazer.
`, { cartoes }),
      atencao(
        '**Actually** é falso cognato: significa "na verdade", e não "atualmente". "Atualmente" = **currently / nowadays**.'
      ),

      tabela('1.10 Comparação e semelhança', colunas, `
similarly | da mesma forma | Similarly, prices went up in Europe. | Da mesma forma, os preços subiram na Europa.
likewise | igualmente | He was polite and she did likewise. | Ele foi educado e ela fez o mesmo.
in the same way | do mesmo modo | In the same way, you can fix the other one. | Do mesmo modo, você pode consertar o outro.
just as | assim como | Just as I expected, he was late. | Assim como eu esperava, ele se atrasou.
compared to/with | comparado a | Compared to last year, sales are up. | Comparado ao ano passado, as vendas subiram.
as... as | tão... quanto | She is as tall as her father. | Ela é tão alta quanto o pai.
`, { cartoes }),

      tabela('1.11 Opinião, conclusão e resumo', colunas, `
in my opinion | na minha opinião | In my opinion, it is a good idea. | Na minha opinião, é uma boa ideia.
I think / I believe | eu acho / eu acredito | I believe we can do it. | Acredito que vamos conseguir.
from my point of view | do meu ponto de vista | From my point of view, it is unfair. | Do meu ponto de vista, é injusto.
as far as I know | até onde eu sei | As far as I know, the store is closed. | Até onde eu sei, a loja está fechada.
in conclusion | em conclusão | In conclusion, the project was a success. | Em conclusão, o projeto foi um sucesso.
to sum up | resumindo | To sum up, we need three changes. | Resumindo, precisamos de três mudanças.
in short / in brief | em suma, em resumo | In short, it was a disaster. | Em resumo, foi um desastre.
overall | no geral | Overall, I liked the course. | No geral, gostei do curso.
all in all | no fim das contas | All in all, it was a good trip. | No fim das contas, foi uma boa viagem.
anyway | de qualquer forma | Anyway, let's talk tomorrow. | De qualquer forma, conversamos amanhã.
by the way | a propósito, aliás | By the way, did you call Ana? | Aliás, você ligou para a Ana?
`, { cartoes }),
    ],
  });
})();
