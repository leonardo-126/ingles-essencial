(function () {
  const colunas = ['Conector', 'Significado', 'Exemplo'];
  const cartoes = { baralho: 'Conectores', frente: 0, verso: [1] };

  secao({
    id: 'conectores',
    numero: 1,
    titulo: 'Conectores',
    resumo: 'Palavras que ligam ideias: adição, contraste, causa, consequência, tempo e mais.',
    intro:
      'Conectores ligam ideias e deixam sua fala e escrita naturais. Muitos parecem com o português, mas alguns enganam. ' +
      'Eles estão agrupados pela **função**; os marcados como "(formal)" aparecem mais na escrita.',
    blocos: [
      tabela('1.1 Adição — acrescentar ideias', colunas, `
y | e | Me gustan el café y el té. | Gosto de café e chá.
también | também | Ella también habla francés. | Ela também fala francês.
tampoco | também não | Yo tampoco lo sé. | Eu também não sei.
además | além disso | Es barato y, además, es rápido. | É barato e, além disso, é rápido.
además de | além de | Además de cantar, toca la guitarra. | Além de cantar, toca violão.
incluso | até, inclusive | Incluso mi abuela usa el móvil. | Até minha avó usa o celular.
ni... ni | nem... nem | No tengo ni tiempo ni dinero. | Não tenho nem tempo nem dinheiro.
no solo... sino también | não só... mas também | No solo es inteligente, sino también amable. | Não só é inteligente, mas também gentil.
tanto... como | tanto... quanto | Tanto mi madre como mi padre trabajan aquí. | Tanto minha mãe quanto meu pai trabalham aqui.
asimismo | igualmente, também (formal) | Asimismo, se aprobó el presupuesto. | Do mesmo modo, foi aprovado o orçamento.
`, { cartoes }),
      regra(
        'Antes de palavra que começa com o som de **i**, **y** vira **e**: *padre **e** hijo*, *español **e** inglés* ' +
          '(mas *nieve y hielo*, porque *hie-* soa "ie"). Antes do som de **o**, **o** vira **u**: *siete **u** ocho*, *uno **u** otro*.'
      ),

      tabela('1.2 Contraste e concessão', colunas, `
pero | mas | Quiero ir, pero no puedo. | Quero ir, mas não posso.
sino | mas sim, e sim | No es médico, sino abogado. | Não é médico, e sim advogado.
sino que | mas sim (+ verbo) | No llamó, sino que escribió. | Não ligou, e sim escreveu.
sin embargo | no entanto | Estudió mucho; sin embargo, no aprobó. | Estudou muito; no entanto, não passou.
no obstante | não obstante (formal) | No obstante, el plan sigue adelante. | Não obstante, o plano continua.
aunque | embora, mesmo que | Aunque es caro, lo compré. | Embora seja caro, comprei.
a pesar de | apesar de | Salimos a pesar de la lluvia. | Saímos apesar da chuva.
en cambio | já, por outro lado | Yo madrugo; ella, en cambio, duerme hasta tarde. | Eu madrugo; já ela dorme até tarde.
mientras que | enquanto (contraste) | Él es tímido, mientras que ella es muy sociable. | Ele é tímido, enquanto ela é muito sociável.
por un lado... por otro | por um lado... por outro | Por un lado me gusta; por otro, es caro. | Por um lado eu gosto; por outro, é caro.
en vez de / en lugar de | em vez de | Fuimos a pie en vez de tomar un taxi. | Fomos a pé em vez de pegar um táxi.
`, { cartoes }),
      atencao(
        '**Pero** e **sino** são "mas". Use **sino** quando a primeira parte é negada e a segunda a **corrige**: *No es rojo, **sino** azul*. ' +
          'Para só acrescentar um contraste, use **pero**: *No es grande, **pero** es cómodo*. A palavra *mas* existe, mas soa literária; *más* (com acento) é "mais".'
      ),

      tabela('1.3 Causa', colunas, `
porque | porque | No fui porque estaba enfermo. | Não fui porque estava doente.
como | como (no início da frase) | Como llovía, nos quedamos en casa. | Como chovia, ficamos em casa.
ya que / puesto que | já que, visto que | Ya que estás aquí, ayúdame. | Já que você está aqui, me ajude.
debido a | devido a | Se canceló debido al mal tiempo. | Foi cancelado devido ao mau tempo.
gracias a | graças a | Lo logré gracias a ti. | Consegui graças a você.
a causa de | por causa de | Cerraron a causa de la tormenta. | Fecharam por causa da tempestade.
por culpa de | por culpa de | Llegué tarde por culpa del tráfico. | Cheguei tarde por culpa do trânsito.
`, { cartoes }),

      tabela('1.4 Consequência', colunas, `
así que | então, por isso | Estaba cansado, así que me fui. | Estava cansado, então fui embora.
por eso | por isso | Por eso te llamé. | Por isso te liguei.
entonces | então | Entonces, ¿vienes o no? | Então, você vem ou não?
por lo tanto | portanto | Por lo tanto, no hay clase. | Portanto, não há aula.
en consecuencia | em consequência (formal) | En consecuencia, subieron los precios. | Em consequência, os preços subiram.
tan... que | tão... que | Es tan caro que nadie lo compra. | É tão caro que ninguém compra.
`, { cartoes }),

      tabela('1.5 Finalidade e condição', colunas, `
para | para | Estudio para aprender. | Estudo para aprender.
para que | para que (+ subjuntivo) | Te lo digo para que lo sepas. | Te digo para que você saiba.
si | se | Si tengo tiempo, voy. | Se eu tiver tempo, vou.
a menos que | a menos que (+ subjuntivo) | Iremos a menos que llueva. | Iremos, a menos que chova.
siempre que | desde que; sempre que | Puedes ir siempre que avises. | Você pode ir desde que avise.
con tal de que | contanto que (+ subjuntivo) | Te ayudo con tal de que estudies. | Te ajudo contanto que você estude.
en caso de que | caso (+ subjuntivo) | Lleva abrigo en caso de que haga frío. | Leve casaco caso faça frio.
por si | caso, para o caso de | Lleva el paraguas por si llueve. | Leve o guarda-chuva, caso chova.
`, { cartoes }),

      tabela('1.6 Tempo e sequência', colunas, `
primero | primeiro | Primero, lava las verduras. | Primeiro, lave as verduras.
luego / después | depois | Luego fuimos al cine. | Depois fomos ao cinema.
antes de | antes de | Llámame antes de salir. | Me ligue antes de sair.
después de | depois de | Después de comer, descanso. | Depois de comer, descanso.
mientras | enquanto (ao mesmo tempo) | Mientras cocino, escucho música. | Enquanto cozinho, ouço música.
en cuanto / tan pronto como | assim que | En cuanto llegue, te aviso. | Assim que eu chegar, te aviso.
cuando | quando | Cuando era niño, vivía en Lima. | Quando era criança, morava em Lima.
hasta que | até que | Espera hasta que vuelva. | Espere até eu voltar.
desde | desde | Vivo aquí desde 2015. | Moro aqui desde 2015.
de repente | de repente | De repente, se fue la luz. | De repente, acabou a luz.
al final | no fim, no final das contas | Al final no fuimos. | No fim, não fomos.
por fin | finalmente, até que enfim | ¡Por fin llegaste! | Até que enfim você chegou!
`, { cartoes }),
      atencao('**En cuanto** não é "enquanto": *en cuanto llegue* = **assim que** eu chegar. "Enquanto" é **mientras**.'),

      tabela('1.7 Exemplo, explicação e conclusão', colunas, `
por ejemplo | por exemplo | Me gustan los deportes, por ejemplo, el tenis. | Gosto de esportes, por exemplo, tênis.
es decir / o sea | ou seja, isto é | Es vegano, es decir, no come carne ni lácteos. | É vegano, ou seja, não come carne nem laticínios.
de hecho | na verdade, de fato | De hecho, ya lo sabía. | Na verdade, eu já sabia.
en realidad | na realidade | En realidad, no es tan difícil. | Na realidade, não é tão difícil.
según | segundo, de acordo com | Según Ana, el tren sale a las ocho. | Segundo a Ana, o trem sai às oito.
en cuanto a | quanto a | En cuanto al precio, hablamos mañana. | Quanto ao preço, falamos amanhã.
en resumen | em resumo | En resumen, fue un buen año. | Em resumo, foi um bom ano.
en conclusión | em conclusão | En conclusión, hay que ahorrar. | Em conclusão, é preciso economizar.
a lo mejor / quizás | talvez | A lo mejor llueve. | Talvez chova.
ojalá | tomara que (+ subjuntivo) | Ojalá vengas. | Tomara que você venha.
`, { cartoes }),
    ],
  });
})();
