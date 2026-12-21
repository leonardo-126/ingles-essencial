(function () {
  const colunas = ['Inglês', 'Português'];
  const tema = (nome, texto) =>
    tabela(nome, colunas, texto, { cartoes: { baralho: 'Vocabulário: ' + nome, frente: 0, verso: [1] } });

  secao({
    id: 'vocabulario',
    numero: 17,
    titulo: 'Vocabulário por Temas',
    resumo: 'Família, casa, comida, trabalho, viagem, corpo, sentimentos, clima, tecnologia…',
    intro: 'Estude um tema por dia. Crie frases suas com cada palavra — é assim que o vocabulário fixa.',
    blocos: [
      tema('Família', `
mother / father | mãe / pai
brother / sister | irmão / irmã
son / daughter | filho / filha
grandparents | avós
uncle / aunt | tio / tia
cousin | primo(a)
nephew / niece | sobrinho / sobrinha
husband / wife | marido / esposa
in-laws | sogros; família do cônjuge
mother-in-law / father-in-law | sogra / sogro
brother-in-law / sister-in-law | cunhado / cunhada
stepfather | padrasto
sibling | irmão(ã) (neutro)
relatives | parentes
grandson / granddaughter | neto / neta
twin | gêmeo
`),
      tema('Casa', `
living room | sala de estar
bedroom | quarto
kitchen | cozinha
bathroom | banheiro
backyard | quintal
stairs | escada
roof | telhado
floor | chão; andar
ceiling | teto
couch / sofa | sofá
fridge | geladeira
stove | fogão
sink | pia
closet | armário (roupa)
pillow | travesseiro
blanket | cobertor
drawer | gaveta
shelf | prateleira
`),
      tema('Comida e bebida', `
breakfast | café da manhã
lunch | almoço
dinner | jantar
snack | lanche
beef | carne de boi
chicken | frango
pork | carne de porco
fish | peixe
rice and beans | arroz e feijão
vegetables | legumes, verduras
cheese | queijo
bread | pão
butter | manteiga
juice | suco
sparkling water | água com gás
the check / the bill | a conta
tip | gorjeta
spicy | apimentado
`),
      tema('Trabalho e negócios', `
job | emprego
boss | chefe
coworker | colega de trabalho
salary | salário
meeting | reunião
deadline | prazo
report | relatório
hire | contratar
fire | demitir
resign / quit | pedir demissão
budget | orçamento
revenue | receita
profit | lucro
customer | cliente
supplier | fornecedor
goal / target | meta
forecast | previsão
sales | vendas
invoice | fatura, nota fiscal
skills | habilidades
schedule | agenda, cronograma
day off | dia de folga
raise | aumento salarial
promotion | promoção (cargo)
`),
      tema('Hotelaria e turismo', `
booking / reservation | reserva
check-in / check-out | entrada / saída
front desk | recepção
guest | hóspede
room rate | tarifa do quarto
occupancy | ocupação
vacancy | vaga disponível
fully booked | lotado
single / double room | quarto individual / duplo
suite | suíte
housekeeping | governança, arrumação
room service | serviço de quarto
amenities | comodidades
cancellation | cancelamento
no-show | não comparecimento
upgrade | melhoria de categoria
luggage | bagagem
key card | cartão-chave
peak season | alta temporada
low season | baixa temporada
`),
      tema('Viagem e transporte', `
airport | aeroporto
flight | voo
boarding pass | cartão de embarque
gate | portão
delay | atraso
round trip | ida e volta
one-way ticket | passagem só de ida
passport | passaporte
customs | alfândega
subway / underground | metrô
train station | estação de trem
car rental | aluguel de carro
traffic jam | engarrafamento
map | mapa
sightseeing | passeio turístico
souvenir | lembrança
`),
      tema('Corpo e saúde', `
head | cabeça
neck | pescoço
shoulder | ombro
arm | braço
elbow | cotovelo
hand / finger | mão / dedo
chest | peito
stomach | estômago, barriga
back | costas
leg / knee | perna / joelho
foot / toe | pé / dedo do pé
headache | dor de cabeça
fever | febre
cold / flu | resfriado / gripe
cough | tosse
prescription | receita médica
pharmacy / drugstore | farmácia
appointment | consulta
`),
      tema('Sentimentos e personalidade', `
happy | feliz
sad | triste
angry | bravo
upset | chateado
worried | preocupado
scared | com medo
proud | orgulhoso
jealous | com ciúme; com inveja
lonely | solitário
grateful | grato
shy | tímido
outgoing | extrovertido
lazy | preguiçoso
hardworking | trabalhador
stubborn | teimoso
reliable | confiável
friendly | simpático
rude | grosseiro
kind | gentil, bondoso
mean | malvado
`),
      tema('Tempo e calendário', `
day / week / month / year | dia / semana / mês / ano
Monday...Sunday | segunda... domingo
weekend | fim de semana
weekday | dia de semana (segunda a sexta)
today / tomorrow / yesterday | hoje / amanhã / ontem
the day after tomorrow | depois de amanhã
the day before yesterday | anteontem
fortnight | quinzena, duas semanas (uso britânico)
quarter | trimestre
decade / century | década / século
early / late | cedo / tarde
on time | na hora, pontual
soon | em breve
lately | ultimamente
`),
      tema('Clima', `
sunny | ensolarado
cloudy | nublado
rainy | chuvoso
windy | com vento, ventoso
foggy | com neblina
storm | tempestade
thunder / lightning | trovão / relâmpago
snow | neve
humid | úmido
chilly | friozinho
heat wave | onda de calor
forecast | previsão do tempo
`),
      tema('Tecnologia', `
device | dispositivo
screen | tela
keyboard | teclado
password | senha
download / upload | baixar / enviar
file / folder | arquivo / pasta
settings | configurações
update | atualização
bug | erro, falha
feature | funcionalidade
user | usuário
dashboard | painel
backup | cópia de segurança
to save | salvar
to delete | apagar
to share | compartilhar
wireless | sem fio
charger | carregador
`),
      tema('Cores', `
red | vermelho
blue | azul
green | verde
yellow | amarelo
black | preto
white | branco
gray / grey | cinza
brown | marrom
orange | laranja
pink | rosa
purple | roxo
light blue / dark blue | azul-claro / azul-escuro
`),
      tema('Roupas', `
shirt | camisa
T-shirt | camiseta
pants (US) / trousers (UK) | calça
jeans | calça jeans
shorts | bermuda, short
dress | vestido
skirt | saia
jacket | jaqueta
coat | casaco
sweater | suéter, blusa de frio
shoes | sapatos
sneakers (US) / trainers (UK) | tênis
socks | meias
hat / cap | chapéu / boné
to wear | usar, estar vestindo
to try on | provar (roupa)
`),
      tema('Compras e dinheiro', `
store (US) / shop (UK) | loja
price | preço
cheap / expensive | barato / caro
discount / sale | desconto / liquidação
cash | dinheiro vivo
credit card / debit card | cartão de crédito / de débito
change | troco
receipt | recibo, nota
cashier | caixa (pessoa)
checkout | caixa (lugar de pagar)
size | tamanho
to spend | gastar
to save | economizar, poupar
bill (US) / note (UK) | nota (de dinheiro)
coin | moeda
`),
    ],
  });
})();
