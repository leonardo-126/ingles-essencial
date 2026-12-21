exercicios('perguntas', [
  escolha('___ do you live?', ['Where', 'Who', 'Which'], '**Where** = onde.'),
  escolha("___ is it? — It's $20.", ['How much', 'How many', 'How long'], 'Preço: **How much**.'),
  escolha('___ bag is this?', ['Whose', 'Who', "Who's"], '**Whose** = de quem.'),
  completar("How ___ are you? — I'm 25.", 'old', 'Idade: **How old**.'),
  escolha('Qual está na ordem certa?', ['Where do you work?', 'Where you work?', 'Where does you work?'], 'Ordem da pergunta: palavra interrogativa + **auxiliar** + sujeito + verbo.'),
  escolha("You're Brazilian, ___?", ["aren't you", "don't you", "isn't it"], 'Afirmativa com *are* → tag negativa com o mesmo auxiliar: **aren\'t you?**'),
  escolha("She doesn't smoke, ___?", ['does she', "doesn't she", 'is she'], 'Negativa → tag afirmativa: **does she?**'),
  completar("I'm late, ___ I?", "aren't", "Exceção: com *I am*, a tag é **aren't I?**"),
  escolha('Qual pergunta indireta está certa?', ['Could you tell me where the station is?', 'Could you tell me where is the station?', 'Could you tell me where does the station is?'], 'Na pergunta indireta, a ordem volta a ser a da afirmativa: *where the station **is***.'),
  completar('How ___ do you exercise? — Three times a week.', 'often', 'Frequência: **How often**.'),
  completar('Do you like coffee? — Yes, I ___.', 'do', 'Resposta curta: sujeito + o auxiliar da pergunta (**do**).'),
]);
