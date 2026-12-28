(function () {
  const colunas = ['Espanhol', 'Português'];
  const tema = (nome, texto) =>
    tabela(nome, colunas, texto, { cartoes: { baralho: 'Vocabulário: ' + nome, frente: 0, verso: [1] } });

  secao({
    id: 'vocabulario',
    numero: 17,
    titulo: 'Vocabulário por Temas',
    resumo: 'Família, casa, comida, trabalho, viagem, corpo, sentimentos, clima, tecnologia…',
    intro:
      'Estude um tema por dia e crie frases suas com cada palavra. Quando o nome muda de um lugar para outro, aparece **(Esp.)** para Espanha e **(Am.)** para boa parte da América Latina.',
    blocos: [
      tema('Família', `
la madre / el padre | mãe / pai
los padres | os pais (pai e mãe)
los parientes | os parentes
el hermano / la hermana | irmão / irmã
el hijo / la hija | filho / filha
los abuelos | avós
el tío / la tía | tio / tia
el primo / la prima | primo / prima
el sobrino / la sobrina | sobrinho / sobrinha
el esposo / la esposa | marido / esposa
el suegro / la suegra | sogro / sogra
el cuñado / la cuñada | cunhado / cunhada
el yerno / la nuera | genro / nora
el nieto / la nieta | neto / neta
el padrastro / la madrastra | padrasto / madrasta
el gemelo | gêmeo
la pareja | parceiro(a), casal
`),
      tema('Casa', `
la sala | sala de estar
el dormitorio / la habitación | quarto
la cocina | cozinha; fogão
el baño | banheiro
el patio | quintal, pátio
la escalera | escada
el techo | teto; telhado
el suelo / el piso | chão
el piso (Esp.) / el departamento (Am.) | apartamento
el sofá | sofá
la nevera / el refrigerador | geladeira
el fregadero | pia da cozinha
el lavabo | pia do banheiro
el armario / el clóset (Am.) | guarda-roupa
la almohada | travesseiro
la manta / la cobija (Am.) | cobertor
el cajón | gaveta
el estante | prateleira
la ventana | janela
la llave | chave
`),
      tema('Comida e bebida', `
el desayuno | café da manhã
el almuerzo / la comida | almoço
la cena | jantar
la merienda | lanche da tarde
la carne de res (Am.) / de ternera (Esp.) | carne de boi
el pollo | frango
el cerdo | porco
el pescado | peixe (comida)
el arroz con frijoles | arroz com feijão
las verduras | verduras, legumes
el queso | queijo
el pan | pão
la mantequilla | manteiga
el jamón | presunto
el huevo | ovo
el jugo (Am.) / el zumo (Esp.) | suco
el agua con gas | água com gás
la papa (Am.) / la patata (Esp.) | batata
la fresa / la frutilla (Arg.) | morango
la piña | abacaxi
el postre | sobremesa
el helado | sorvete
la cuenta | a conta
la propina | gorjeta
picante | apimentado
`),
      tema('Na mesa', `
el plato | prato
el vaso | copo
la copa | taça
la taza | xícara
el tenedor | garfo
el cuchillo | faca
la cuchara | colher
la servilleta | guardanapo
el mantel | toalha de mesa
el mesero (Am.) / el camarero (Esp.) | garçom
`),
      tema('Trabalho e negócios', `
el trabajo / el empleo | trabalho / emprego
el jefe / la jefa | chefe
el compañero de trabajo | colega de trabalho
el sueldo | salário
la reunión | reunião
el plazo | prazo
el informe | relatório
contratar | contratar
despedir | demitir
renunciar | pedir demissão
el presupuesto | orçamento
los ingresos | receita, renda
la ganancia | lucro
el cliente | cliente
el proveedor | fornecedor
la meta | meta
las ventas | vendas
la factura | fatura, nota fiscal
las habilidades | habilidades
el horario | horário
el día libre | dia de folga
el aumento | aumento
el ascenso | promoção (cargo)
la entrevista | entrevista
la empresa | empresa
`),
      tema('Hotelaria e turismo', `
la reserva | reserva
la entrada / la salida | entrada / saída
la recepción | recepção
el huésped | hóspede
la tarifa | tarifa, diária
la ocupación | ocupação
completo / lleno | lotado
la habitación individual / doble | quarto individual / duplo
la suite | suíte
la limpieza | limpeza, arrumação
el servicio a la habitación | serviço de quarto
las comodidades | comodidades
la cancelación | cancelamento
el equipaje | bagagem
la llave / la tarjeta | chave / cartão
la temporada alta | alta temporada
la temporada baja | baixa temporada
la toalla | toalha
la piscina | piscina
el desayuno incluido | café da manhã incluído
`),
      tema('Viagem e transporte', `
el aeropuerto | aeroporto
el vuelo | voo
la tarjeta de embarque | cartão de embarque
la puerta de embarque | portão de embarque
el retraso | atraso
ida y vuelta | ida e volta
solo ida | só ida
el boleto (Am.) / el billete (Esp.) | passagem
el pasaporte | passaporte
la aduana | alfândega
el metro | metrô
la estación de tren | estação de trem
el autobús | ônibus
la parada | ponto (de ônibus)
el coche (Esp.) / el carro (Am.) / el auto (Am.) | carro
alquilar un coche | alugar um carro
el atasco (Esp.) / el embotellamiento (Am.) | engarrafamento
la calle | rua
la acera / la vereda (Am.) | calçada
el mapa | mapa
el recuerdo | lembrança
`),
      tema('Corpo e saúde', `
la cabeza | cabeça
el pelo | cabelo
el ojo | olho
la oreja | orelha
la nariz | nariz
la boca | boca
el diente | dente
el cuello | pescoço
el hombro | ombro
el brazo | braço
el codo | cotovelo
la mano / el dedo | mão / dedo
el pecho | peito
el estómago | estômago
la espalda | costas
la pierna / la rodilla | perna / joelho
el pie | pé
el dolor de cabeza | dor de cabeça
la fiebre | febre
el resfriado / la gripe | resfriado / gripe
la tos | tosse
la receta | receita (médica ou de cozinha)
la farmacia | farmácia
la cita | consulta, hora marcada
`),
      tema('Sentimentos e personalidade', `
feliz / contento | feliz / contente
triste | triste
enojado (Am.) / enfadado (Esp.) | bravo, zangado
preocupado | preocupado
asustado | assustado
orgulloso | orgulhoso
celoso | ciumento
solo | sozinho
agradecido | agradecido
tímido | tímido
extrovertido | extrovertido
perezoso | preguiçoso
trabajador | trabalhador
terco | teimoso
confiable / fiable | confiável
simpático / amable | simpático / gentil
grosero | grosseiro
listo | esperto, inteligente
malo | mau
aburrido | entediado; chato
`),
      tema('Tempo e calendário', `
el día / la semana / el mes / el año | dia / semana / mês / ano
el fin de semana | fim de semana
entre semana | durante a semana (dias úteis)
hoy | hoje
mañana | amanhã
ayer | ontem
pasado mañana | depois de amanhã
anteayer | anteontem
anoche | ontem à noite
la madrugada | madrugada
la mañana | manhã
la tarde | tarde
la noche | noite
la quincena | quinzena
el trimestre | trimestre
la década / el siglo | década / século
temprano | cedo
tarde | tarde (atrasado)
pronto | logo, em breve
últimamente | ultimamente
`),
      tema('Clima', `
soleado | ensolarado
nublado | nublado
lluvioso | chuvoso
la lluvia | chuva
el viento | vento
la niebla | neblina
la tormenta | tempestade
el trueno / el relámpago | trovão / relâmpago
la nieve | neve
húmedo | úmido
fresco | fresco
la ola de calor | onda de calor
el pronóstico | previsão do tempo
la primavera / el verano | primavera / verão
el otoño / el invierno | outono / inverno
`),
      tema('Tecnologia', `
la computadora (Am.) / el ordenador (Esp.) | computador
el celular (Am.) / el móvil (Esp.) | celular
la pantalla | tela
el teclado | teclado
el ratón | mouse
la contraseña | senha
descargar / subir | baixar / enviar
el archivo / la carpeta | arquivo / pasta
la configuración | configurações
la actualización | atualização
el error | erro
el usuario | usuário
la copia de seguridad | backup, cópia de segurança
guardar | salvar
borrar | apagar
compartir | compartilhar
inalámbrico | sem fio
el cargador | carregador
el enlace | link
el correo electrónico | e-mail
la arroba | arroba
`),
      tema('Cores', `
rojo | vermelho
azul | azul
verde | verde
amarillo | amarelo
negro | preto
blanco | branco
gris | cinza
marrón / café (Am.) | marrom
naranja | laranja
rosa / rosado (Am.) | rosa
morado / violeta | roxo
azul claro / azul oscuro | azul-claro / azul-escuro
`),
      tema('Roupas', `
la camisa | camisa
la camiseta / la playera (Méx.) | camiseta
el pantalón / los pantalones | calça
los vaqueros (Esp.) / los jeans (Am.) | calça jeans
el vestido | vestido
la falda / la pollera (Arg.) | saia
la chaqueta | jaqueta
el abrigo | casaco
el suéter / el jersey (Esp.) | suéter
los zapatos | sapatos
las zapatillas (Esp.) / los tenis (Méx.) | tênis
los calcetines / las medias (Am.) | meias
el sombrero / la gorra | chapéu / boné
el cinturón | cinto
las gafas (Esp.) / los lentes (Am.) | óculos
el bolso (Esp.) / la cartera (Am.) | bolsa
los pendientes (Esp.) / los aretes (Am.) | brincos
llevar puesto | estar vestindo
probarse | provar (roupa)
`),
      tema('Compras e dinheiro', `
la tienda | loja
el precio | preço
barato / caro | barato / caro
el descuento / las rebajas | desconto / liquidação
el efectivo | dinheiro vivo
la tarjeta de crédito / de débito | cartão de crédito / de débito
el cambio / el vuelto (Am.) | troco
el recibo / el tique | recibo / cupom
el cajero | caixa (pessoa)
la caja | caixa (lugar de pagar)
el cajero automático | caixa eletrônico
la talla | tamanho (roupa)
el número | número (sapato)
gastar | gastar
ahorrar | economizar, poupar
el billete | nota (de dinheiro)
la moneda | moeda
el supermercado | supermercado
`),
    ],
  });
})();
