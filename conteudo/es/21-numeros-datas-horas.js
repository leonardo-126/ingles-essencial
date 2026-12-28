secao({
  id: 'numeros-datas-horas',
  numero: 21,
  titulo: 'Números, Datas e Horas',
  resumo: 'Contar, ordinais, dias, meses, horas, preços e telefone.',
  intro: 'Números aparecem o tempo todo: preços, telefones, horários e datas. Aprenda a escrever e a falar cada um.',
  blocos: [
    tabela('Números de 0 a 20', ['Espanhol', 'Número'], `
cero | 0
uno | 1
dos | 2
tres | 3
cuatro | 4
cinco | 5
seis | 6
siete | 7
ocho | 8
nueve | 9
diez | 10
once | 11
doce | 12
trece | 13
catorce | 14
quince | 15
dieciséis | 16
diecisiete | 17
dieciocho | 18
diecinueve | 19
veinte | 20
`, { grade: true, cartoes: { baralho: 'Números', frente: 0, verso: [1], pergunta: 'Que número é' } }),
    tabela('Dezenas, centenas e milhares', ['Número', 'Espanhol'], `
21 | veintiuno
22 | veintidós
30 | treinta
31 | treinta y uno
40 | cuarenta
50 | cincuenta
60 | sesenta
70 | setenta
80 | ochenta
90 | noventa
100 | cien
101 | ciento uno
200 | doscientos
500 | quinientos
700 | setecientos
900 | novecientos
1000 | mil
2026 | dos mil veintiséis
1 000 000 | un millón
1 000 000 000 | mil millones
`, { ouvir: [1], cartoes: { baralho: 'Números', frente: 1, verso: [0] } }),
    regra(
      'De **16 a 29** é uma palavra só: *dieciséis, veintidós*. De **31** em diante, com **y**: *treinta **y** uno*. ' +
        'O **y** só vai entre dezena e unidade: *ciento veinte* (nunca ~~ciento y veinte~~).'
    ),
    atencao(
      '**60** = se**s**enta e **70** = se**t**enta: cuidado para não trocar. **500, 700 e 900** são irregulares: *quinientos, setecientos, novecientos*. ' +
        'E "um bilhão" (1.000.000.000) = ***mil millones***; *un billón* é um **trilhão**.'
    ),
    dica(
      '*Uno* vira **un** antes de masculino: *veinti**ún** años, treinta y **un** libros*. As centenas concordam: *doscient**as** personas*. *Millón* leva **de**: *un millón **de** pesos*.'
    ),
    tabela('Ordinais', ['Espanhol', 'Português'], `
primero / primera | primeiro / primeira
segundo | segundo
tercero | terceiro
cuarto | quarto
quinto | quinto
sexto | sexto
séptimo | sétimo
octavo | oitavo
noveno | nono
décimo | décimo
último | último
`, { cartoes: { baralho: 'Ordinais', frente: 0, verso: [1] } }),
    tabela('Dias da semana', ['Espanhol', 'Português'], `
lunes | segunda-feira
martes | terça-feira
miércoles | quarta-feira
jueves | quinta-feira
viernes | sexta-feira
sábado | sábado
domingo | domingo
`, { grade: true, cartoes: { baralho: 'Dias e meses', frente: 0, verso: [1] } }),
    tabela('Meses', ['Espanhol', 'Português'], `
enero | janeiro
febrero | fevereiro
marzo | março
abril | abril
mayo | maio
junio | junho
julio | julho
agosto | agosto
septiembre | setembro
octubre | outubro
noviembre | novembro
diciembre | dezembro
`, { grade: true, cartoes: { baralho: 'Dias e meses', frente: 0, verso: [1] } }),
    regra('Dias e meses se escrevem com **minúscula**. "**Na** segunda" = ***el** lunes*; "**às** segundas" = ***los** lunes*. Nunca *en* antes de dia da semana.'),
    tabela('Datas', ['Espanhol', 'Português'], `
Hoy es lunes, 5 de mayo de 2025. | Hoje é segunda, 5 de maio de 2025.
¿Qué día es hoy? | Que dia é hoje?
¿A cuántos estamos? | Que dia do mês é hoje?
Nací el 3 de abril de 1995. | Nasci em 3 de abril de 1995.
el uno de enero / el primero de enero (Am.) | primeiro de janeiro
en los años noventa | nos anos noventa
`),
    tabela('As horas', ['Hora', 'Espanhol', 'Português'], `
1:00 | Es la una. | É uma hora.
2:00 | Son las dos. | São duas horas.
3:10 | Son las tres y diez. | São três e dez.
4:15 | Son las cuatro y cuarto. | São quatro e quinze.
5:30 | Son las cinco y media. | São cinco e meia.
6:45 | Son las siete menos cuarto. | São quinze para as sete.
6:45 (Am.) | Es un cuarto para las siete. | São quinze para as sete.
12:00 | Es mediodía. | É meio-dia.
0:00 | Es medianoche. | É meia-noite.
`, { ouvir: [1] }),
    atencao(
      '*¿Qué hora es?* = que horas são? *¿**A** qué hora…?* = a que horas? "Seis" nunca é "meia": em telefones, diga **seis**, porque *media* é só "metade".'
    ),
    tabela('Preços, telefone e medidas', ['Espanhol', 'Português'], `
Cuesta diez euros con cincuenta. | Custa dez euros e cinquenta.
Son doscientos pesos. | São duzentos pesos.
Mi número es el seis, cero, nueve... | Meu número é seis, zero, nove...
el veinte por ciento | vinte por cento
dos coma cinco (Esp.) / dos punto cinco (Méx.) | dois vírgula cinco
medio kilo | meio quilo
kilo y medio | um quilo e meio
una docena | uma dúzia
Mido un metro setenta. | Tenho um metro e setenta.
Tengo treinta y dos años. | Tenho trinta e dois anos.
`),
  ],
});
