exercicios('numeros-datas-horas', [
  escolha('Como se escreve 40 em inglês?', ['forty', 'fourty', 'fourteen'], '**forty** não tem "u". *Fourteen* é 14.'),
  completar('13 = ___', 'thirteen', '13 = **thirteen** (sílaba forte no fim: thir-TEEN).'),
  escolha('Como se lê **1,500** em inglês?', ['one thousand five hundred', 'one point five', 'fifteen thousand'], 'Em inglês a **vírgula separa milhares**: 1,500 = mil e quinhentos (nos EUA também se diz *fifteen hundred*).'),
  escolha('My birthday is on May ___. (dia 3)', ['3rd', '3th', '3st'], '3 = **third** → **3rd**.'),
  completar('Two ___ people came. (200)', 'hundred', 'Com outro número antes, *hundred* fica **sem -s**.'),
  escolha('Como se diz **7:30**?', ['half past seven', 'half to seven', 'seven and half'], '7:30 = **half past seven** (ou *seven thirty*).'),
  escolha('Como se diz **7:45**?', ['a quarter to eight', 'a quarter past seven', 'seven and three quarters'], '7:45 = **a quarter to eight** (ou *seven forty-five*).'),
  escolha('Nos EUA, a data **03/04/2025** é:', ['4 de março de 2025', '3 de abril de 2025', '4 de março de 2052'], 'Nos EUA a ordem é **mês/dia/ano**.'),
  escolha('Qual está escrito certo?', ['I was born on Monday, January 5th.', 'I was born on monday, january 5th.', 'I was born in Monday, January 5th.'], 'Dias e meses com **maiúscula**; com data ou dia da semana, use **on**.'),
  completar('The meeting is at 3 ___. (da tarde)', ['p.m.', 'pm', 'in the afternoon'], 'Do meio-dia à meia-noite: **p.m.** (também vale *in the afternoon*).'),
]);
