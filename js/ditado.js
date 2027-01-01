/*
 * Ditado (página #/ditado ou #/ditado/<capítulo>): ouvir uma frase e escrever.
 * As frases saem sozinhas do conteúdo: exemplos, diálogos, tempos verbais e exemplos das tabelas.
 */
window.Ditado = (function () {
  'use strict';

  const POR_RODADA = 10;
  const MINIMO = 5; // capítulo com menos frases que isso não ganha ditado próprio

  /* ------------------------------------------------------------------ frases */
  /* só frases completas e curtas, sem alternativas, explicações ou números (que têm mais de uma escrita) */
  function serve(texto) {
    const total = palavras(texto).length;
    return total >= 3 && total <= 12 && /[.!?]$/.test(texto) && !/[~()/→…_+=\d]|\.\.\./.test(texto);
  }

  /* "I’m fine, thanks!" → ["I'm", "fine", "thanks"] */
  function palavras(texto) {
    return texto.normalize('NFC').replace(/[’‘`´]/g, "'").match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu) || [];
  }

  function frasesDoBloco(b) {
    if (b.tipo === 'exemplos') return b.itens;
    if (b.tipo === 'dialogo') return b.falas.map((fala) => fala.slice(1));
    if (b.tipo === 'tempo') return [b.exemplo];
    if (b.tipo === 'tabela' && b.estilo !== 'erros') {
      return b.linhas.flatMap((linha) =>
        celulasDaLinha(b, linha).filter((c) => c.ingles && c.traducao).map((c) => [c.texto, c.traducao])
      );
    }
    return [];
  }

  const frases = [];
  const vistas = new Set();
  for (const s of GUIA.secoes.slice().sort((a, b) => a.numero - b.numero)) {
    for (const [original, traducao] of s.blocos.flatMap(frasesDoBloco)) {
      const texto = original.replace(/\*/g, '');
      if (!traducao || vistas.has(texto) || !serve(texto)) continue;
      vistas.add(texto);
      frases.push({ secao: s, texto, traducao });
    }
  }
  const daSecao = (id) => frases.filter((f) => f.secao.id === id);
  const tem = (id) => daSecao(id).length >= MINIMO;

  /* ------------------------------------------------------------------ correção
   * Acha a maior sequência de palavras em comum: assim, uma palavra esquecida no começo
   * não faz todas as seguintes contarem como erradas.
   */
  function corrigir(certo, digitado) {
    const a = palavras(certo);
    const b = palavras(digitado);
    const igual = (i, j) => Exercicios.semAcento(a[i]) === Exercicios.semAcento(b[j]);
    const comum = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) {
      for (let j = b.length - 1; j >= 0; j--) {
        comum[i][j] = igual(i, j) ? comum[i + 1][j + 1] + 1 : Math.max(comum[i + 1][j], comum[i][j + 1]);
      }
    }
    const esperadas = a.map((texto) => ({ texto, ok: false }));
    const digitadas = b.map((texto) => ({ texto, ok: false }));
    let acento = false;
    for (let i = 0, j = 0; i < a.length && j < b.length; ) {
      if (igual(i, j)) {
        esperadas[i].ok = digitadas[j].ok = true;
        if (a[i].toLowerCase() !== b[j].toLowerCase()) acento = true;
        i++;
        j++;
      } else if (comum[i + 1][j] >= comum[i][j + 1]) i++;
      else j++;
    }
    return { esperadas, digitadas, acento, certa: [...esperadas, ...digitadas].every((p) => p.ok) };
  }

  /* ------------------------------------------------------------------ página */
  let rodada = null;

  function novaRodada(id, lista) {
    const sorteio = lista.slice();
    for (let i = sorteio.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [sorteio[i], sorteio[j]] = [sorteio[j], sorteio[i]];
    }
    return { id, frases: sorteio.slice(0, POR_RODADA), pos: 0, acertos: 0, erros: [], digitado: '', correcao: null, dica: false };
  }

  function correcaoHtml(frase, u) {
    const { esperadas, digitadas, acento, certa } = rodada.correcao;
    const marcar = (lista, abre, fecha) => lista.map((p) => (p.ok ? u.escapar(p.texto) : abre + u.escapar(p.texto) + fecha)).join(' ');
    return `<div class="caixa ditado-correcao" role="status">
      <p class="feedback ${certa ? 'ok' : 'nao'}">${certa ? `✓ Certo!${acento ? ' Mas atenção aos acentos.' : ''}` : '✗ Quase! Compare as duas frases.'}</p>
      <p class="frase"><span lang="${CURSO.id}">${u.escapar(frase.texto)}</span>${u.botaoOuvir(frase.texto)}<span class="trad">${u.formatar(frase.traducao)}</span></p>
      ${
        certa
          ? ''
          : `<p><span class="suave">Você escreveu:</span> <span lang="${CURSO.id}">${marcar(digitadas, '<s class="errado">', '</s>')}</span></p>
            <p><span class="suave">O certo:</span> <span lang="${CURSO.id}">${marcar(esperadas, '<mark>', '</mark>')}</span></p>`
      }
      <p class="suave">Do capítulo <a href="${CURSO.raiz}/secao/${frase.secao.id}">${u.escapar(frase.secao.titulo)}</a>.</p>
    </div>`;
  }

  function renderizar(main, idSecao, u) {
    const id = idSecao && tem(idSecao) ? idSecao : '';
    const lista = id ? daSecao(id) : frases;
    const topo = `<h1>Ditado</h1>
      <p class="intro">Ouça a frase em ${CURSO.idioma} e escreva o que entendeu. Maiúsculas e pontuação não contam.</p>`;
    if (!u.temVoz) {
      main.innerHTML = `${topo}<p class="caixa">Este navegador não tem leitura em voz alta, e o ditado depende dela. Tente no Chrome, no Edge ou no Safari.</p>`;
      return;
    }
    if (!rodada || rodada.id !== id) rodada = novaRodada(id, lista);
    const frase = rodada.frases[rodada.pos];
    const total = rodada.frases.length;
    let corpo;

    if (!frase) {
      corpo = `<div class="caixa placar">
        <p class="nota-final">${rodada.acertos} / ${total}</p>
        <p>${rodada.acertos === total ? 'Perfeito! 🎉' : 'Ouça de novo as frases que escaparam:'}</p>
        ${
          rodada.erros.length
            ? `<ul class="exemplos" style="text-align:left">${rodada.erros
                .map((f) => `<li><span class="en" lang="${CURSO.id}">${u.escapar(f.texto)}</span>${u.botaoOuvir(f.texto)}<span class="trad">${u.formatar(f.traducao)}</span></li>`)
                .join('')}</ul>`
            : ''
        }
        <p class="acoes" style="justify-content:center">
          ${rodada.erros.length ? '<button class="botao" type="button" data-acao="erros">Repetir as que errei</button>' : ''}
          <button class="botao${rodada.erros.length ? ' secundario' : ''}" type="button" data-acao="nova">Nova rodada</button>
        </p></div>`;
    } else {
      corpo = `<p class="contador">Frase ${rodada.pos + 1} de ${total} · ${rodada.acertos} acerto(s)</p>
        <p class="acoes ditado-ouvir">
          <button class="botao" type="button" data-acao="ouvir">🔊 Ouvir</button>
          <button class="botao secundario" type="button" data-acao="devagar">🐢 Devagar</button>
        </p>
        <form novalidate>
          <input class="ditado-campo" type="text" lang="${CURSO.id}" aria-label="Escreva a frase que você ouviu" placeholder="Escreva o que você ouviu…"
            autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${u.escapar(rodada.digitado)}"${rodada.correcao ? ' disabled' : ''}>
          ${rodada.dica && !rodada.correcao ? `<p class="suave">Tradução: ${u.formatar(frase.traducao)}</p>` : ''}
          ${
            rodada.correcao
              ? correcaoHtml(frase, u) +
                `<p class="acoes"><button class="botao" type="button" data-acao="proxima">${rodada.pos + 1 < total ? 'Próxima →' : 'Ver resultado'}</button></p>`
              : `<p class="acoes"><button class="botao" type="submit">Corrigir</button>
                  ${rodada.dica ? '' : '<button class="botao secundario" type="button" data-acao="dica">Ver a tradução</button>'}</p>`
          }
        </form>
        <p class="suave ditado-ajuda">Não saiu som? Confira o volume e se o aparelho tem uma voz em ${CURSO.idioma} instalada.</p>`;
    }

    main.innerHTML = `${topo}
      <p><label>Frases de
        <select class="ditado-capitulo">
          <option value="">Todos os capítulos</option>
          ${GUIA.secoes
            .filter((s) => tem(s.id))
            .sort((a, b) => a.numero - b.numero)
            .map((s) => `<option value="${s.id}"${s.id === id ? ' selected' : ''}>${s.numero}. ${u.escapar(s.titulo)}</option>`)
            .join('')}
        </select></label></p>
      <div class="ditado">${corpo}</div>`;

    const campo = main.querySelector('.ditado-campo');
    const redesenhar = () => renderizar(main, idSecao, u);
    /* começa uma frase nova já tocando: o clique da pessoa libera o som no navegador */
    const seguir = () => {
      redesenhar();
      const atual = rodada.frases[rodada.pos];
      if (atual) {
        u.falar(atual.texto);
        main.querySelector('.ditado-campo').focus();
      } else u.falar();
    };

    main.querySelector('.ditado-capitulo').addEventListener('change', (evento) => {
      location.hash = `${CURSO.raiz}/ditado${evento.target.value ? '/' + evento.target.value : ''}`;
    });
    campo?.addEventListener('input', () => {
      rodada.digitado = campo.value;
    });
    main.querySelector('.ditado form')?.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (rodada.correcao) return;
      if (!palavras(campo.value).length) return campo.focus();
      rodada.correcao = corrigir(frase.texto, campo.value);
      Atividade.registrar();
      if (rodada.correcao.certa) rodada.acertos++;
      else rodada.erros.push(frase);
      redesenhar();
      main.querySelector('[data-acao="proxima"]').focus();
    });
    main.querySelector('.ditado').addEventListener('click', (evento) => {
      const acao = evento.target.closest('[data-acao]')?.dataset.acao;
      if (acao === 'ouvir' || acao === 'devagar') {
        if (acao === 'ouvir') u.falar(frase.texto);
        else u.falarDevagar(frase.texto);
        if (!rodada.correcao) campo.focus();
      } else if (acao === 'dica') {
        rodada.dica = true;
        redesenhar();
        main.querySelector('.ditado-campo').focus();
      } else if (acao === 'proxima') {
        Object.assign(rodada, { pos: rodada.pos + 1, digitado: '', correcao: null, dica: false });
        seguir();
      } else if (acao === 'nova' || acao === 'erros') {
        rodada = novaRodada(id, acao === 'erros' ? rodada.erros : lista);
        seguir();
      }
    });
  }

  return { renderizar, tem, corrigir, frases };
})();
