secao({
  id: 'falsos-cognatos',
  numero: 15,
  titulo: 'Falsos Cognatos (Falsos Amigos)',
  resumo: 'Palavras iguais ou parecidas com o português, mas com outro significado.',
  intro: 'É aqui que o portunhol mais tropeça. A última coluna mostra como dizer, em espanhol, o que você queria dizer.',
  blocos: [
    tabela('', ['Espanhol', 'Significa', 'Não significa', 'Para dizer isso use'], `
exquisito | delicioso, refinado | esquisito | raro
raro | esquisito, estranho | raro (pouco comum) | poco común
embarazada | grávida | embaraçada | avergonzada
apellido | sobrenome | apelido | apodo
sobrenombre | apelido | sobrenome | apellido
vaso | copo | vaso (de flor) | maceta, florero
copa | taça | copo | vaso
taza | xícara | taça | copa
cena | jantar | cena | escena
oficina | escritório | oficina | taller
taller | oficina | talher | cubierto
escritorio | escrivaninha | escritório | oficina
borracha | bêbada | borracha | goma
borrar | apagar | borrar | manchar
largo | comprido | largo | ancho
rato | momento | rato | ratón
polvo | pó | polvo | pulpo
rojo | vermelho | roxo | morado, violeta
rubio | loiro | ruivo | pelirrojo
zurdo | canhoto | surdo | sordo
salsa | molho | salsa (tempero) | perejil
todavía | ainda | todavia | sin embargo
apenas | mal, quase não; assim que | apenas, somente | solo
acordarse | lembrar-se | acordar | despertarse
contestar | responder | contestar | refutar, cuestionar
tirar | jogar (fora), puxar | tirar | sacar, quitar
pegar | colar; bater | pegar | tomar, agarrar
brincar | pular | brincar | jugar
quitar | tirar | quitar (dívida) | saldar
crianza | criação (dos filhos) | criança | niño, niña
cachorro | filhote | cachorro | perro
firma | assinatura | firma | empresa
asignatura | matéria (escola) | assinatura | firma, suscripción
carpeta | pasta (de papéis) | carpete | alfombra, moqueta
cola | fila; cauda; cola | cola (na prova) | chuleta, machete
basura | lixo | vassoura | escoba
escoba | vassoura | escova | cepillo
balcón | sacada, varanda | balcão | mostrador, barra
sótano | porão | sótão | ático, desván
ladrillo | tijolo | ladrilho | baldosa
suceso | acontecimento | sucesso | éxito
prejuicio | preconceito | prejuízo | pérdida, perjuicio
propina | gorjeta | propina (suborno) | soborno, coima
ganancia | lucro | ganância | codicia
desarrollar | desenvolver | desenrolar | desenrollar
reto | desafio | reto | recto
sitio | lugar, site | sítio | finca, chacra
beca | bolsa de estudos | beca | toga
bolsa | sacola | bolsa (de mão) | bolso, cartera
cartera | carteira; bolsa (América) | carteira (de motorista) | licencia, carné
cuello | pescoço | coelho | conejo
hueso | osso | urso | oso
nudo | nó | nu | desnudo
pelado | careca; sem dinheiro | pelado | desnudo
presunto | suposto | presunto | jamón
aceite | óleo, azeite | aceite (de aceitar) | aceptación
berro | agrião | berro | grito
sobremesa | conversa depois da refeição | sobremesa | postre
niño | menino, criança | ninho | nido
novela | romance (livro); novela de TV | novela (só a de TV) | telenovela
novio | namorado; noivo | noivo (só o de casamento marcado) | prometido
`, { ouvir: [0, 3], cartoes: { baralho: 'Falsos cognatos', frente: 0, verso: [1] } }),
    atencao(
      '**Coger** (pegar) é comum na Espanha, mas é **vulgar** no México, na Argentina e em boa parte da América Latina. Prefira **tomar** ou **agarrar**.'
    ),
    exemplos(`
La comida está exquisita. | A comida está deliciosa.
Mi oficina está en el tercer piso. | Meu escritório fica no terceiro andar.
Espera un rato. | Espere um pouco.
Todavía no he cenado. | Ainda não jantei.
`),
  ],
});
