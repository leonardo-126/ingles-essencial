secao({
  id: 'adjetivos',
  numero: 8,
  titulo: 'Adjetivos, Muy x Mucho e Comparações',
  resumo: 'Muy ou mucho, buen e gran, comparativos, superlativos e possessivos.',
  intro: 'Adjetivos concordam em gênero e número, como em português. As armadilhas são **muy / mucho** e as formas curtas (**buen, gran, primer**).',
  blocos: [
    tabela('8.1 Muy x mucho', ['Palavra', 'Vem antes de', 'Exemplo'], `
muy | adjetivo ou advérbio | Es muy alto. Habla muy bien. | É muito alto. Fala muito bem.
mucho / mucha | substantivo singular | Tengo mucho trabajo y mucha hambre. | Tenho muito trabalho e muita fome.
muchos / muchas | substantivo plural | Hay muchos libros y muchas sillas. | Tem muitos livros e muitas cadeiras.
mucho | depois do verbo | Trabajo mucho. | Trabalho muito.
`),
    regra(
      'Exceções: com ***mejor, peor, mayor, menor, más, menos, antes, después***, use **mucho**, nunca *muy*: *Es **mucho** mejor*, *Llegó **mucho** antes*. ' +
        'E *muy* nunca fica sozinho: *¿Estás cansado? — Sí, **mucho***.'
    ),

    tabela('8.2 Formas curtas (apócope) antes do substantivo', ['Forma completa', 'Forma curta', 'Exemplo'], `
bueno | buen (antes de masc. singular) | un buen día | um bom dia
malo | mal (antes de masc. singular) | un mal momento | um mau momento
primero | primer (antes de masc. singular) | el primer piso | o primeiro andar
tercero | tercer (antes de masc. singular) | el tercer mes | o terceiro mês
alguno | algún (antes de masc. singular) | algún día | algum dia
ninguno | ningún (antes de masc. singular) | ningún problema | nenhum problema
uno | un (antes de masculino) | veintiún años | vinte e um anos
grande | gran (antes de masc. e fem. singular) | una gran mujer, un gran hombre | uma grande mulher, um grande homem
cualquiera | cualquier (antes de masc. e fem. singular) | cualquier persona | qualquer pessoa
ciento | cien (antes de substantivo e de mil) | cien personas, cien mil | cem pessoas, cem mil
`, { ouvir: [0, 1, 2] }),
    dica('Depois do substantivo, ou sozinho, volta a forma completa: *un día **bueno***, *el piso **primero***, *No hay **ninguno***. E o feminino não muda: *una **buena** idea*.'),

    tabela('8.3 Comparativos', ['Estrutura', 'Significado', 'Exemplo'], `
más ... que | mais ... (do) que | Ana es más alta que Luis. | Ana é mais alta que o Luis.
menos ... que | menos ... (do) que | Este hotel es menos caro que el otro. | Este hotel é menos caro que o outro.
tan ... como | tão ... quanto | Soy tan alto como tú. | Sou tão alto quanto você.
tanto / tanta ... como | tanto, tanta ... quanto | Tengo tantos libros como ella. | Tenho tantos livros quanto ela.
igual de ... que | tão ... quanto | Es igual de caro que el otro. | É tão caro quanto o outro.
cuanto más ... más | quanto mais ... mais | Cuanto más leo, más aprendo. | Quanto mais leio, mais aprendo.
`),
    tabela('8.4 Comparativos irregulares', ['Adjetivo', 'Comparativo', 'Tradução'], `
bueno | mejor | melhor
malo | peor | pior
grande | mayor (idade) / más grande (tamanho) | mais velho / maior
pequeño | menor (idade) / más pequeño (tamanho) | mais novo / menor
`, { ouvir: [0, 1] }),
    atencao('*Más grande* e *más pequeño* são **corretos** em espanhol. "Meu irmão mais velho" = *mi hermano **mayor***.'),
    tabela('8.5 Superlativos', ['Estrutura', 'Exemplo'], `
el / la más ... de | Es la ciudad más grande del país. | É a maior cidade do país.
el / la mejor, el / la peor | Es el mejor restaurante de Lima. | É o melhor restaurante de Lima.
-ísimo / -ísima | La película es buenísima. | O filme é ótimo.
`, { ouvir: [1] }),

    tabela('8.6 Possessivos', ['Dono', 'Antes do substantivo', 'Depois / sozinho', 'Português'], `
yo | mi, mis | mío, mía, míos, mías | meu, minha…
tú | tu, tus | tuyo, tuya, tuyos, tuyas | teu, seu…
él / ella / usted | su, sus | suyo, suya, suyos, suyas | dele, dela, do senhor
nosotros | nuestro, nuestra, nuestros, nuestras | nuestro, nuestra… | nosso, nossa…
vosotros | vuestro, vuestra, vuestros, vuestras | vuestro, vuestra… | de vocês (Espanha)
ellos / ustedes | su, sus | suyo, suya, suyos, suyas | deles, de vocês
`, { ouvir: [1] }),
    regra('Antes do substantivo, use a forma curta, **sem artigo**: ***mi** casa* (não ~~la mi casa~~ nem ~~mía casa~~). Sozinho: *Esta casa es **mía***. *La **mía** es grande*.'),
    tabela('8.7 Demonstrativos', ['Perto de mim', 'Perto de você', 'Longe', 'Neutro'], `
este / esta (este, esta) | ese / esa (esse, essa) | aquel / aquella (aquele, aquela) | esto, eso, aquello (isto, isso, aquilo)
estos / estas (estes, estas) | esos / esas (esses, essas) | aquellos / aquellas (aqueles, aquelas) | —
`, { ouvir: [0, 1, 2, 3] }),
    tabela('Adjetivos do dia a dia', ['Espanhol', 'Português'], `
bonito / feo | bonito / feio
grande / pequeño | grande / pequeno
nuevo / viejo | novo / velho
joven / mayor | jovem / idoso
fácil / difícil | fácil / difícil
caro / barato | caro / barato
rápido / lento | rápido / lento
lleno / vacío | cheio / vazio
limpio / sucio | limpo / sujo
largo / corto | comprido / curto
ancho / estrecho | largo / estreito
delgado / gordo | magro / gordo
fuerte / débil | forte / fraco
caliente / frío | quente / frio
dulce / salado | doce / salgado
cercano / lejano | próximo / distante
`, { cartoes: { baralho: 'Adjetivos opostos', frente: 0, verso: [1] } }),
  ],
});
