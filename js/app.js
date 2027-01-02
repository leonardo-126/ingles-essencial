/*
 * Aplicativo: navegação, páginas, busca, voz, progresso e tema.
 * As páginas ficam no próprio endereço (#/secao/conectores, #/es/praticar…),
 * então o site funciona aberto direto do arquivo, sem servidor.
 */
(function () {
  'use strict';

  const secoes = GUIA.secoes.slice().sort((a, b) => a.numero - b.numero);
  const main = document.getElementById('conteudo');
  const lateral = document.querySelector('.lateral');
  const campoBusca = document.querySelector('.busca input');

  /* ------------------------------------------------------------------ utilidades */
  const armazenamento = {
    ler(chave, padrao) {
      try {
        const valor = localStorage.getItem(chave);
        return valor === null ? padrao : JSON.parse(valor);
      } catch (e) {
        return padrao;
      }
    },
    gravar(chave, valor) {
      try {
        localStorage.setItem(chave, JSON.stringify(valor));
      } catch (e) {
        /* sem armazenamento (aba anônima): o site funciona, só não lembra o progresso */
      }
    },
  };

  const escapar = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function formatar(texto) {
    return escapar(texto)
      .replace(/~~(.+?)~~/g, '<s class="errado">$1</s>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');
  }

  const semMarcas = (texto) => String(texto).replace(/~~|\*\*|\*/g, '');
  const normalizar = (texto) =>
    semMarcas(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const doisDigitos = (n) => String(n).padStart(2, '0');

  /* ------------------------------------------------------------------ voz (pronúncia) */
  const temVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let vozDoCurso = null;

  function escolherVoz() {
    const vozes = speechSynthesis.getVoices();
    const codigo = (v) => v.lang.replace('_', '-').toLowerCase();
    vozDoCurso = null;
    for (const sotaque of CURSO.vozes) {
      const doSotaque = vozes.filter((v) => codigo(v).startsWith(sotaque.toLowerCase()));
      vozDoCurso = doSotaque.find((v) => /google|natural|samantha|aria|jenny|paulina|dalia/i.test(v.name)) || doSotaque[0];
      if (vozDoCurso) return;
    }
    vozDoCurso = vozes.find((v) => codigo(v).split('-')[0] === CURSO.id) || null;
  }
  if (temVoz) {
    escolherVoz();
    speechSynthesis.addEventListener('voiceschanged', escolherVoz);
  }

  function textoParaFala(texto) {
    return semMarcas(texto)
      .replace(/\([^)]*\)/g, ' ') // tira explicações entre parênteses
      .replace(/→/g, ', ')
      .replace(/\s\/\s/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function falar(...textos) {
    if (!temVoz) return;
    speechSynthesis.cancel();
    textos.forEach((texto) => porNaFila(texto));
  }

  function falarDevagar(texto) {
    if (!temVoz) return;
    speechSynthesis.cancel();
    porNaFila(texto, 0.6);
  }

  /* ritmo: multiplica a velocidade escolhida nas preferências */
  function porNaFila(texto, ritmo = 1) {
    const fala = new SpeechSynthesisUtterance(textoParaFala(texto));
    fala.lang = vozDoCurso ? vozDoCurso.lang.replace('_', '-') : CURSO.vozes[0];
    if (vozDoCurso) fala.voice = vozDoCurso;
    fala.rate = armazenamento.ler('ie-velocidade', 0.9) * ritmo;
    speechSynthesis.speak(fala);
  }

  function botaoOuvir(texto) {
    if (!temVoz || !texto || texto === '—') return '';
    return `<button class="ouvir" type="button" data-falar="${escapar(semMarcas(texto))}" aria-label="Ouvir em ${CURSO.idioma}: ${escapar(semMarcas(texto))}" title="Ouvir">🔊</button>`;
  }

  /* ------------------------------------------------------------------ progresso */
  const estudadas = new Set(armazenamento.ler(CURSO.chave('estudadas'), []));

  function alternarEstudada(id) {
    if (estudadas.has(id)) estudadas.delete(id);
    else estudadas.add(id);
    armazenamento.gravar(CURSO.chave('estudadas'), [...estudadas]);
    montarLateral();
  }

  /* ------------------------------------------------------------------ tema claro / escuro */
  function aplicarTema(tema) {
    if (tema) document.documentElement.dataset.tema = tema;
    else delete document.documentElement.dataset.tema;
  }
  aplicarTema(armazenamento.ler('ie-tema', null));

  document.querySelector('.tema-btn').addEventListener('click', () => {
    const escuroAgora =
      document.documentElement.dataset.tema === 'escuro' ||
      (!document.documentElement.dataset.tema && matchMedia('(prefers-color-scheme: dark)').matches);
    const novo = escuroAgora ? 'claro' : 'escuro';
    aplicarTema(novo);
    armazenamento.gravar('ie-tema', novo);
  });

  /* ------------------------------------------------------------------ menu lateral */
  function montarLateral() {
    const rotaAtual = location.hash || CURSO.raiz + '/';
    const marcar = (href) => (rotaAtual === href || rotaAtual.startsWith(href + '/') ? ' aria-current="page"' : '');
    const revisao = CURSO.raiz + '/praticar/revisao';
    lateral.innerHTML = `
      <div class="nav-topo">
        <a href="${CURSO.raiz}/"${rotaAtual === CURSO.raiz + '/' || rotaAtual === CURSO.raiz ? ' aria-current="page"' : ''}>🏠 Início</a>
        <a href="${CURSO.raiz}/praticar"${rotaAtual === revisao ? '' : marcar(CURSO.raiz + '/praticar')}>🃏 Praticar: flashcards e quiz</a>
        <a href="${revisao}"${marcar(revisao)}>🔁 Revisão de hoje <span class="contagem" data-revisar>${Praticar.paraRevisar() || ''}</span></a>
        <a href="${CURSO.raiz}/ditado"${marcar(CURSO.raiz + '/ditado')}>🎧 Ditado: ouvir e escrever</a>
        <a href="${CURSO.raiz}/montar"${marcar(CURSO.raiz + '/montar')}>🧩 Montar a frase</a>
        <a href="${CURSO.raiz}/falar"${marcar(CURSO.raiz + '/falar')}>🎤 Falar: treinar a pronúncia</a>
        <a href="${CURSO.raiz}/conversa"${marcar(CURSO.raiz + '/conversa')}>🎭 Conversa: faça um papel</a>
        <a href="${CURSO.raiz}/baixar"${marcar(CURSO.raiz + '/baixar')}>⬇️ Baixar e instalar</a>
      </div>
      <p class="nav-rotulo">Capítulos</p>
      <ol>
        ${secoes
          .map(
            (s) => `<li><a href="${CURSO.raiz}/secao/${s.id}"${marcar(`${CURSO.raiz}/secao/${s.id}`) || marcar(`${CURSO.raiz}/exercicios/${s.id}`)} class="${estudadas.has(s.id) ? 'feito' : ''}">
              <span class="num">${estudadas.has(s.id) ? '✓' : doisDigitos(s.numero)}</span>${escapar(s.titulo)}</a></li>`
          )
          .join('')}
      </ol>
      <p class="nav-progresso">${estudadas.size} de ${secoes.length} capítulos concluídos</p>
      <p class="nav-progresso">🎯 Meta de hoje: <span data-meta>${Atividade.contagem()}</span></p>`;
  }

  const botaoMenu = document.querySelector('.menu-btn');
  function fecharMenu() {
    document.body.classList.remove('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }
  botaoMenu.addEventListener('click', () => {
    const aberto = document.body.classList.toggle('menu-aberto');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
  });
  // fecha ao tocar fora do menu (no fundo escuro ou no topo) e ao escolher qualquer link dele,
  // inclusive o da página já aberta, que não muda o endereço
  document.addEventListener('click', (evento) => {
    if (!document.body.classList.contains('menu-aberto') || botaoMenu.contains(evento.target)) return;
    if (!lateral.contains(evento.target) || evento.target.closest('a')) fecharMenu();
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape' || !document.body.classList.contains('menu-aberto')) return;
    fecharMenu();
    botaoMenu.focus();
  });

  /* ------------------------------------------------------------------ troca de idioma */
  function montarIdiomas(pagina) {
    // estas páginas existem em todos os cursos; das outras, vai para o início
    const destino = ['praticar', 'ditado', 'montar', 'falar', 'conversa', 'baixar'].includes(pagina) ? pagina : '';
    document.querySelector('.idiomas').innerHTML = Object.entries(CONFIG.cursos)
      .map(
        ([id, c]) => `<a href="${raizDoCurso(id)}/${destino}" title="Estudar ${escapar(c.idioma)}" aria-label="Estudar ${escapar(c.idioma)}"${
          id === CURSO.id ? ' aria-current="true"' : ''
        }>${escapar(id.toUpperCase())}</a>`
      )
      .join('');
  }

  /* ------------------------------------------------------------------ blocos de conteúdo */
  function celula(c, rotulo) {
    const ingles = c.ingles ? `<span class="en" lang="${CURSO.id}">${formatar(c.texto)}</span>${botaoOuvir(c.texto)}` : `<span>${formatar(c.texto)}</span>`;
    const traducao = c.traducao ? `<span class="trad">${formatar(c.traducao)}</span>` : '';
    return `<td data-rotulo="${escapar(rotulo)}">${ingles}${traducao}</td>`;
  }

  function blocoTabela(b, id) {
    const titulo = b.titulo ? `<h2${id}>${escapar(b.titulo)}</h2>` : '';
    if (b.grade) {
      return `${titulo}<ul class="grade-palavras">${b.linhas
        .map((linha) => {
          const [en, pt] = celulasDaLinha(b, linha);
          return `<li><span class="en" lang="${CURSO.id}">${formatar(en.texto)}</span>${botaoOuvir(en.texto)}<span class="trad">${formatar(pt.texto)}</span></li>`;
        })
        .join('')}</ul>`;
    }
    const classes = ['tabela-wrap'];
    if (b.colunas.length >= 3) classes.push('empilhar');
    if (b.estilo === 'erros') classes.push('erros');
    return `${titulo}<div class="${classes.join(' ')}"><table>
      <thead><tr>${b.colunas.map((c) => `<th scope="col">${escapar(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.linhas
        .map((linha) => `<tr>${celulasDaLinha(b, linha).map((c, i) => celula(c, b.colunas[i])).join('')}</tr>`)
        .join('')}</tbody>
    </table></div>`;
  }

  function blocoDialogo(b, id) {
    return `<h2${id}>${escapar(b.titulo)}</h2>
      <section class="dialogo">
        <p class="suave">${formatar(b.contexto)}</p>
        ${temVoz ? '<button class="botao secundario" type="button" data-falar-tudo>▶ Ouvir / parar a conversa</button>' : ''}
        <a class="botao secundario" href="${Conversa.enderecoDoBloco(b)}">🎭 Participar da conversa</a>
        <ol>${b.falas
          .map(
            ([quem, frase, traducao]) => `<li><strong class="quem">${escapar(quem)}</strong>
              <div><span class="en" lang="${CURSO.id}">${formatar(frase)}</span>${botaoOuvir(frase)}<span class="trad">${formatar(traducao)}</span></div></li>`
          )
          .join('')}</ol>
      </section>`;
  }

  function blocoTempo(b, id) {
    const linha = (rotulo, valor) => `<dt>${rotulo}</dt><dd>${formatar(valor)}</dd>`;
    return `<div class="tempo"${id}><h3>${escapar(b.nome)}</h3><dl>
      ${linha('Afirmativa', b.afirmativa)}${linha('Negativa', b.negativa)}${linha('Interrogativa', b.interrogativa)}
      ${linha('Uso', b.uso)}${linha('Palavras-chave', b.palavras)}
      <dt>Exemplo</dt><dd><span class="en" lang="${CURSO.id}"><em>${formatar(b.exemplo[0])}</em></span>${botaoOuvir(b.exemplo[0])}<span class="trad">${formatar(b.exemplo[1])}</span></dd>
    </dl></div>`;
  }

  function renderizarBloco(b, titulo) {
    const id = titulo ? ` id="${titulo.id}"` : '';
    switch (b.tipo) {
      case 'tabela':
        return blocoTabela(b, id);
      case 'dialogo':
        return blocoDialogo(b, id);
      case 'nota':
        return `<aside class="nota nota-${b.estilo}"><strong>${b.rotulo}:</strong> ${formatar(b.texto)}</aside>`;
      case 'subtitulo':
        return `<h2${id}>${escapar(b.texto)}</h2>`;
      case 'paragrafo':
        return `<p>${formatar(b.texto)}</p>`;
      case 'lista':
        return `<ul class="lista">${b.itens.map((i) => `<li>${formatar(i)}</li>`).join('')}</ul>`;
      case 'exemplos':
        return `<ul class="exemplos">${b.itens
          .map(([en, pt]) => `<li><span class="en" lang="${CURSO.id}">${formatar(en)}</span>${botaoOuvir(en)}<span class="trad">${formatar(pt || '')}</span></li>`)
          .join('')}</ul>`;
      case 'tempo':
        return blocoTempo(b, id);
      case 'exercicio':
        return `<section class="exercicio"><h2>${formatar(b.enunciado)}</h2>
          <blockquote>${formatar(semMarcas(b.texto))} ${botaoOuvir(b.texto)}</blockquote>
          <details><summary>Ver respostas</summary><blockquote>${formatar(b.texto)}</blockquote><p>${formatar(b.resposta)}</p></details>
        </section>`;
      default:
        return '';
    }
  }

  function renderizarBlocos(blocos, titulos) {
    // cartões de tempo verbal seguidos ficam lado a lado numa grade
    let html = '';
    let tempos = [];
    const fecharTempos = () => {
      if (tempos.length) html += `<div class="tempos">${tempos.join('')}</div>`;
      tempos = [];
    };
    for (const b of blocos) {
      if (b.tipo === 'tempo') {
        tempos.push(renderizarBloco(b, titulos.doBloco.get(b)));
        continue;
      }
      fecharTempos();
      html += renderizarBloco(b, titulos.doBloco.get(b));
    }
    fecharTempos();
    return html;
  }

  /* índice "Neste capítulo": só vale a pena quando há vários títulos */
  function indiceDoCapitulo(s, titulos) {
    if (titulos.lista.length < 4) return '';
    return `<details class="indice"${titulos.lista.length <= 8 ? ' open' : ''}><summary>Neste capítulo (${titulos.lista.length} partes)</summary>
      <ul>${titulos.lista.map((t) => `<li><a href="${CURSO.raiz}/secao/${s.id}/${t.id}">${escapar(t.titulo)}</a></li>`).join('')}</ul>
    </details>`;
  }

  /* ------------------------------------------------------------------ páginas */
  function paginaInicio() {
    const revisar = Praticar.paraRevisar();
    const proxima = secoes.find((s) => !estudadas.has(s.id)) || secoes[0];
    const pct = Math.round((estudadas.size / secoes.length) * 100);
    const notas = Exercicios.notas();
    main.innerHTML = `
      <section class="hero">
        <p class="kicker">Guia de estudo · ${escapar(CURSO.idioma[0].toUpperCase() + CURSO.idioma.slice(1))}</p>
        <h1>${escapar(CURSO.chamada)}</h1>
        <p>${escapar(CURSO.descricao)}</p>
        <div class="acoes">
          <a class="botao" href="${CURSO.raiz}/secao/${proxima.id}">${estudadas.size ? 'Continuar: ' + escapar(proxima.titulo) : 'Começar pelo capítulo 1'}</a>
          <a class="botao secundario" href="${CURSO.raiz}/praticar">Praticar</a>
          <a class="botao secundario" href="${CURSO.raiz}/baixar">Baixar / instalar</a>
        </div>
      </section>
      ${
        revisar
          ? `<section class="caixa convite-ex">
              <div><h3>🔁 Revisão de hoje</h3>
              <p class="suave">${revisar === 1 ? '1 cartão espera' : revisar + ' cartões esperam'} por você. Rever no dia certo é o que faz a palavra ficar.</p></div>
              <a class="botao" href="${CURSO.raiz}/praticar/revisao">Revisar agora</a>
            </section>`
          : ''
      }
      ${Atividade.quadroHtml()}
      <div class="resumo-progresso">
        <span class="suave">${estudadas.size} de ${secoes.length} capítulos concluídos (${pct}%) — conclua um capítulo acertando os exercícios dele.</span>
        <div class="barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
      </div>
      <h2>Capítulos</h2>
      <div class="grade-secoes">
        ${secoes
          .map(
            (s) => `<a class="cartao-secao" href="${CURSO.raiz}/secao/${s.id}">
              <div class="topo-cartao"><span class="selo">${doisDigitos(s.numero)}</span>${
                estudadas.has(s.id) ? `<span class="ok">✓ concluído${notas[s.id] ? ` · ${notas[s.id].acertos}/${notas[s.id].total}` : ''}</span>` : ''
              }</div>
              <h3>${escapar(s.titulo)}</h3>
              <p>${escapar(s.resumo || '')}</p>
            </a>`
          )
          .join('')}
      </div>
      ${rodape()}`;
    document.title = CURSO.nome + ' — conectores, regras e vocabulário';
  }

  function paginaSecao(id) {
    const indice = secoes.findIndex((s) => s.id === id);
    if (indice < 0) return paginaNaoEncontrada();
    const s = secoes[indice];
    const titulos = titulosDaSecao(s);
    const anterior = secoes[indice - 1];
    const proxima = secoes[indice + 1];
    const baralhos = Praticar.baralhosDaSecao(s.id);
    const feita = estudadas.has(s.id);
    const temExercicios = Exercicios.tem(s.id);
    const nota = Exercicios.notas()[s.id];
    const textoNota = nota ? `melhor nota ${nota.acertos}/${nota.total}` : '';
    const botaoExercicios = `<a class="botao" href="${CURSO.raiz}/exercicios/${s.id}">📝 ${feita ? 'Refazer os exercícios' : 'Fazer os exercícios'}</a>`;
    const situacao = temExercicios
      ? `${botaoExercicios}${feita ? `<span class="ok">✓ Concluído${textoNota ? ' · ' + textoNota : ''}</span>` : textoNota ? `<span class="suave">${textoNota}</span>` : ''}`
      : `<button type="button" class="botao secundario marcar" aria-pressed="${feita}">${feita ? '✓ Concluído' : 'Marcar como concluído'}</button>`;

    main.innerHTML = `
      <article class="secao">
        <header class="secao-topo">
          <span class="selo">${doisDigitos(s.numero)}</span>
          <h1>${escapar(s.titulo)}</h1>
          ${s.intro ? `<p class="intro">${formatar(s.intro)}</p>` : ''}
          <div class="secao-acoes">
            ${situacao}
            ${
              baralhos.length > 2
                ? `<a class="botao secundario" href="${CURSO.raiz}/praticar/capitulo/${s.id}">🃏 Praticar este capítulo (${baralhos.length} baralhos)</a>`
                : baralhos.map((b) => `<a class="botao secundario" href="${CURSO.raiz}/praticar/${b.id}/cartoes">🃏 Praticar: ${escapar(b.nome)}</a>`).join('')
            }
            ${temVoz && Ditado.tem(s.id) ? `<a class="botao secundario" href="${CURSO.raiz}/ditado/${s.id}">🎧 Ditado</a>` : ''}
            ${Treino.tem('montar', s.id) ? `<a class="botao secundario" href="${CURSO.raiz}/montar/${s.id}">🧩 Montar frases</a>` : ''}
            ${Treino.tem('falar', s.id) ? `<a class="botao secundario" href="${CURSO.raiz}/falar/${s.id}">🎤 Falar</a>` : ''}
          </div>
        </header>
        ${indiceDoCapitulo(s, titulos)}
        ${renderizarBlocos(s.blocos, titulos)}
        ${
          temExercicios
            ? `<section class="caixa convite-ex">
                <div><h3>${feita ? '✓ Capítulo concluído' : 'Terminou de estudar?'}</h3>
                <p class="suave">${feita ? 'Refaça os exercícios quando quiser treinar de novo.' : `Faça os ${GUIA.exercicios[s.id].length} exercícios do capítulo. Acertando a maioria, ele fica concluído.`}</p></div>
                ${botaoExercicios}
              </section>`
            : ''
        }
        <nav class="paginacao" aria-label="Capítulos vizinhos">
          ${anterior ? `<a href="${CURSO.raiz}/secao/${anterior.id}"><small>← Anterior</small>${escapar(anterior.titulo)}</a>` : '<span></span>'}
          ${proxima ? `<a href="${CURSO.raiz}/secao/${proxima.id}" style="text-align:right"><small>Próximo →</small>${escapar(proxima.titulo)}</a>` : '<span></span>'}
        </nav>
      </article>`;
    main.querySelector('.marcar')?.addEventListener('click', () => {
      alternarEstudada(s.id);
      paginaSecao(s.id);
    });
    document.title = `${s.titulo} — ${CURSO.nome}`;
  }

  function paginaExercicios(id) {
    const indice = secoes.findIndex((s) => s.id === id);
    if (indice < 0) return paginaNaoEncontrada();
    const s = secoes[indice];
    Exercicios.renderizar(main, s, secoes[indice + 1], { formatar, escapar }, (idConcluido) => {
      if (!estudadas.has(idConcluido)) {
        estudadas.add(idConcluido);
        armazenamento.gravar(CURSO.chave('estudadas'), [...estudadas]);
      }
      montarLateral();
    });
    document.title = `Exercícios: ${s.titulo} — ${CURSO.nome}`;
  }

  /* busca em todo o conteúdo: tabelas, notas, listas e exemplos */
  function indiceDeBusca() {
    const itens = [];
    for (const s of secoes) {
      const titulos = titulosDaSecao(s);
      const incluir = (b, item) => itens.push({ secao: s, titulo: titulos.doBloco.get(b), chave: '', ...item });
      const doTitulo = (texto, titulo, resumo) =>
        itens.push({
          secao: s,
          titulo,
          chave: normalizar(texto),
          html: `<strong>${escapar(texto)}</strong>${resumo ? ` <span class="suave">— ${escapar(resumo)}</span>` : ''}`,
          texto: normalizar(texto + ' ' + (resumo || '')),
        });
      doTitulo(s.titulo, null, s.resumo);
      titulos.lista.forEach((t) => doTitulo(t.titulo.replace(/^\d+\.\d+\s+/, ''), t));
      for (const b of s.blocos) {
        if (b.tipo === 'tabela') {
          for (const linha of b.linhas) {
            const celulas = celulasDaLinha(b, linha);
            incluir(b, { celulas, chave: normalizar(linha[0]), texto: normalizar(linha.join(' ')) });
          }
        } else if (b.tipo === 'nota' || b.tipo === 'paragrafo') {
          incluir(b, { html: (b.rotulo ? `<strong>${b.rotulo}:</strong> ` : '') + formatar(b.texto), texto: normalizar(b.texto) });
        } else if (b.tipo === 'lista') {
          b.itens.forEach((i) => incluir(b, { html: formatar(i), texto: normalizar(i) }));
        } else if (b.tipo === 'exemplos' || b.tipo === 'dialogo') {
          const frases = b.tipo === 'dialogo' ? b.falas.map((fala) => fala.slice(1)) : b.itens;
          frases.forEach(([en, pt]) =>
            incluir(b, { celulas: [{ texto: en, traducao: pt, ingles: true }], texto: normalizar(en + ' ' + pt) })
          );
        } else if (b.tipo === 'tempo') {
          const texto = [b.nome, b.afirmativa, b.negativa, b.interrogativa, b.uso, b.palavras, ...b.exemplo].join(' ');
          incluir(b, { html: `${formatar(b.uso)} <em>${formatar(b.exemplo[0])}</em>`, texto: normalizar(texto) });
        }
      }
    }
    return itens;
  }
  let indice = null;

  /* o mais provável primeiro: a própria palavra, o que começa com ela, a palavra inteira no texto, o resto */
  function buscar(termo) {
    const letra = /[\p{L}\p{N}]/u;
    const palavraInteira = (texto) => {
      for (let i = texto.indexOf(termo); i >= 0; i = texto.indexOf(termo, i + 1)) {
        if (!letra.test(texto[i - 1] || ' ') && !letra.test(texto[i + termo.length] || ' ')) return true;
      }
      return false;
    };
    const peso = (i) =>
      i.chave === termo || i.chave.split(/\s*[/,]\s*/).includes(termo) ? 0 : i.chave.startsWith(termo) ? 1 : palavraInteira(i.texto) ? 2 : 3;
    return indice
      .filter((i) => i.texto.includes(termo))
      .map((item) => ({ item, peso: peso(item) }))
      .sort((a, b) => a.peso - b.peso)
      .map((r) => r.item);
  }

  /* marca o termo buscado dentro dos resultados, mesmo com acento diferente */
  function destacar(raiz, termo) {
    const nos = [];
    const caminho = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    while (caminho.nextNode()) if (!caminho.currentNode.parentElement.closest('button')) nos.push(caminho.currentNode);
    for (const no of nos) {
      let limpo = '';
      const origem = []; // posição, no texto original, de cada letra do texto sem acento
      [...no.data].reduce((posicao, letra) => {
        for (const c of normalizar(letra)) {
          limpo += c;
          origem.push(posicao);
        }
        return posicao + letra.length;
      }, 0);
      origem.push(no.data.length);
      // de trás para a frente, para as posições anteriores continuarem valendo
      for (let i = limpo.lastIndexOf(termo); i >= 0; i = i ? limpo.lastIndexOf(termo, i - termo.length) : -1) {
        const trecho = document.createRange();
        trecho.setStart(no, origem[i]);
        trecho.setEnd(no, origem[i + termo.length]);
        trecho.surroundContents(document.createElement('mark'));
        if (i < termo.length) break;
      }
    }
  }

  function paginaBusca(consulta) {
    indice = indice || indiceDeBusca();
    const termo = normalizar(consulta.trim());
    if (campoBusca.value !== consulta) campoBusca.value = consulta;
    const achados = termo.length < 2 ? [] : buscar(termo);
    const limite = 200;
    main.innerHTML = `
      <h1>Busca</h1>
      <p class="suave">${
        termo.length < 2
          ? 'Digite pelo menos 2 letras.'
          : `${achados.length} resultado(s) para “${escapar(consulta)}”${achados.length > limite ? ` (mostrando os ${limite} primeiros)` : ''}.`
      }</p>
      ${achados
        .slice(0, limite)
        .map(
          (i) => `<div class="resultado">
            <a href="${CURSO.raiz}/secao/${i.secao.id}${i.titulo ? '/' + i.titulo.id : ''}">${doisDigitos(i.secao.numero)} · ${escapar(i.secao.titulo)}${i.titulo ? ' › ' + escapar(i.titulo.titulo) : ''}</a>
            <div class="linha">${
              i.html ||
              i.celulas
                .map((c, n) =>
                  n === 0
                    ? `<strong>${formatar(c.texto)}</strong>${c.ingles ? botaoOuvir(c.texto) : ''}${c.traducao ? ` <span class="suave">— ${formatar(c.traducao)}</span>` : ''}`
                    : ` · ${formatar(c.texto)}${c.traducao ? ` <span class="suave">(${formatar(c.traducao)})</span>` : ''}`
                )
                .join('')
            }</div>
          </div>`
        )
        .join('')}`;
    if (achados.length) main.querySelectorAll('.resultado .linha').forEach((linha) => destacar(linha, termo));
    document.title = `Busca — ${CURSO.nome}`;
  }

  /* ------------------------------------------------------------------ cópia do progresso
   * Só o progresso entra na cópia. Ao restaurar, cada valor é conferido e remontado:
   * o arquivo pode ter sido alterado, e nada dele deve entrar na página sem passar por aqui.
   */
  const ehObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const textos = (v) => (Array.isArray(v) ? v.filter((i) => typeof i === 'string') : []);
  const mapear = (v, f) =>
    Object.fromEntries(Object.entries(ehObjeto(v) ? v : {}).map(([k, i]) => [k, f(i)]).filter(([, i]) => i !== null));
  const numeros = (...campos) => (v) =>
    ehObjeto(v) && campos.every((c) => Number.isFinite(v[c])) ? Object.fromEntries(campos.map((c) => [c, v[c]])) : null;
  const PROGRESSO = {
    estudadas: textos,
    sei: (v) => mapear(v, textos),
    notas: (v) => mapear(v, numeros('acertos', 'total')),
    revisao: (v) => mapear(v, (cartoes) => mapear(cartoes, numeros('nivel', 'dia'))),
    conversas: textos,
    atividade: (v) => mapear(v, (n) => (Number.isFinite(n) ? n : null)),
  };
  /* todas as chaves de progresso, de todos os cursos: [chave no aparelho, nome] */
  const chavesDoProgresso = () =>
    Object.keys(CONFIG.cursos).flatMap((id) => Object.keys(PROGRESSO).map((nome) => [chaveDoCurso(id, nome), nome]));

  function salvarCopia() {
    const progresso = {};
    for (const [chave] of chavesDoProgresso()) {
      const valor = armazenamento.ler(chave, null);
      if (valor !== null) progresso[chave] = valor;
    }
    const arquivo = new Blob([JSON.stringify({ guia: 'ingles-essencial', progresso })], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(arquivo);
    link.download = 'progresso-idiomas.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  async function restaurarCopia(arquivo) {
    let dados = null;
    try {
      dados = JSON.parse(await arquivo.text());
    } catch (e) {
      /* não é JSON: cai na mensagem abaixo */
    }
    if (!ehObjeto(dados) || dados.guia !== 'ingles-essencial' || !ehObjeto(dados.progresso)) {
      alert('Este arquivo não é uma cópia do progresso deste site.');
      return;
    }
    if (!confirm('Trocar o progresso deste aparelho, em todos os idiomas, pelo da cópia?')) return;
    for (const [chave, nome] of chavesDoProgresso()) armazenamento.gravar(chave, PROGRESSO[nome](dados.progresso[chave]));
    location.reload();
  }

  let pedidoInstalacao = null;
  window.addEventListener('beforeinstallprompt', (evento) => {
    evento.preventDefault();
    pedidoInstalacao = evento;
    const botao = document.getElementById('instalar');
    if (botao) botao.hidden = false;
  });

  function paginaBaixar() {
    const offline = 'serviceWorker' in navigator && navigator.serviceWorker.controller;
    const zip = CONFIG.repositorio ? CONFIG.repositorio.replace(/\/$/, '') + '/archive/refs/heads/main.zip' : '';
    const velocidade = armazenamento.ler('ie-velocidade', 0.9);
    main.innerHTML = `
      <h1>Baixar e instalar</h1>
      <p class="intro">Para estudar sem depender da internet. O aplicativo e o .zip já vêm com todos os idiomas.</p>
      <div class="grade-2">
        <section class="caixa">
          <h3>📱 Instalar como aplicativo</h3>
          <p>Fica na tela inicial do celular ou do computador e funciona offline.</p>
          <button id="instalar" class="botao" type="button" ${pedidoInstalacao ? '' : 'hidden'}>Instalar agora</button>
          <ul class="passos">
            <li><strong>Android (Chrome):</strong> menu ⋮ → “Instalar app” ou “Adicionar à tela inicial”.</li>
            <li><strong>iPhone (Safari):</strong> botão Compartilhar → “Adicionar à Tela de Início”.</li>
            <li><strong>Computador (Chrome/Edge):</strong> ícone de instalar na barra de endereço.</li>
          </ul>
          <p class="suave">${offline ? '✓ Este site já está salvo neste aparelho e abre sem internet.' : location.protocol === 'file:' ? 'Você está usando a versão baixada: ela já funciona sem internet.' : 'Depois da primeira visita, o site fica salvo e abre sem internet.'}</p>
        </section>
        ${
          CURSO.pdf
            ? `<section class="caixa">
                <h3>📄 Guia em PDF</h3>
                <p>O material completo para imprimir ou ler no leitor de PDF.</p>
                <a class="botao" href="${escapar(CURSO.pdf)}" download>Baixar o PDF</a>
              </section>`
            : ''
        }
        <section class="caixa">
          <h3>🗂️ Site inteiro (.zip)</h3>
          <p>Baixe, descompacte e abra o arquivo <strong>index.html</strong>. Funciona sem internet e sem instalar nada.</p>
          ${zip ? `<a class="botao" href="${escapar(zip)}">Baixar o .zip</a>` : '<p class="suave">Disponível quando o endereço do repositório for preenchido em <code>js/config.js</code>.</p>'}
        </section>
        <section class="caixa preferencias">
          <h3>⚙️ Preferências</h3>
          <label>Velocidade da voz
            <input id="velocidade" type="range" min="0.6" max="1.2" step="0.1" value="${velocidade}">
            <output id="velocidade-valor">${velocidade}x</output>
            ${botaoOuvir(CURSO.fraseVoz)}
          </label>
          <label>Meta diária
            <select id="meta" class="ditado-capitulo">${Atividade.METAS.map(
              (n) => `<option value="${n}"${n === Atividade.meta() ? ' selected' : ''}>${n} atividades</option>`
            ).join('')}</select>
          </label>
          ${temVoz ? '' : `<p class="suave">Este navegador não tem voz em ${CURSO.idioma} disponível.</p>`}
          <p class="suave">O progresso fica só neste aparelho. Para levar a outro, ou não perder se limpar o navegador, salve uma cópia.</p>
          <p class="acoes">
            <button id="salvar-copia" class="botao secundario" type="button">Salvar uma cópia</button>
            <button id="restaurar-copia" class="botao secundario" type="button">Restaurar uma cópia</button>
            <input id="arquivo-copia" type="file" accept=".json,application/json" hidden>
          </p>
          <p><button id="zerar" class="botao secundario" type="button">Apagar meu progresso em ${CURSO.idioma}</button></p>
        </section>
      </div>
      ${rodape()}`;

    document.getElementById('instalar').addEventListener('click', async () => {
      if (!pedidoInstalacao) return;
      pedidoInstalacao.prompt();
      await pedidoInstalacao.userChoice;
      pedidoInstalacao = null;
      document.getElementById('instalar').hidden = true;
    });
    const faixa = document.getElementById('velocidade');
    faixa.addEventListener('input', () => {
      armazenamento.gravar('ie-velocidade', Number(faixa.value));
      document.getElementById('velocidade-valor').textContent = faixa.value + 'x';
    });
    document.getElementById('meta').addEventListener('change', (evento) => {
      Atividade.mudarMeta(Number(evento.target.value));
      montarLateral();
    });
    document.getElementById('salvar-copia').addEventListener('click', salvarCopia);
    const seletor = document.getElementById('arquivo-copia');
    document.getElementById('restaurar-copia').addEventListener('click', () => seletor.click());
    seletor.addEventListener('change', async () => {
      if (seletor.files[0]) await restaurarCopia(seletor.files[0]);
      seletor.value = ''; // permite escolher o mesmo arquivo de novo
    });
    document.getElementById('zerar').addEventListener('click', () => {
      if (!confirm(`Apagar os capítulos concluídos, as notas dos exercícios, o progresso dos flashcards, as conversas e os dias de estudo do curso de ${CURSO.idioma}?`)) return;
      estudadas.clear();
      armazenamento.gravar(CURSO.chave('estudadas'), []);
      Praticar.zerar();
      Exercicios.zerar();
      Atividade.zerar();
      Conversa.zerar();
      montarLateral();
      paginaBaixar();
    });
    document.title = `Baixar e instalar — ${CURSO.nome}`;
  }

  function paginaNaoEncontrada() {
    main.innerHTML = `<h1>Página não encontrada</h1><p><a href="${CURSO.raiz}/">Voltar ao início</a></p>`;
  }

  function rodape() {
    return `<footer class="rodape">
      ${escapar(CURSO.nome)} · conteúdo explicado em português.
      ${CONFIG.repositorio ? `<a href="${escapar(CONFIG.repositorio)}">Código no GitHub</a>.` : ''}
    </footer>`;
  }

  /* ------------------------------------------------------------------ rotas */
  function decodificar(texto) {
    try {
      return decodeURIComponent(texto);
    } catch (e) {
      return texto; // endereço digitado à mão com um % solto
    }
  }

  /* vai até a parte pedida no endereço (#/secao/vocabulario/cores); devolve false se não houver */
  function irParaParte() {
    const partes = location.hash.slice(CURSO.raiz.length + 1).split('/');
    const alvo = partes[0] === 'secao' && partes[2] && document.getElementById(partes[2]);
    if (!alvo) return false;
    alvo.scrollIntoView();
    return true;
  }

  function rotear() {
    const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (partes[0] === CURSO.id) partes.shift();
    montarIdiomas(partes[0]);
    if (partes[0] !== 'busca' && campoBusca.value) campoBusca.value = '';
    if (!partes.length) paginaInicio();
    else if (partes[0] === 'secao') paginaSecao(partes[1]);
    else if (partes[0] === 'exercicios') paginaExercicios(partes[1]);
    else if (partes[0] === 'praticar') {
      Praticar.renderizar(main, partes.slice(1), { formatar, escapar, botaoOuvir, falar });
      document.title = `Praticar — ${CURSO.nome}`;
    } else if (partes[0] === 'ditado') {
      Ditado.renderizar(main, partes[1], { formatar, escapar, botaoOuvir, falar, falarDevagar, temVoz });
      document.title = `Ditado — ${CURSO.nome}`;
    } else if (partes[0] === 'montar' || partes[0] === 'falar') {
      Treino.renderizar(main, partes[0], partes[1], { formatar, escapar, botaoOuvir, falar, falarDevagar, temVoz });
      document.title = `${Treino.titulo(partes[0])} — ${CURSO.nome}`;
    } else if (partes[0] === 'conversa') {
      Conversa.renderizar(main, partes.slice(1), { formatar, escapar, botaoOuvir, falar });
      document.title = `Conversa — ${CURSO.nome}`;
    } else if (partes[0] === 'baixar') paginaBaixar();
    else if (partes[0] === 'busca') paginaBusca(decodificar(partes.slice(1).join('/')));
    else paginaNaoEncontrada();
    montarLateral();
  }

  window.addEventListener('hashchange', () => {
    if (temVoz) speechSynthesis.cancel();
    Treino.parar();
    if (cursoDoEndereco() !== CURSO.id) {
      // outro idioma: recarrega para montar tudo com o conteúdo e o progresso do outro curso
      window.scrollTo(0, 0);
      location.reload();
      return;
    }
    rotear();
    fecharMenu();
    if (!location.hash.startsWith(CURSO.raiz + '/busca')) {
      main.focus({ preventScroll: true });
      if (!irParaParte()) window.scrollTo(0, 0);
    }
  });

  let esperaBusca = null;
  campoBusca.addEventListener('input', () => {
    clearTimeout(esperaBusca);
    esperaBusca = setTimeout(() => {
      const consulta = campoBusca.value;
      const destino = CURSO.raiz + (consulta.trim() ? '/busca/' + encodeURIComponent(consulta) : '/');
      if (location.hash.startsWith(CURSO.raiz + '/busca')) {
        history.replaceState(null, '', destino);
        rotear();
      } else {
        location.hash = destino;
      }
    }, 220);
  });

  /* "Pular para o conteúdo": sem mudar o endereço, que aqui é a página aberta */
  document.querySelector('.pular').addEventListener('click', (evento) => {
    evento.preventDefault();
    main.focus();
  });

  /* tocar de novo no link da parte já aberta: o endereço não muda, então rola aqui */
  main.addEventListener('click', (evento) => {
    const link = evento.target.closest('.indice a');
    if (link && link.getAttribute('href') === location.hash) irParaParte();
  });

  /* a tecla / abre a busca */
  document.addEventListener('keydown', (evento) => {
    if (evento.key !== '/' || evento.ctrlKey || evento.metaKey || evento.altKey || evento.target.closest?.('input, textarea')) return;
    evento.preventDefault();
    campoBusca.focus();
  });

  /* qualquer botão com data-falar lê o texto em voz alta; data-falar-tudo lê (ou para) a conversa */
  document.addEventListener('click', (evento) => {
    const tudo = evento.target.closest('[data-falar-tudo]');
    if (tudo) {
      if (speechSynthesis.speaking) speechSynthesis.cancel();
      else falar(...[...tudo.closest('.dialogo').querySelectorAll('[data-falar]')].map((b) => b.dataset.falar));
      return;
    }
    const botao = evento.target.closest('[data-falar]');
    if (!botao) return;
    evento.preventDefault();
    evento.stopPropagation();
    falar(botao.dataset.falar);
  });

  /* o curso aberto dá o nome, o ícone e as cores do site */
  if (!location.hash) history.replaceState(null, '', CURSO.raiz + '/');
  try {
    localStorage.setItem('ie-curso', CURSO.id);
  } catch (e) {
    /* sem armazenamento: na próxima visita abre o curso padrão */
  }
  document.documentElement.dataset.curso = CURSO.id;
  document.querySelector('.marca').href = CURSO.raiz + '/';
  document.querySelector('.marca img').src = CURSO.icone;
  document.querySelector('.marca span').textContent = CURSO.nome;
  document.querySelector('link[rel="icon"]').href = CURSO.icone;
  rotear();
  irParaParte();

  /* salva o site no aparelho para funcionar offline (só quando publicado em http/https) */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
