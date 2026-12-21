secao({
  id: 'preposicoes',
  numero: 9,
  titulo: 'Preposições',
  resumo: 'in, on, at para tempo e lugar, preposições de movimento e verbos + preposição.',
  intro:
    'Preposições raramente têm tradução direta. O melhor é decorar **combinações**. Comece pelas de tempo e lugar.',
  blocos: [
    tabela('9.1 IN, ON, AT — tempo', ['Preposição', 'Uso', 'Exemplos'], `
at | horas exatas e momentos pontuais | at 7 o'clock, at noon, at night, at the weekend (UK), at Christmas
on | dias e datas | on Monday, on May 5th, on my birthday, on the weekend (US)
in | meses, anos, estações, séculos, partes do dia | in July, in 2020, in summer, in the morning, in the 90s
`, { ingles: [0, 2] }),

    tabela('9.2 IN, ON, AT — lugar', ['Preposição', 'Uso', 'Exemplos'], `
at | ponto específico, endereço com número | at the door, at the bus stop, at home, at work, at 25 Oak Street
on | superfície, rua, andar, transporte público, bicicleta/moto | on the table, on the wall, on Oak Street, on the 3rd floor, on the bus
in | dentro, cidades, países, carro/táxi | in the box, in London, in Brazil, in the car, in bed
`, { ingles: [0, 2] }),

    tabela('9.3 Outras preposições de lugar e movimento', ['Inglês', 'Português'], `
under | embaixo de
over / above | acima de, sobre
next to / beside | ao lado de
between | entre (itens separados, geralmente dois)
among | entre (no meio de um grupo)
behind | atrás de
in front of | na frente de, diante de
opposite | em frente a (do outro lado, de frente para)
near | perto de
far from | longe de
inside / outside | dentro / fora
into | para dentro de
out of | para fora de
through | através de
across | de um lado ao outro
along | ao longo de
towards | em direção a
around | ao redor de
up / down | para cima / para baixo
past | passando por
`, { cartoes: { baralho: 'Preposições', frente: 0, verso: [1] } }),

    tabela('9.4 Verbos + preposição (memorize!)', ['Inglês', 'Português'], `
depend on | depender de
listen to | ouvir
wait for | esperar por
look at | olhar para
look for | procurar
think about / of | pensar em
dream of / about | sonhar com
agree with | concordar com
belong to | pertencer a
believe in | acreditar em
pay for | pagar por
ask for | pedir
apply for | candidatar-se a
arrive in (cidade) / at (lugar) | chegar em
care about | se importar com
worry about | preocupar-se com
laugh at | rir de
talk to / with | conversar com
succeed in | ter sucesso em
consist of | consistir em
insist on | insistir em
rely on | contar com, confiar em
get married to | casar com
be good at | ser bom em
be interested in | ter interesse em
be afraid of | ter medo de
be proud of | ter orgulho de
be responsible for | ser responsável por
be tired of | estar cansado de
be keen on | gostar de, curtir
`, { cartoes: { baralho: 'Verbos + preposição', frente: 0, verso: [1] } }),
    atencao(
      'Sem preposição em inglês: *enter the room* (entrar **na** sala), *marry someone* (casar **com** alguém), ' +
        '*call me* (ligar **para** mim), *discuss the plan* (discutir **sobre** o plano).'
    ),
  ],
});
