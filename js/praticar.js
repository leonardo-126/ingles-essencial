/*
 * Praticar: flashcards e quiz.
 * Os baralhos são montados sozinhos a partir das tabelas que têm a opção "cartoes"
 * (veja js/base.js). Para criar um baralho novo, basta pôr essa opção numa tabela.
 */
window.Praticar = (function () {
  'use strict';

  const paraId = (texto) =>
    texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* ------------------------------------------------------------------ baralhos */
  const baralhos = [];
  const porId = {};
  for (const s of GUIA.secoes.slice().sort((a, b) => a.numero - b.numero)) {
    for (const b of s.blocos) {
      if (b.tipo !== 'tabela' || !b.cartoes) continue;
      const nome = b.cartoes.baralho || b.titulo || s.titulo;
      const id = paraId(nome);
      if (!porId[id]) {
        porId[id] = { id, nome, secao: s, pergunta: b.cartoes.pergunta || 'O que significa', cartoes: [] };
        baralhos.push(porId[id]);
      }
      const { frente, verso } = b.cartoes;
      const usadas = new Set([frente, ...verso]);
      for (const linha of b.linhas) {
        const celulas = celulasDaLinha(b, linha);
        let exemplo = null;
        const extras = [];
        celulas.forEach((c, i) => {
          if (usadas.has(i) || !c.texto || c.texto === '—') return;
          if (c.traducao && !exemplo) exemplo = { en: c.texto, pt: c.traducao };
          else extras.push({ rotulo: b.colunas[i], texto: c.texto, ingles: c.ingles });
        });
        porId[id].cartoes.push({
          frente: celulas[frente].texto,
          frenteIngles: celulas[frente].ingles,
          verso: verso.map((i) => celulas[i].texto).join(' · '),
          exemplo,
          extras,
        });
      }
    }
  }

  /* ------------------------------------------------------------------ o que a pessoa já sabe */
  function lerSabidos() {
    try {
      return JSON.parse(localStorage.getItem(CURSO.chave('sei'))) || {};
    } catch (e) {
      return {};
    }
  }
  let sabidos = lerSabidos();
  const sabidosDe = (baralho) => new Set(sabidos[baralho.id] || []);
  function marcar(baralho, cartao, sabe) {
    const conjunto = sabidosDe(baralho);
    if (sabe) conjunto.add(cartao.frente);
    else conjunto.delete(cartao.frente);
    sabidos[baralho.id] = [...conjunto];
    try {
      localStorage.setItem(CURSO.chave('sei'), JSON.stringify(sabidos));
    } catch (e) {
      /* sem armazenamento: segue sem salvar */
    }
  }

  const embaralhar = (lista) => {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  /* ------------------------------------------------------------------ páginas */
  let u = null; // utilidades vindas do app (formatar, escapar, botaoOuvir, falar)
  let flash = null; // sessão de flashcards em andamento
  let quiz = null; // quiz em andamento

  function cabecalho(baralho, modo) {
    const aba = (m, rotulo) =>
      `<a href="${CURSO.raiz}/praticar/${baralho.id}/${m}"${m === modo ? ' aria-current="page"' : ''}>${rotulo}</a>`;
    return `<p><a href="${CURSO.raiz}/praticar">← Todos os baralhos</a></p>
      <h1>${u.escapar(baralho.nome)}</h1>
      <p class="suave">Capítulo ${baralho.secao.numero}: <a href="${CURSO.raiz}/secao/${baralho.secao.id}">${u.escapar(baralho.secao.titulo)}</a></p>
      <nav class="abas" aria-label="Modo de estudo">${aba('cartoes', 'Flashcards')}${aba('quiz', 'Quiz')}</nav>`;
  }

  function paginaLista(main, idSecao) {
    const secao = idSecao && GUIA.secoes.find((s) => s.id === idSecao);
    const lista = secao ? baralhos.filter((b) => b.secao.id === idSecao) : baralhos;
    main.innerHTML = `
      ${secao ? `<p><a href="${CURSO.raiz}/praticar">← Todos os baralhos</a></p>` : ''}
      <h1>${secao ? 'Praticar: ' + u.escapar(secao.titulo) : 'Praticar'}</h1>
      <p class="intro">Escolha um baralho. Nos <strong>flashcards</strong> você vira o cartão e diz se já sabe;
      no <strong>quiz</strong> responde 10 perguntas de múltipla escolha. Seu progresso fica salvo neste aparelho.</p>
      <div class="baralhos">
        ${lista
          .map((b) => {
            const sei = sabidosDe(b).size;
            const pct = Math.round((sei / b.cartoes.length) * 100);
            return `<section class="caixa baralho">
              <h3>${u.escapar(b.nome)}</h3>
              <span class="suave">${b.cartoes.length} cartões · capítulo ${b.secao.numero}</span>
              <div class="barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
              <span class="suave">${sei} de ${b.cartoes.length} já sei</span>
              <div class="acoes">
                <a class="botao" href="${CURSO.raiz}/praticar/${b.id}/cartoes">Flashcards</a>
                <a class="botao secundario" href="${CURSO.raiz}/praticar/${b.id}/quiz">Quiz</a>
              </div>
            </section>`;
          })
          .join('')}
      </div>`;
  }

  /* --------------------------------------------- flashcards */
  function novaSessao(baralho, opcoes) {
    const sei = sabidosDe(baralho);
    const indices = baralho.cartoes.map((_, i) => i).filter((i) => !opcoes.soPendentes || !sei.has(baralho.cartoes[i].frente));
    return { id: baralho.id, ordem: embaralhar(indices), pos: 0, virado: false, ...opcoes };
  }

  function paginaFlash(main, baralho) {
    if (!flash || flash.id !== baralho.id) flash = novaSessao(baralho, { soPendentes: true, inverter: false });
    const sei = sabidosDe(baralho).size;
    const total = baralho.cartoes.length;
    let corpo;

    if (!flash.ordem.length) {
      corpo = `<div class="caixa placar"><p class="nota-final">🎉</p>
        <p>Você já sabe todos os ${total} cartões deste baralho.</p>
        <p class="acoes" style="justify-content:center">
          <button class="botao" data-acao="revisar">Revisar todos</button>
          <a class="botao secundario" href="${CURSO.raiz}/praticar/${baralho.id}/quiz">Fazer o quiz</a></p></div>`;
    } else if (flash.pos >= flash.ordem.length) {
      corpo = `<div class="caixa placar"><p class="nota-final">${sei} / ${total}</p>
        <p>Fim da rodada! Esses são os cartões que você já sabe neste baralho.</p>
        <p class="acoes" style="justify-content:center">
          <button class="botao" data-acao="recomecar">Nova rodada</button>
          <a class="botao secundario" href="${CURSO.raiz}/praticar/${baralho.id}/quiz">Fazer o quiz</a></p></div>`;
    } else {
      const cartao = baralho.cartoes[flash.ordem[flash.pos]];
      const ladoIngles = `<div><span class="grande">${u.formatar(cartao.frente)}</span>${cartao.frenteIngles ? u.botaoOuvir(cartao.frente) : ''}</div>`;
      const ladoPortugues = `<div><span class="grande">${u.formatar(cartao.verso)}</span></div>`;
      const detalhes =
        (cartao.exemplo
          ? `<p class="exemplo"><em>${u.formatar(cartao.exemplo.en)}</em>${u.botaoOuvir(cartao.exemplo.en)}<span class="trad">${u.formatar(cartao.exemplo.pt)}</span></p>`
          : '') +
        cartao.extras.map((e) => `<p class="extra"><strong>${u.escapar(e.rotulo)}:</strong> ${u.formatar(e.texto)}</p>`).join('');
      const frente = flash.inverter ? ladoPortugues : ladoIngles;
      const verso = (flash.inverter ? ladoIngles : ladoPortugues) + detalhes;

      corpo = `
        <p class="contador">Cartão ${flash.pos + 1} de ${flash.ordem.length} · ${sei} de ${total} já sei</p>
        <div class="cartao${flash.virado ? ' virado' : ''}" tabindex="0" role="button" aria-label="Cartão. Toque ou aperte espaço para virar.">
          <div class="cartao-interno">
            <div class="face frente">${frente}<span class="dica-virar">Toque para ver a resposta</span></div>
            <div class="face verso">${verso}</div>
          </div>
        </div>
        <div class="flash-acoes">
          <button class="botao nao-sei" type="button" data-acao="nao-sei">✗ Ainda não sei</button>
          <button class="botao sei" type="button" data-acao="sei">✓ Já sei</button>
        </div>`;
    }

    main.innerHTML = `${cabecalho(baralho, 'cartoes')}
      <div class="flash">
        ${corpo}
        <div class="flash-opcoes">
          <label><input type="checkbox" data-opcao="pendentes"${flash.soPendentes ? ' checked' : ''}> Só os que ainda não sei</label>
          <button class="botao secundario" type="button" data-acao="inverter">${flash.inverter ? `Mostrar ${CURSO.idioma} primeiro` : 'Mostrar português primeiro'}</button>
          <button class="botao secundario" type="button" data-acao="embaralhar">Embaralhar</button>
        </div>
        <p class="contador">Atalhos: espaço vira · → já sei · ← ainda não sei</p>
      </div>`;

    const redesenhar = () => paginaFlash(main, baralho);
    const responder = (sabe) => {
      const cartao = baralho.cartoes[flash.ordem[flash.pos]];
      if (!cartao) return;
      marcar(baralho, cartao, sabe);
      flash.pos++;
      flash.virado = false;
      redesenhar();
    };
    const cartaoEl = main.querySelector('.cartao');
    if (cartaoEl) {
      cartaoEl.addEventListener('click', () => {
        flash.virado = !flash.virado;
        cartaoEl.classList.toggle('virado', flash.virado);
      });
    }
    main.querySelector('.flash').addEventListener('click', (evento) => {
      const acao = evento.target.closest('[data-acao]')?.dataset.acao;
      if (acao === 'sei') responder(true);
      else if (acao === 'nao-sei') responder(false);
      else if (acao === 'inverter') {
        flash.inverter = !flash.inverter;
        flash.virado = false;
        redesenhar();
      } else if (acao === 'embaralhar' || acao === 'recomecar') {
        flash = novaSessao(baralho, { soPendentes: flash.soPendentes, inverter: flash.inverter });
        redesenhar();
      } else if (acao === 'revisar') {
        flash = novaSessao(baralho, { soPendentes: false, inverter: flash.inverter });
        redesenhar();
      }
    });
    main.querySelector('[data-opcao="pendentes"]').addEventListener('change', (evento) => {
      flash = novaSessao(baralho, { soPendentes: evento.target.checked, inverter: flash.inverter });
      redesenhar();
    });
    teclas = (evento) => {
      if (evento.target instanceof Element && evento.target.closest('input, textarea, button, a')) return;
      if (evento.key === ' ' || evento.key === 'Enter') {
        if (!cartaoEl) return;
        evento.preventDefault();
        cartaoEl.click();
      } else if (evento.key === 'ArrowRight') responder(true);
      else if (evento.key === 'ArrowLeft') responder(false);
    };
  }

  /* --------------------------------------------- quiz */
  function novoQuiz(baralho, inverter) {
    const campo = inverter ? 'frente' : 'verso';
    const perguntas = embaralhar(baralho.cartoes)
      .slice(0, Math.min(10, baralho.cartoes.length))
      .map((cartao) => {
        const certa = cartao[campo];
        // tira das opções erradas os cartões com o mesmo sentido (ex.: also / too = "também"),
        // para o quiz não marcar como errada uma opção que também está certa
        const termos = (t) =>
          t.replace(/\([^)]*\)/g, '').split(/[,/·;]/).map((s) => s.trim().toLowerCase()).filter(Boolean);
        const daCerta = new Set(termos(cartao.verso));
        const outras = embaralhar([
          ...new Set(
            baralho.cartoes
              .filter((c) => c.frente !== cartao.frente && !termos(c.verso).some((t) => daCerta.has(t)))
              .map((c) => c[campo])
              .filter((t) => t !== certa)
          ),
        ]).slice(0, 3);
        return { cartao, certa, opcoes: embaralhar([certa, ...outras]) };
      });
    return { id: baralho.id, inverter, perguntas, pos: 0, acertos: 0, resposta: null, erros: [] };
  }

  function paginaQuiz(main, baralho) {
    if (!quiz || quiz.id !== baralho.id) quiz = novoQuiz(baralho, false);
    let corpo;

    if (quiz.pos >= quiz.perguntas.length) {
      const total = quiz.perguntas.length;
      const pct = Math.round((quiz.acertos / total) * 100);
      corpo = `<div class="caixa placar">
          <p class="nota-final">${quiz.acertos} / ${total}</p>
          <p>${pct === 100 ? 'Perfeito! 🎉' : pct >= 70 ? 'Muito bem!' : 'Continue praticando: revise os cartões abaixo.'}</p>
          ${
            quiz.erros.length
              ? `<ul class="lista" style="text-align:left">${quiz.erros
                  .map((p) => `<li><strong>${u.formatar(quiz.inverter ? p.cartao.verso : p.cartao.frente)}</strong> → ${u.formatar(p.certa)}</li>`)
                  .join('')}</ul>`
              : ''
          }
          <p class="acoes" style="justify-content:center">
            <button class="botao" type="button" data-acao="refazer">Novo quiz</button>
            <a class="botao secundario" href="${CURSO.raiz}/praticar/${baralho.id}/cartoes">Estudar com flashcards</a>
          </p>
        </div>`;
    } else {
      const p = quiz.perguntas[quiz.pos];
      const enunciado = quiz.inverter
        ? `Como se diz em ${CURSO.idioma}: <span class="grande">${u.formatar(p.cartao.verso)}</span>`
        : `${u.escapar(baralho.pergunta)}: <span class="grande">${u.formatar(p.cartao.frente)}${p.cartao.frenteIngles ? u.botaoOuvir(p.cartao.frente) : ''}</span>`;
      corpo = `
        <p class="contador">Pergunta ${quiz.pos + 1} de ${quiz.perguntas.length} · ${quiz.acertos} acerto(s)</p>
        <p class="pergunta">${enunciado}</p>
        <div class="opcoes">
          ${p.opcoes
            .map((opcao, i) => {
              let classe = 'opcao';
              if (quiz.resposta !== null) {
                if (opcao === p.certa) classe += ' correta';
                else if (i === quiz.resposta) classe += ' errada';
              }
              return `<button type="button" class="${classe}" data-opcao="${i}"${quiz.resposta !== null ? ' disabled' : ''}>${u.formatar(opcao)}</button>`;
            })
            .join('')}
        </div>
        ${quiz.resposta !== null ? `<p class="acoes"><button class="botao" type="button" data-acao="proxima">${quiz.pos + 1 < quiz.perguntas.length ? 'Próxima →' : 'Ver resultado'}</button></p>` : ''}`;
    }

    main.innerHTML = `${cabecalho(baralho, 'quiz')}
      <div class="quiz">
        ${corpo}
        <div class="flash-opcoes">
          <button class="botao secundario" type="button" data-acao="inverter">${quiz.inverter ? `Perguntar em ${CURSO.idioma}` : 'Perguntar em português'}</button>
        </div>
      </div>`;

    const redesenhar = () => paginaQuiz(main, baralho);
    main.querySelector('.quiz').addEventListener('click', (evento) => {
      const opcao = evento.target.closest('[data-opcao]');
      if (opcao && quiz.resposta === null) {
        const p = quiz.perguntas[quiz.pos];
        quiz.resposta = Number(opcao.dataset.opcao);
        if (p.opcoes[quiz.resposta] === p.certa) quiz.acertos++;
        else quiz.erros.push(p);
        if (!quiz.inverter && p.cartao.frenteIngles) u.falar(p.cartao.frente);
        redesenhar();
        main.querySelector('[data-acao="proxima"]')?.focus();
        return;
      }
      const acao = evento.target.closest('[data-acao]')?.dataset.acao;
      if (acao === 'proxima') {
        quiz.pos++;
        quiz.resposta = null;
        redesenhar();
      } else if (acao === 'refazer') {
        quiz = novoQuiz(baralho, quiz.inverter);
        redesenhar();
      } else if (acao === 'inverter') {
        quiz = novoQuiz(baralho, !quiz.inverter);
        redesenhar();
      }
    });
    teclas = (evento) => {
      if (quiz.resposta === null && /^[1-4]$/.test(evento.key)) main.querySelector(`[data-opcao="${Number(evento.key) - 1}"]`)?.click();
      else if (quiz.resposta !== null && evento.key === 'Enter') main.querySelector('[data-acao="proxima"]')?.click();
    };
  }

  /* um único ouvinte de teclado, que muda conforme a página aberta */
  let teclas = null;
  document.addEventListener('keydown', (evento) => {
    if (teclas && location.hash.startsWith(CURSO.raiz + '/praticar/')) teclas(evento);
  });

  return {
    baralhos,

    baralhosDaSecao(idSecao) {
      return baralhos.filter((b) => b.secao.id === idSecao);
    },

    zerar() {
      sabidos = {};
      flash = null;
      quiz = null;
      try {
        localStorage.removeItem(CURSO.chave('sei'));
      } catch (e) {
        /* nada a fazer */
      }
    },

    renderizar(main, partes, utilidades) {
      u = utilidades;
      teclas = null;
      if (partes[0] === 'capitulo') return paginaLista(main, partes[1]);
      const baralho = porId[partes[0]];
      if (!baralho) return paginaLista(main);
      if (partes[1] === 'quiz') return paginaQuiz(main, baralho);
      return paginaFlash(main, baralho);
    },
  };
})();
