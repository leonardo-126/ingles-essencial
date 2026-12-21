secao({
  id: 'pronomes',
  numero: 14,
  titulo: 'Pronomes Relativos e Indefinidos',
  resumo: 'who, which, that, whose… e someone, anything, nowhere, everyone.',
  intro: 'Pronomes que ligam frases (relativos) e que falam de pessoas, coisas e lugares sem dizer quais (indefinidos).',
  blocos: [
    tabela('14.1 Pronomes relativos', ['Pronome', 'Refere-se a', 'Exemplo'], `
who | pessoas | The man who called is my uncle. | O homem que ligou é meu tio.
which | coisas, animais | The car which I bought is red. | O carro que comprei é vermelho.
that | pessoas ou coisas (muito comum; não se usa depois de vírgula) | The book that I read was great. | O livro que li era ótimo.
whose | posse (cujo) | The girl whose dad is a pilot. | A menina cujo pai é piloto.
where | lugar | The city where I was born. | A cidade onde nasci.
when | tempo | The day when we met. | O dia em que nos conhecemos.
what | aquilo que, o que | That's what I need. | É disso que eu preciso.
`),

    dica(
      'Quando o pronome relativo é o **objeto** do verbo, ele pode sumir: *The car (that) I bought is red.* ' +
        'Em frases com **vírgula**, que só acrescentam uma informação, use **who** ou **which**, nunca *that*: *My brother, who lives in Rio, is a doctor.*'
    ),

    tabela('14.2 Pronomes indefinidos', ['', 'some- (afirmativa)', 'any- (negativa/pergunta)', 'no- (negativa)', 'every- (todos)'], `
-one / -body (pessoa) | someone (alguém) | anyone (alguém/ninguém; qualquer pessoa) | no one / nobody (ninguém) | everyone (todo mundo)
-thing (coisa) | something (algo) | anything (algo/nada; qualquer coisa) | nothing (nada) | everything (tudo)
-where (lugar) | somewhere (algum lugar) | anywhere (algum/nenhum lugar; qualquer lugar) | nowhere (lugar nenhum) | everywhere (todo lugar)
`, { ingles: [] }),
    atencao("Inglês não aceita dupla negação: ~~I don't know nothing~~. Diga *I don't know anything* ou *I know nothing*."),
  ],
});
