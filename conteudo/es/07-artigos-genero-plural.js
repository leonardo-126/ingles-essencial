secao({
  id: 'artigos-genero-plural',
  numero: 7,
  titulo: 'Artigos, Gênero e Plural',
  resumo: 'El, la, lo; palavras que trocam de gênero (la leche, el viaje) e como formar o plural.',
  intro:
    'Quase tudo é parecido, menos o **lo** e dezenas de palavras que mudam de gênero entre as duas línguas. Aprenda o substantivo sempre **com o artigo**.',
  blocos: [
    tabela('7.1 Artigos', ['Espanhol', 'Português', 'Exemplo'], `
el | o | el libro | o livro
la | a | la mesa | a mesa
los | os | los libros | os livros
las | as | las mesas | as mesas
un | um | un amigo | um amigo
una | uma | una amiga | uma amiga
unos / unas | uns / umas; cerca de | unos amigos | uns amigos
lo | o (que é), a parte | lo bueno, lo importante | o bom, o importante
`),
    regra(
      '"O" é **el**, nunca *lo*, antes de substantivo: ***el** coche* (não ~~lo coche~~). **Lo** só vai com **adjetivo**, **que** ou **de**, para falar de ideias: ' +
        '***lo** mejor* (o melhor), ***lo** que quiero* (o que eu quero), ***lo** de ayer* (aquilo de ontem).'
    ),
    regra(
      'Só existem **duas contrações**: a + el = **al**; de + el = **del**. Todo o resto fica separado: *en el, en la, de la, por el* ' +
        '("no" = *en el*, "na" = *en la*, "pelo" = *por el*).'
    ),
    atencao(
      'Palavra **feminina** que começa com **a tônico** usa **el / un** no singular: ***el** agua, **el** hambre, **el** aula, **un** arma*. ' +
        'Ela continua feminina: *el agua frí**a***, *las aguas*, *mucha hambre*.'
    ),
    tabela('7.2 Quando o artigo muda em relação ao português', ['Uso', 'Exemplo'], `
Dias da semana: com artigo, sem "em" | El lunes tengo clase. | Na segunda tenho aula.
Hábito num dia: plural | Los domingos descanso. | Aos domingos eu descanso.
Horas: com artigo | Son las dos. Es la una. | São duas horas. É uma hora.
Nomes de pessoas: sem artigo | Ana es mi hermana. | A Ana é minha irmã.
Possessivo antes: sem artigo | Mi casa es pequeña. | A minha casa é pequena.
Países, quase sempre: sem artigo | Vivo en Brasil. Voy a Francia. | Moro no Brasil. Vou para a França.
Senhor/senhora: com artigo ao falar deles | El señor López no está. | O senhor López não está.
Partes do corpo e roupas: artigo, não possessivo | Me duele la cabeza. | Minha cabeça dói.
`, { ouvir: [1] }),

    tabela('7.3 Heterogenéricos: masculinas em espanhol', ['Espanhol', 'Português'], `
el viaje | a viagem
el mensaje | a mensagem
el paisaje | a paisagem
el lenguaje | a linguagem
el aprendizaje | a aprendizagem
el equipaje | a bagagem
el garaje | a garagem
el color | a cor
el dolor | a dor
el árbol | a árvore
el puente | a ponte
el análisis | a análise
el orden | a ordem (arrumação)
el equipo | a equipe
el estreno | a estreia
el origen | a origem
el fraude | a fraude
el cutis | a cútis
`, { cartoes: { baralho: 'Heterogenéricos', frente: 0, verso: [1] } }),
    tabela('7.4 Heterogenéricos: femininas em espanhol', ['Espanhol', 'Português'], `
la leche | o leite
la sangre | o sangue
la miel | o mel
la sal | o sal
la nariz | o nariz
la sonrisa | o sorriso
la señal | o sinal
la costumbre | o costume
la legumbre | o legume (em espanhol: feijão, lentilha, grão-de-bico)
la cumbre | o cume; a cúpula
la cárcel | o cárcere, a prisão
la alarma | o alarme
la baraja | o baralho
la risa | o riso, a risada
la protesta | o protesto
la computadora | o computador (América)
la crema | o creme
la pesadilla | o pesadelo
`, { cartoes: { baralho: 'Heterogenéricos', frente: 0, verso: [1] } }),
    dica(
      'Padrões que ajudam: palavras em **-aje** são sempre masculinas (*el viaje*); em **-ción, -sión, -dad** e **-umbre** são femininas (*la canción, la ciudad, la costumbre*). ' +
        'As **letras** são femininas: *la a, la be*. Os **dias** e os **números** são masculinos: *el lunes, el dos*.'
    ),

    tabela('7.5 Plural', ['Regra', 'Exemplo'], `
Vogal: + s | la casa → las casas, el café → los cafés
Consoante: + es | el papel → los papeles, la ciudad → las ciudades
Termina em -z: troca por -ces | la luz → las luces, el lápiz → los lápices
-ión perde o acento | la canción → las canciones
-s sem acento na última sílaba: não muda | el lunes → los lunes, la crisis → las crisis
`, { ouvir: [1] }),
    atencao('O plural de **-l** e **-m/-n** não segue o português: *animal → anim**ales*** (não ~~animais~~), *hotel → hot**eles***, *jardín → jardi**nes***.'),
    tabela('7.6 Todo, alguno, ninguno…', ['Espanhol', 'Português', 'Exemplo'], `
todo / toda | todo, toda | Todo el día. | O dia todo.
todos los / todas las | todos os, todas as | Todos los días. | Todos os dias.
cada | cada | Cada persona paga su parte. | Cada pessoa paga a sua parte.
algún / alguna | algum, alguma | ¿Tienes algún problema? | Você tem algum problema?
ningún / ninguna | nenhum, nenhuma | No tengo ningún problema. | Não tenho nenhum problema.
varios / varias | vários, várias | Compré varios libros. | Comprei vários livros.
demasiado / demasiada | demais, em excesso | Hay demasiado ruido. | Tem barulho demais.
bastante | bastante | Hay bastante comida. | Tem bastante comida.
poco / poca | pouco, pouca | Queda poca leche. | Sobrou pouco leite.
otro / otra | outro, outra (sem "un") | Quiero otro café. | Quero um outro café.
`),
  ],
});
