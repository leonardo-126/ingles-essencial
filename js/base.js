/*
 * Base do conteúdo do guia.
 *
 * Cada arquivo da pasta conteudo/ chama secao({...}) para registrar uma seção.
 * As funções abaixo montam os blocos de uma seção. Para acrescentar conteúdo,
 * copie um bloco parecido e troque o texto.
 *
 * Marcações aceitas nos textos:
 *   **negrito**   *itálico*   ~~riscado (forma errada)~~
 */

/* ------------------------------------------------------------------ cursos (idiomas)
 * Cada idioma de CONFIG.cursos tem seu próprio conteúdo e seu próprio progresso.
 * O curso aberto vem do endereço: #/secao/... é o curso padrão, #/es/secao/... é o espanhol.
 * Sem endereço (abrir o site ou o aplicativo), vale o último curso usado.
 */
function cursoDoEndereco() {
  const primeiro = location.hash.replace(/^#\/?/, '').split('/')[0];
  if (Object.hasOwn(CONFIG.cursos, primeiro)) return primeiro;
  if (!location.hash) {
    try {
      const salvo = localStorage.getItem('ie-curso');
      if (salvo && Object.hasOwn(CONFIG.cursos, salvo)) return salvo;
    } catch (e) {
      /* sem armazenamento: abre o curso padrão */
    }
  }
  return CONFIG.cursoPadrao;
}

/* começo dos endereços de um curso: '#' no padrão, '#/es' no espanhol */
function raizDoCurso(id) {
  return id === CONFIG.cursoPadrao ? '#' : '#/' + id;
}

/* nome da chave no localStorage; o inglês mantém as chaves antigas para ninguém perder o progresso */
function chaveDoCurso(id, nome) {
  return id === 'en' ? 'ie-' + nome : `ie-${id}-${nome}`;
}

window.CURSO = (function () {
  const id = cursoDoEndereco();
  return {
    ...CONFIG.cursos[id],
    id,
    raiz: raizDoCurso(id),
    chave: (nome) => chaveDoCurso(id, nome),
  };
})();

const GUIAS = {};
for (const id of Object.keys(CONFIG.cursos)) GUIAS[id] = { secoes: [], exercicios: {} };
window.GUIA = GUIAS[CURSO.id]; // o curso aberto agora

let guiaEmCarga = GUIAS[CONFIG.cursoPadrao];
/* No index.html, vem antes dos arquivos de cada idioma: o que carregar depois entra nesse curso. */
function curso(id) {
  guiaEmCarga = GUIAS[id];
}

function secao(dados) {
  guiaEmCarga.secoes.push(dados);
}

/*
 * Exercícios de um capítulo (arquivos da pasta exercicios/):
 *   exercicios('id-do-capitulo', [ escolha(...), completar(...), ... ]);
 */
function exercicios(idSecao, lista) {
  guiaEmCarga.exercicios[idSecao] = lista;
}

/* Múltipla escolha. A PRIMEIRA opção é a certa; na tela a ordem é embaralhada. */
function escolha(pergunta, opcoes, explicacao) {
  return { tipo: 'escolha', pergunta, opcoes, explicacao };
}

/*
 * Completar a lacuna digitando. Marque a lacuna com ___ na pergunta.
 * respostas: um texto ou uma lista com todas as respostas aceitas.
 * Não diferencia maiúsculas e ignora ponto final no fim. Se faltar só um acento, aceita e avisa.
 */
function completar(pergunta, respostas, explicacao) {
  return { tipo: 'completar', pergunta, respostas: [].concat(respostas), explicacao };
}

/*
 * Tabela. Cada linha do texto é uma linha da tabela, com os campos separados por " | ".
 * Se a linha tiver um campo a mais que as colunas, o último é a tradução do exemplo.
 *
 * opcoes (todas opcionais):
 *   traduzir: [índices]  colunas que vêm seguidas da tradução (ex.: [1, 2])
 *   ouvir:    [índices]  colunas no idioma do curso, que ganham o botão de ouvir
 *                        (padrão: a primeira coluna e as colunas traduzidas).
 *                        Os capítulos de inglês usam o nome antigo, "ingles": é a mesma coisa.
 *   cartoes:  { baralho, frente, verso, pergunta }  vira baralho de flashcards e quiz
 *                        frente = índice da coluna; verso = lista de índices;
 *                        pergunta = texto do quiz (padrão: "O que significa")
 *   estilo:   'erros'    1ª coluna riscada (errado) e 2ª em verde (certo)
 *   grade:    true       mostra como grade compacta em vez de tabela
 */
function tabela(titulo, colunas, texto, opcoes) {
  const linhas = texto
    .trim()
    .split('\n')
    .map((linha) => linha.split(' | ').map((campo) => campo.trim()));
  return { tipo: 'tabela', titulo, colunas, linhas, ...(opcoes || {}) };
}

function dica(texto) {
  return { tipo: 'nota', estilo: 'dica', rotulo: 'Dica', texto };
}

function regra(texto) {
  return { tipo: 'nota', estilo: 'regra', rotulo: 'Regra', texto };
}

function atencao(texto) {
  return { tipo: 'nota', estilo: 'atencao', rotulo: 'Atenção', texto };
}

function subtitulo(texto) {
  return { tipo: 'subtitulo', texto };
}

function paragrafo(texto) {
  return { tipo: 'paragrafo', texto };
}

function lista(itens) {
  return { tipo: 'lista', itens };
}

/* Frases de exemplo: uma por linha, no formato "frase | tradução". */
function exemplos(texto) {
  return {
    tipo: 'exemplos',
    itens: texto
      .trim()
      .split('\n')
      .map((linha) => linha.split(' | ').map((campo) => campo.trim())),
  };
}

/*
 * Diálogo entre pessoas: uma fala por linha, no formato "quem fala | frase | tradução".
 * Ganha um botão que lê a conversa inteira.
 */
function dialogo(titulo, contexto, texto) {
  return {
    tipo: 'dialogo',
    titulo,
    contexto,
    falas: texto
      .trim()
      .split('\n')
      .map((linha) => linha.split(' | ').map((campo) => campo.trim())),
  };
}

/* Cartão de tempo verbal (afirmativa, negativa, interrogativa, uso, palavras-chave, exemplo). */
function tempo(nome, campos) {
  return { tipo: 'tempo', nome, ...campos };
}

/* Exercício com resposta escondida. No texto, marque com **…** o que é a resposta. */
function exercicio(enunciado, texto, resposta) {
  return { tipo: 'exercicio', enunciado, texto, resposta };
}

/* Texto em forma de endereço: "Comida e bebida" → "comida-e-bebida". */
function paraId(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/*
 * Títulos de uma seção, com o endereço de cada um (#/secao/vocabulario/cores).
 * Devolve { lista: [{ id, titulo }], doBloco: Map(bloco → título em que ele está) }.
 * Usada pela página, pelo índice do capítulo e pela busca.
 */
function titulosDaSecao(s) {
  const lista = [];
  const doBloco = new Map();
  const usados = new Set();
  let atual = null;
  for (const b of s.blocos) {
    const titulo = b.tipo === 'subtitulo' ? b.texto : b.tipo === 'tempo' ? b.nome : b.titulo;
    if (titulo) {
      const base = paraId(titulo.replace(/^\d+\.\d+\s+/, '')) || 'parte';
      let id = base;
      for (let n = 2; usados.has(id); n++) id = `${base}-${n}`;
      usados.add(id);
      atual = { id, titulo };
      lista.push(atual);
    }
    if (atual) doBloco.set(b, atual);
  }
  return { lista, doBloco };
}

/*
 * Lê uma linha de tabela e devolve uma célula por coluna: { texto, traducao, ingles }.
 * Usada pela página e pelos flashcards, para os dois entenderem a linha do mesmo jeito.
 */
function celulasDaLinha(bloco, linha) {
  const total = bloco.colunas.length;
  const traduzidas = bloco.traduzir || (linha.length === total + 1 ? [total - 1] : []);
  const ingles = bloco.ouvir || bloco.ingles || [0, ...traduzidas];
  const celulas = [];
  let campo = 0;
  for (let coluna = 0; coluna < total; coluna++) {
    const texto = linha[campo++] || '';
    const traducao = traduzidas.includes(coluna) ? linha[campo++] || '' : null;
    celulas.push({ texto, traducao, ingles: ingles.includes(coluna) && texto !== '—' });
  }
  return celulas;
}
