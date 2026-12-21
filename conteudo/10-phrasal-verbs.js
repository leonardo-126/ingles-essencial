secao({
  id: 'phrasal-verbs',
  numero: 10,
  titulo: 'Phrasal Verbs Essenciais',
  resumo: '49 phrasal verbs do dia a dia: give up, find out, look forward to…',
  intro:
    'Phrasal verbs são verbo + partícula (preposição/advérbio) que formam um novo significado. São extremamente comuns na fala do dia a dia.',
  blocos: [
    tabela('', ['Phrasal verb', 'Significado', 'Exemplo'], `
wake up | acordar | I wake up at 6.
get up | levantar-se | I get up early.
turn on / off | ligar / desligar | Turn off the lights.
put on | vestir, colocar | Put on your jacket.
take off | tirar (roupa); decolar | The plane took off.
give up | desistir | Don't give up!
find out | descobrir | I found out the truth.
look after | cuidar de | She looks after her mom.
look forward to | aguardar ansiosamente | I look forward to seeing you.
look up | pesquisar (palavra) | Look it up in the dictionary.
look out | tomar cuidado | Look out! A car!
come back | voltar | Come back soon.
go on | continuar | Please go on.
carry on | continuar, prosseguir | Carry on working.
get along (with) | dar-se bem com | I get along with my boss.
get over | superar | She got over the flu.
get on / off | subir / descer (ônibus, trem) | Get off at the next stop.
get in / out | entrar / sair (carro) | Get in the car.
pick up | buscar, pegar | I'll pick you up at 8.
drop off | deixar (alguém em algum lugar) | Drop me off here.
set up | montar, configurar; organizar, marcar | Let's set up the meeting.
figure out | entender, descobrir | I can't figure it out.
run out of | ficar sem | We ran out of milk.
break down | quebrar (máquina); desabar (emocionalmente) | My car broke down.
call off | cancelar | They called off the game.
put off | adiar | Don't put it off.
bring up | mencionar; criar (filhos) | She brought up an idea.
grow up | crescer (virar adulto, ser criado) | I grew up in Bahia.
fill in / out | preencher | Fill out this form.
hang out | sair, passar tempo junto | Let's hang out.
show up | aparecer | He showed up late.
work out | malhar; dar certo | It worked out fine.
make up | inventar; fazer as pazes | He made up an excuse.
turn down | recusar; abaixar volume | She turned down the offer.
turn up | aumentar volume; aparecer | Turn up the music.
throw away | jogar fora | Throw it away.
check in / out | fazer check-in / check-out | We checked out at noon.
hold on | aguardar, segurar | Hold on a second.
keep up (with) | acompanhar | I can't keep up with you.
catch up | colocar em dia, alcançar | Let's catch up soon.
end up | acabar (fazendo algo) | We ended up staying.
come up with | ter (uma ideia), bolar | She came up with a plan.
put up with | tolerar, aguentar | I can't put up with this.
run into | encontrar por acaso | I ran into Ana yesterday.
take care of | cuidar de | Take care of yourself.
sign up | inscrever-se | I signed up for the course.
log in / out | entrar / sair (sistema) | Log in with your email.
calm down | acalmar-se | Calm down, please.
cheer up | animar-se | Cheer up!
`, { ingles: [0, 2], cartoes: { baralho: 'Phrasal verbs', frente: 0, verso: [1] } }),
    regra(
      'Em muitos phrasal verbs, o objeto pode ficar no meio ou no fim: *Turn off the lights* / *Turn the lights off*. ' +
        'Mas se o objeto for um **pronome** (it, him, her, them), ele fica **no meio**: *Turn it off* (nunca ~~Turn off it~~), ' +
        '*Look it up*, *Throw it away*. Alguns nunca se separam: *look after her*, *get over it*.'
    ),
  ],
});
