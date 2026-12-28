(function () {
  const colunas = ['Espanhol', 'Português'];
  const cartoes = { baralho: 'Expressões úteis', frente: 0, verso: [1] };
  const situacoes = { baralho: 'Frases para situações do dia a dia', frente: 0, verso: [1] };

  secao({
    id: 'expressoes',
    numero: 19,
    titulo: 'Expressões e Frases Úteis',
    resumo: 'Frases prontas para conversa, e-mails, viagem e expressões idiomáticas.',
    intro: 'Frases prontas que você pode usar imediatamente em conversas reais.',
    blocos: [
      tabela('19.1 Cumprimentos e conversa', colunas, `
¡Buenos días! | Bom dia!
¡Buenas tardes! / ¡Buenas noches! | Boa tarde! / Boa noite!
¿Cómo estás? | Como você está?
¿Qué tal? | Tudo bem? E aí?
Mucho gusto. | Muito prazer.
Encantado. / Encantada. | Prazer em conhecer. (homem / mulher que fala)
¡Cuánto tiempo! | Quanto tempo!
Hasta luego. / Hasta pronto. | Até logo. / Até breve.
Nos vemos. | A gente se vê.
¡Cuídate! | Se cuida!
De nada. | De nada.
No pasa nada. | Sem problemas, não foi nada.
Con permiso. | Com licença (para passar).
Perdón. / Disculpe. | Desculpe. / Com licença (para chamar alguém).
Lo siento. | Sinto muito.
¡Salud! | Saúde! (brinde e espirro)
¡Que te vaya bien! | Tudo de bom! (ao se despedir)
¡Feliz cumpleaños! | Feliz aniversário!
`, { cartoes }),
      tabela('19.2 Quando você não entende', colunas, `
¿Puede repetir, por favor? | Pode repetir, por favor?
¿Puede hablar más despacio? | Pode falar mais devagar?
¿Qué significa...? | O que significa...?
¿Cómo se escribe? | Como se escreve?
No entiendo. | Não entendo.
¿Cómo se dice ... en español? | Como se diz ... em espanhol?
¿Qué quieres decir? | O que você quer dizer?
Hablo un poco de español. | Falo um pouco de espanhol.
`, { cartoes }),
      tabela('19.3 Opinião, concordância e discordância', colunas, `
Estoy de acuerdo contigo. | Concordo com você.
No estoy de acuerdo. | Não concordo.
Creo que sí. / Creo que no. | Acho que sim. / Acho que não.
¡Claro! / ¡Por supuesto! | Claro! / Com certeza!
Tienes razón. | Você tem razão.
A mí me parece que... | Eu acho que...
Depende. | Depende.
No estoy seguro. | Não tenho certeza.
Me da igual. | Tanto faz.
¡Ni hablar! | De jeito nenhum!
Vale. (Esp.) / Dale. (Arg.) | Tá bom. Beleza.
`, { cartoes }),
      tabela('19.4 Trabalho e e-mails', colunas, `
Estimado señor López: | Prezado senhor López,
Espero que se encuentre bien. | Espero que esteja bem.
Le escribo para... | Escrevo para...
Adjunto el informe. | Segue o relatório em anexo.
Quedo a la espera de su respuesta. | Aguardo sua resposta.
¿Podemos agendar una reunión? | Podemos agendar uma reunião?
Gracias por su pronta respuesta. | Obrigado pela resposta rápida.
Como acordamos... | Conforme combinamos...
Cualquier duda, me avisa. | Qualquer dúvida, me avise.
Un cordial saludo. / Atentamente. | Atenciosamente.
`, { cartoes }),
      tabela('19.5 No restaurante', colunas, `
Una mesa para dos, por favor. | Uma mesa para dois, por favor.
¿Me trae la carta / el menú? | Pode me trazer o cardápio?
¿Qué me recomienda? | O que o senhor me recomenda?
Para mí, el pollo, por favor. | Para mim, o frango, por favor.
¿Me trae un vaso de agua? | Pode me trazer um copo de água?
Soy alérgico al maní. | Sou alérgico a amendoim.
La cuenta, por favor. | A conta, por favor.
¿Está incluido el servicio? | O serviço está incluído?
Para llevar, por favor. | Para viagem, por favor.
¡Buen provecho! | Bom apetite!
`, { cartoes: situacoes }),
      tabela('19.6 Nas compras', colunas, `
¿Cuánto cuesta? / ¿Cuánto vale? | Quanto custa?
¿Me lo puedo probar? | Posso provar?
¿Tiene una talla más pequeña? | Tem um tamanho menor?
¿Puedo pagar con tarjeta? | Posso pagar com cartão?
Solo estoy mirando, gracias. | Só estou olhando, obrigado.
Me lo llevo. | Vou levar.
¿Me hace un descuento? | Faz um desconto?
`, { cartoes: situacoes }),
      tabela('19.7 Pedir e dar direções', colunas, `
Disculpe, ¿dónde está la estación? | Com licença, onde fica a estação?
¿Cómo llego al aeropuerto? | Como chego ao aeroporto?
Siga todo recto (Esp.) / derecho (Am.). | Siga em frente.
Gire a la izquierda. / Gire a la derecha. | Vire à esquerda. / Vire à direita.
Está en la esquina. | Fica na esquina.
Está al lado del banco. | Fica ao lado do banco.
¿Está lejos de aquí? | É longe daqui?
A dos cuadras (Am.) / calles (Esp.). | A duas quadras.
`, { cartoes: situacoes }),
      tabela('19.8 Ao telefone', colunas, `
¿Hola? / ¿Diga? (Esp.) / ¿Bueno? (Méx.) | Alô?
¿De parte de quién? | Quem gostaria de falar?
¿Puedo hablar con el señor López? | Posso falar com o senhor López?
Un momento, por favor. | Um momento, por favor.
¿Quiere dejar un mensaje? | Quer deixar um recado?
Le devuelvo la llamada. | Eu retorno a ligação.
Se equivocó de número. | Foi engano, número errado.
`, { cartoes: situacoes }),
      tabela('19.9 Emergências', colunas, `
¡Ayuda! / ¡Socorro! | Socorro!
Necesito un médico. | Preciso de um médico.
Me siento mal. | Estou passando mal.
Me robaron el celular. | Roubaram meu celular.
Perdí el pasaporte. | Perdi o passaporte.
Llame a la policía, por favor. | Chame a polícia, por favor.
`, { cartoes: situacoes }),
      tabela('19.10 Expressões idiomáticas comuns', colunas, `
Es pan comido. | É moleza.
Costar un ojo de la cara. | Custar os olhos da cara.
Estar en las nubes. | Estar no mundo da lua.
Meter la pata. | Dar uma mancada.
Tomar el pelo. | Tirar sarro, zoar.
Más vale tarde que nunca. | Antes tarde do que nunca.
Matar dos pájaros de un tiro. | Matar dois coelhos com uma cajadada.
Hablando del rey de Roma. | Falando no diabo.
No tener pelos en la lengua. | Não ter papas na língua.
Ir al grano. | Ir direto ao ponto.
Dar en el clavo. | Acertar na mosca.
De tal palo, tal astilla. | Filho de peixe, peixinho é.
Echar leña al fuego. | Pôr lenha na fogueira.
Ser uña y carne. | Ser unha e carne.
Llover a cántaros. | Chover canivetes.
Quedarse de piedra. | Ficar pasmo, sem reação.
Estar hecho polvo. | Estar acabado, exausto. (Esp.)
De vez en cuando. | De vez em quando.
`, { cartoes: { baralho: 'Expressões idiomáticas', frente: 0, verso: [1] } }),
    ],
  });
})();
