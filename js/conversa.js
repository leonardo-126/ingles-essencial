/*
 * Conversa (página #/conversa ou #/conversa/<diálogo>/<número do personagem>).
 * A pessoa faz um dos papéis de um diálogo do guia e o site faz o outro: lê as falas dele em voz alta
 * e, na vez da pessoa, mostra o que dizer em português e três respostas. Dá para tocar na resposta
 * ou, se o navegador reconhecer voz, falar. Todo bloco dialogo(...) entra sozinho.
 */
window.Conversa = (function () {
  'use strict';

  const dialogos = [];
  for (const s of GUIA.secoes.slice().sort((a, b) => a.numero - b.numero)) {
    for (const bloco of s.blocos.filter((b) => b.tipo === 'dialogo')) {
      const titulo = bloco.titulo.replace(/^\d+\.\d+\s+/, '');
      const falas = bloco.falas.map(([quem, texto, traducao]) => ({ quem, texto, traducao }));
      dialogos.push({ id: paraId(titulo), titulo, bloco, falas, papeis: [...new Set(falas.map((f) => f.quem))] });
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

  const endereco = (dialogo, papel) => `${CURSO.raiz}/conversa/${dialogo.id}/${papel}`;
  const doBloco = (bloco) => dialogos.find((d) => d.bloco === bloco);

  /* ------------------------------------------------------------------ papéis já feitos: ["no-cafe/1", …] */
  function lerFeitas() {
    try {
      const salvas = JSON.parse(localStorage.getItem(CURSO.chave('conversas')));
      return new Set(Array.isArray(salvas) ? salvas : []);
    } catch (e) {
      return new Set();
    }
  }
  const feitas = lerFeitas();
  function guardarFeitas() {
    try {
      localStorage.setItem(CURSO.chave('conversas'), JSON.stringify([...feitas]));
    } catch (e) {
      /* sem armazenamento: vale só nesta visita */
    }
  }

  /* ------------------------------------------------------------------ andamento */
  let cena = null;

  function novaCena(dialogo, papel) {
    cena = { dialogo, papel, quem: dialogo.papeis[papel], pos: 0, acertos: 0 };
    return avancar();
  }

  /* passa pelas falas do outro até a vez da pessoa; devolve os textos para ler em voz alta */
  function avancar() {
    const { falas } = cena.dialogo;
    const ouvir = [];
    while (cena.pos < falas.length && falas[cena.pos].quem !== cena.quem) ouvir.push(falas[cena.pos++].texto);
    Object.assign(cena, { opcoes: [], erradas: new Set(), aviso: '' });
    const fala = falas[cena.pos];
    if (fala) {
      // as erradas são outras falas do mesmo personagem; faltando, entram as do outro
      const outras = embaralhar(falas.filter((f) => f.texto !== fala.texto)).sort((a, b) => (b.quem === cena.quem) - (a.quem === cena.quem));
      const textos = [...new Set(outras.map((f) => f.texto))].slice(0, 2);
      cena.opcoes = embaralhar([fala.texto, ...textos]);
    } else {
      feitas.add(`${cena.dialogo.id}/${cena.papel}`);
      guardarFeitas();
    }
    return ouvir;
  }

  /* ------------------------------------------------------------------ páginas */
  function paginaLista(main, u) {
    main.innerHTML = `
      <h1>Conversa</h1>
      <p class="intro">Escolha quem você quer ser. O site faz o outro papel e espera a sua resposta${Treino.temMicrofone ? ', tocando ou falando' : ''}.</p>
      <div class="baralhos">
        ${dialogos
          .map(
            (d) => `<section class="caixa baralho">
              <h3>${u.escapar(d.titulo)}</h3>
              <span class="suave">${u.formatar(d.bloco.contexto)}</span>
              <div class="acoes">${d.papeis
                .map((quem, i) => `<a class="botao secundario" href="${endereco(d, i)}">${feitas.has(`${d.id}/${i}`) ? '✓ ' : ''}Ser ${u.escapar(quem)}</a>`)
                .join('')}</div>
            </section>`
          )
          .join('')}
      </div>`;
  }

  function balao(fala, u) {
    return `<li class="${fala.quem === cena.quem ? 'eu' : ''}"><strong class="quem">${u.escapar(fala.quem)}</strong>
      <span class="en" lang="${CURSO.id}">${u.formatar(fala.texto)}</span>${u.botaoOuvir(fala.texto)}<span class="trad">${u.formatar(fala.traducao)}</span></li>`;
  }

  function vezHtml(fala, u) {
    const ouvindo = Treino.ouvindo();
    return `<section class="caixa vez">
      <p class="pergunta">Sua vez, ${u.escapar(cena.quem)}. Diga: <span class="grande">${u.formatar(fala.traducao)}</span></p>
      <div class="opcoes" lang="${CURSO.id}">
        ${cena.opcoes
          .map((texto, i) => `<button type="button" class="opcao${cena.erradas.has(i) ? ' errada' : ''}" data-opcao="${i}"${cena.erradas.has(i) ? ' disabled' : ''}>${u.formatar(texto)}</button>`)
          .join('')}
      </div>
      ${
        Treino.temMicrofone
          ? `<p class="acoes"><button class="botao${ouvindo ? ' gravando' : ''}" type="button" data-acao="falar" aria-pressed="${ouvindo}">${
              ouvindo ? '⏹ Ouvindo… toque para parar' : '🎤 Responder falando'
            }</button></p>`
          : ''
      }
      <p class="aviso-ex" role="status">${u.escapar(cena.aviso)}</p>
    </section>`;
  }

  function fimHtml() {
    const { dialogo, papel, quem, acertos } = cena;
    const total = dialogo.falas.filter((f) => f.quem === quem).length;
    const outro = (papel + 1) % dialogo.papeis.length;
    return `<div class="caixa placar">
      <p class="nota-final">${acertos} / ${total}</p>
      <p>${acertos === total ? 'Conversa perfeita! 🎉' : 'Conversa concluída! Estas foram as respostas certas de primeira.'}</p>
      <p class="acoes" style="justify-content:center">
        ${outro !== papel ? `<a class="botao" href="${endereco(dialogo, outro)}">Trocar de papel</a>` : ''}
        <button class="botao secundario" type="button" data-acao="repetir">Repetir</button>
        <a class="botao secundario" href="${CURSO.raiz}/conversa">Outra conversa</a>
      </p></div>`;
  }

  function renderizar(main, partes, u) {
    const dialogo = dialogos.find((d) => d.id === partes[0]);
    const papel = Number(partes[1] || 0);
    if (!dialogo || !dialogo.papeis[papel]) return paginaLista(main, u);

    // voltar a uma conversa no meio continua de onde parou; terminada, recomeça
    if (!cena || cena.dialogo !== dialogo || cena.papel !== papel || cena.pos >= dialogo.falas.length) u.falar(...novaCena(dialogo, papel));
    desenhar(main, u);
  }

  function desenhar(main, u) {
    const { dialogo } = cena;
    const fala = dialogo.falas[cena.pos];
    main.innerHTML = `
      <p><a href="${CURSO.raiz}/conversa">← Todas as conversas</a></p>
      <h1>${u.escapar(dialogo.titulo)}</h1>
      <p class="intro">${u.formatar(dialogo.bloco.contexto)}</p>
      <div class="conversa">
        <ol class="baloes" aria-live="polite">${dialogo.falas.slice(0, cena.pos).map((f) => balao(f, u)).join('')}</ol>
        ${fala ? vezHtml(fala, u) : fimHtml()}
      </div>`;

    const seguir = (...seletores) => {
      desenhar(main, u);
      main.querySelector('.vez, .placar').scrollIntoView({ block: 'nearest' });
      for (const seletor of seletores) {
        const alvo = main.querySelector(seletor);
        if (alvo) return alvo.focus({ preventScroll: true });
      }
    };
    const LIVRE = '.opcao:not(:disabled)';
    const PROXIMO = [LIVRE, '.placar .botao'];

    /* resposta certa: repete em voz alta só se a pessoa tocou, e segue com a fala do outro */
    const acertou = (falou) => {
      if (!cena.erradas.size) cena.acertos++;
      Atividade.registrar();
      cena.pos++;
      const ouvir = avancar();
      u.falar(...(falou ? [] : [fala.texto]), ...ouvir);
      seguir(...PROXIMO);
    };

    main.querySelector('.conversa').addEventListener('click', (evento) => {
      const botao = evento.target.closest('button');
      if (!botao) return;
      const { opcao, acao } = botao.dataset;
      if (opcao !== undefined) {
        Treino.parar();
        if (cena.opcoes[opcao] === fala.texto) return acertou(false);
        cena.erradas.add(Number(opcao));
        cena.aviso = 'Essa fala diz outra coisa. Tente de novo.';
        seguir(LIVRE);
      } else if (acao === 'falar') {
        if (Treino.ouvindo()) Treino.parar();
        else {
          u.falar(); // cala a voz do site, para o microfone não ouvir a própria página
          cena.aviso = '';
          Treino.escutar(fala, ({ tentativa, aviso }) => {
            if (tentativa?.passou) return acertou(true);
            cena.aviso = aviso || `O navegador entendeu: “${tentativa.transcricao}”. Tente de novo ou toque na resposta.`;
            seguir('[data-acao="falar"]');
          });
        }
        seguir('[data-acao="falar"]');
      } else if (acao === 'repetir') {
        u.falar(...novaCena(dialogo, cena.papel));
        seguir(...PROXIMO);
      } else if (botao.dataset.falar && Treino.ouvindo()) {
        Treino.parar();
        seguir('[data-acao="falar"]');
      }
    });
  }

  return {
    dialogos,
    renderizar,
    enderecoDoBloco: (bloco) => `${CURSO.raiz}/conversa/${doBloco(bloco).id}/${doBloco(bloco).papeis.length - 1}`,
    zerar() {
      cena = null;
      feitas.clear();
      guardarFeitas();
    },
  };
})();
