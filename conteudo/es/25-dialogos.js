secao({
  id: 'dialogos',
  numero: 25,
  titulo: 'Diálogos do Dia a Dia',
  resumo: 'Seis conversas completas para ouvir e repetir: restaurante, hotel, aeroporto, médico, entrevista e convite.',
  intro:
    'Aqui as regras dos outros capítulos aparecem juntas, em conversas reais. **Primeiro ouça** sem ler; depois acompanhe o texto; ' +
    'por fim, repita as falas de uma das pessoas em voz alta. O espanhol é o da América Latina, com notas sobre a Espanha.',
  blocos: [
    dialogo('25.1 No restaurante', 'Ana almoça num restaurante e pede uma sugestão ao garçom.', `
Mesero | Buenas tardes. ¿Ya sabe qué va a pedir? | Boa tarde. Já sabe o que vai pedir?
Ana | Todavía no. ¿Qué me recomienda? | Ainda não. O que me recomenda?
Mesero | El pescado está muy rico hoy. | O peixe está muito gostoso hoje.
Ana | Muy bien, me trae el pescado con ensalada, por favor. | Muito bem, me traz o peixe com salada, por favor.
Mesero | ¿Y para tomar? | E para beber?
Ana | Un jugo de naranja sin hielo. | Um suco de laranja sem gelo.
Mesero | Enseguida se lo traigo. | Já trago para a senhora.
Ana | Disculpe, ¿me trae la cuenta? | Com licença, me traz a conta?
Mesero | Claro. ¿Paga en efectivo o con tarjeta? | Claro. Vai pagar em dinheiro ou com cartão?
Ana | Con tarjeta. Gracias, estaba todo muy rico. | Com cartão. Obrigada, estava tudo muito gostoso.
`),
    dica(
      'Na Espanha, *mesero* é **camarero** e *jugo* é **zumo**. ' +
        'E atenção aos falsos cognatos: **rico** = gostoso; **exquisito** = delicioso (não "esquisito").'
    ),

    dialogo('25.2 Check-in no hotel', 'Paulo chega ao hotel com uma reserva para três noites.', `
Recepcionista | Buenas noches. ¿En qué puedo ayudarle? | Boa noite. Em que posso ajudar?
Paulo | Hola, tengo una reserva a nombre de Paulo Lima. | Oi, tenho uma reserva em nome de Paulo Lima.
Recepcionista | Permítame un momento. Una habitación doble por tres noches, ¿verdad? | Um momento, por favor. Um quarto duplo por três noites, certo?
Paulo | Sí, así es. ¿Está incluido el desayuno? | Sim, isso mesmo. O café da manhã está incluído?
Recepcionista | Sí, se sirve de siete a diez. | Sim, é servido das sete às dez.
Paulo | Perfecto. ¿A qué hora hay que dejar la habitación? | Perfeito. A que horas é preciso deixar o quarto?
Recepcionista | A las once. ¿Me permite su pasaporte? | Às onze. Pode me dar o seu passaporte?
Paulo | Aquí lo tiene. ¿Cuál es la contraseña del wifi? | Aqui está. Qual é a senha do Wi-Fi?
Recepcionista | Está en su tarjeta. Su habitación está en el quinto piso. | Está no seu cartão. Seu quarto fica no quinto andar.
Paulo | Muchas gracias. | Muito obrigado.
`),
    regra(
      'O objeto **não some** em espanhol: ao entregar o passaporte, diga *Aquí **lo** tiene*. Veja o capítulo 14. ' +
        'E *se sirve* (é servido) é o **se** do capítulo 13.'
    ),

    dialogo('25.3 Na imigração do aeroporto', 'Júlia responde às perguntas mais comuns do agente.', `
Agente | Buenos días. Su pasaporte, por favor. | Bom dia. Seu passaporte, por favor.
Julia | Aquí tiene. | Aqui está.
Agente | ¿Cuál es el motivo de su viaje? | Qual é o motivo da sua viagem?
Julia | Vengo de vacaciones. | Venho de férias.
Agente | ¿Cuánto tiempo se va a quedar? | Quanto tempo vai ficar?
Julia | Diez días. Regreso el veinte. | Dez dias. Volto no dia vinte.
Agente | ¿Dónde se va a alojar? | Onde vai se hospedar?
Julia | En un hotel del centro. Esta es la dirección. | Num hotel do centro. Este é o endereço.
Agente | ¿Es la primera vez que viene? | É a primeira vez que vem?
Julia | Sí, es la primera vez. | Sim, é a primeira vez.
Agente | Muy bien. ¡Que disfrute su estadía! | Muito bem. Aproveite a estadia!
`),
    atencao(
      '**El** viaje é masculino: *su viaje es corto*, não ~~la viaje~~. E o futuro próximo leva **a**: *se va **a** quedar* (nunca ~~se va quedar~~). ' +
        'Os dias do mês levam **el**, sem "em": *Regreso **el** veinte*.'
    ),

    dialogo('25.4 No médico', 'Marcos não está bem e explica o que sente.', `
Doctora | Pase y siéntese. ¿Qué le pasa? | Entre e sente-se. O que o senhor tem?
Marcos | Me duele la garganta y también la cabeza. | Estou com dor de garganta e também de cabeça.
Doctora | ¿Desde cuándo se siente así? | Desde quando se sente assim?
Marcos | Desde hace tres días. | Há três dias.
Doctora | ¿Ha tenido fiebre? | Teve febre?
Marcos | Anoche tuve un poco, pero hoy me siento mejor. | Ontem à noite tive um pouco, mas hoje estou melhor.
Doctora | ¿Es alérgico a algún medicamento? | É alérgico a algum remédio?
Marcos | Sí, a la penicilina. | Sim, a penicilina.
Doctora | Tome estas pastillas cada ocho horas y descanse. | Tome estes comprimidos de oito em oito horas e descanse.
Marcos | ¿Tengo que volver? | Tenho que voltar?
Doctora | Solo si no mejora antes del viernes. | Só se não melhorar antes de sexta.
`),
    dica(
      '**Doler** funciona como *gustar*: *me duele la cabeza*, mas *me duele**n** los pies*. ' +
        'Repare também em *Solo si no **mejora***: depois de **si** vai o presente, não ~~si no mejorar~~.'
    ),

    dialogo('25.5 Entrevista de emprego', 'Carla conversa com o gerente de uma empresa.', `
Gerente | Gracias por venir. Hábleme un poco de usted. | Obrigado por vir. Fale um pouco sobre você.
Carla | Soy de Recife y llevo seis años trabajando en ventas. | Sou de Recife e trabalho com vendas há seis anos.
Gerente | ¿Por qué quiere trabajar con nosotros? | Por que quer trabalhar conosco?
Carla | Me gustan sus productos y busco un nuevo reto. | Gosto dos produtos de vocês e procuro um novo desafio.
Gerente | ¿Cuáles son sus puntos fuertes? | Quais são os seus pontos fortes?
Carla | Soy organizada y se me da bien resolver problemas. | Sou organizada e tenho facilidade para resolver problemas.
Gerente | Cuénteme una situación difícil en el trabajo. | Conte uma situação difícil no trabalho.
Carla | El año pasado perdimos un cliente grande. Propuse un plan nuevo y logramos recuperarlo. | No ano passado perdemos um cliente grande. Propus um plano novo e conseguimos recuperá-lo.
Gerente | Muy bien. ¿Tiene alguna pregunta? | Muito bem. Tem alguma pergunta?
Carla | Sí. ¿Cómo sería un día típico? | Sim. Como seria um dia típico?
`),
    regra(
      '"Trabalho **há** seis anos" = ***Llevo** seis años trabaj**ando***. É a perífrase *llevar + tempo + gerundio* do capítulo 5. ' +
        'Também se diz *Trabajo en ventas **desde hace** seis años*.'
    ),

    dialogo('25.6 Combinando de sair', 'Dois amigos marcam um cinema por telefone.', `
Diego | Oye, ¿tienes planes para el sábado? | Ei, você tem planos para o sábado?
Lucas | No, ninguno. ¿Por qué? | Não, nenhum. Por quê?
Diego | ¿Tienes ganas de ir al cine? | Está com vontade de ir ao cinema?
Lucas | ¡Me encantaría! ¿Qué están dando? | Eu adoraria! O que está passando?
Diego | Una comedia nueva. Empieza a las ocho. | Uma comédia nova. Começa às oito.
Lucas | ¿Podemos ir más temprano? El domingo tengo que levantarme temprano. | Podemos ir mais cedo? No domingo tenho que acordar cedo.
Diego | Claro, hay otra función a las cinco y media. ¿Nos vemos a las cinco? | Claro, tem outra sessão às cinco e meia. A gente se vê às cinco?
Lucas | Perfecto. Paso a buscarte. | Perfeito. Passo para te buscar.
Diego | ¡Genial! Hasta el sábado. | Ótimo! Até sábado.
`),
    dica(
      '**Tener ganas de** = estar com vontade de. Para aceitar: *¡Me encantaría!*, *¡Claro que sí!* ' +
        'Para recusar com educação: *Me encantaría, pero no puedo*. "Marcar de se ver" na Espanha é **quedar**: *¿Quedamos a las cinco?*'
    ),

    tabela('25.7 Frases para levar dos diálogos', ['Espanhol', 'Português'], `
¿Me trae la cuenta? | Me traz a conta?
Estaba todo muy rico. | Estava tudo muito gostoso.
Tengo una reserva a nombre de... | Tenho uma reserva em nome de...
¿Está incluido el desayuno? | O café da manhã está incluído?
Aquí lo tiene. | Aqui está. (ao entregar algo)
Vengo de vacaciones. | Venho de férias.
Es la primera vez que vengo. | É a primeira vez que venho.
Me duele la garganta. | Estou com dor de garganta.
Soy alérgico a la penicilina. | Sou alérgico a penicilina.
Llevo seis años trabajando en ventas. | Trabalho com vendas há seis anos.
¿Tienes ganas de salir? | Está com vontade de sair?
¡Me encantaría! | Eu adoraria!
Me encantaría, pero no puedo. | Eu adoraria, mas não posso.
¿Nos vemos a las cinco? | A gente se vê às cinco?
`, { cartoes: { baralho: 'Frases dos diálogos', frente: 0, verso: [1] } }),
  ],
});
