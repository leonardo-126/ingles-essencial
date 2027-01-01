/*
 * Exercícios de cada capítulo (página #/exercicios/<capítulo>).
 * As questões ficam em exercicios/*.js. Acertando a nota mínima (CONFIG.notaParaConcluir),
 * o capítulo fica marcado como concluído e a melhor nota é guardada no aparelho.
 */
window.Exercicios = (function () {
  'use strict';

  const minimo = () => (window.CONFIG && CONFIG.notaParaConcluir) || 0.7;

  const embaralhar = (lista) => {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  /* compara respostas digitadas sem ligar para maiúsculas, espaços, apóstrofo curvo e ponto final */
  const limpar = (texto) =>
    String(texto || '')
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/^[¿¡]+|[.!?]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  /* tira acentos e trema, mas não o til: em espanhol, "ano" e "año" são palavras diferentes */
  const semAcento = (texto) => limpar(texto).normalize('NFD').replace(/[\u0300-\u0302\u0308]/g, '').normalize('NFC');

  /* a resposta esperada que só difere da digitada por um acento (ou null) */
  function faltouAcento(questao, resposta) {
    if (questao.tipo !== 'completar' || questao.respostas.some((r) => limpar(r) === limpar(resposta))) return null;
    return questao.respostas.find((r) => semAcento(r) === semAcento(resposta)) || null;
  }

  function acertou(questao, resposta) {
    if (resposta === null || resposta === undefined) return false;
    if (questao.tipo === 'escolha') return resposta === 0; // a 1ª opção é sempre a certa
    return questao.respostas.some((r) => semAcento(r) === semAcento(resposta));
  }

  /* ------------------------------------------------------------------ notas salvas */
  function notas() {
    try {
      return JSON.parse(localStorage.getItem(CURSO.chave('notas'))) || {};
    } catch (e) {
      return {};
    }
  }
  function guardarNota(id, acertos, total) {
    const todas = notas();
    if (!todas[id] || acertos > todas[id].acertos) todas[id] = { acertos, total };
    try {
      localStorage.setItem(CURSO.chave('notas'), JSON.stringify(todas));
    } catch (e) {
      /* sem armazenamento: a nota vale só nesta visita */
    }
  }

  /* ------------------------------------------------------------------ página */
  let estado = null;

  function novoEstado(id, lista) {
    return {
      id,
      ordem: lista.map((q) => (q.tipo === 'escolha' ? embaralhar(q.opcoes.map((_, i) => i)) : null)),
      respostas: lista.map(() => null),
      corrigido: false,
      acertos: 0,
    };
  }

  function questaoHtml(q, i, u) {
    const resposta = estado.respostas[i];
    const corrigido = estado.corrigido;
    const certo = corrigido && acertou(q, resposta);
    let corpo;

    if (q.tipo === 'escolha') {
      const opcoes = estado.ordem[i]
        .map((o) => {
          let classe = 'opcao-ex';
          if (corrigido && o === 0) classe += ' correta';
          else if (corrigido && o === resposta) classe += ' marcada-errada';
          return `<label class="${classe}">
            <input type="radio" name="q${i}" value="${o}"${o === resposta ? ' checked' : ''}${corrigido ? ' disabled' : ''}>
            <span>${u.formatar(q.opcoes[o])}</span></label>`;
        })
        .join('');
      corpo = `<p class="enunciado">${u.formatar(q.pergunta)}</p><div class="opcoes-ex">${opcoes}</div>`;
    } else {
      const campo = `<input class="lacuna${corrigido ? (certo ? ' certa' : ' errada') : ''}" name="q${i}" type="text"
        autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
        aria-label="Resposta da questão ${i + 1}" value="${u.escapar(resposta || '')}"${corrigido ? ' disabled' : ''}>`;
      const partes = q.pergunta.split('___');
      corpo = `<p class="enunciado">${partes.length > 1 ? partes.map(u.formatar).join(campo) : u.formatar(q.pergunta) + ' ' + campo}</p>`;
    }

    let retorno = '';
    if (corrigido) {
      const certa = q.tipo === 'escolha' ? q.opcoes[0] : q.respostas[0];
      const acento = certo && faltouAcento(q, resposta);
      retorno = certo
        ? `<p class="feedback ok">✓ Certo! ${acento ? `Mas atenção ao acento: <strong>${u.escapar(acento)}</strong>. ` : ''}${u.formatar(q.explicacao || '')}</p>`
        : `<p class="feedback nao">✗ Resposta certa: <strong>${u.formatar(certa)}</strong>. ${u.formatar(q.explicacao || '')}</p>`;
    }
    const status = corrigido ? (certo ? ' certa' : ' errada') : '';
    return `<fieldset class="questao${status}"><legend class="num">${i + 1}</legend>${corpo}${retorno}</fieldset>`;
  }

  function renderizar(main, secao, proxima, u, aoConcluir) {
    const lista = (GUIA.exercicios && GUIA.exercicios[secao.id]) || [];
    if (!lista.length) {
      main.innerHTML = `<p><a href="${CURSO.raiz}/secao/${secao.id}">← Voltar ao capítulo</a></p><h1>Este capítulo ainda não tem exercícios.</h1>`;
      return;
    }
    if (!estado || estado.id !== secao.id) estado = novoEstado(secao.id, lista);
    const precisa = Math.ceil(lista.length * minimo());
    const melhor = notas()[secao.id];
    const passou = estado.corrigido && estado.acertos >= precisa;

    const resultado = estado.corrigido
      ? `<div class="caixa placar resultado-ex">
          <p class="nota-final">${estado.acertos} / ${lista.length}</p>
          <p>${
            passou
              ? '🎉 <strong>Capítulo concluído!</strong>'
              : `${estado.acertos >= precisa - 2 ? 'Faltou pouco!' : 'Ainda não foi dessa vez.'} Acerte pelo menos ${precisa} para concluir. Veja as explicações abaixo de cada questão, revise o capítulo e tente de novo.`
          }</p>
          <p class="acoes" style="justify-content:center">
            <button class="botao${passou ? ' secundario' : ''}" type="button" data-acao="refazer">Refazer os exercícios</button>
            <a class="botao secundario" href="${CURSO.raiz}/secao/${secao.id}">Rever o capítulo</a>
            ${passou && proxima ? `<a class="botao" href="${CURSO.raiz}/secao/${proxima.id}">Próximo capítulo →</a>` : ''}
          </p>
        </div>`
      : `<p class="aviso-ex" role="alert"></p><p class="acoes"><button class="botao" type="submit">Corrigir</button></p>`;

    main.innerHTML = `
      <p><a href="${CURSO.raiz}/secao/${secao.id}">← Voltar ao capítulo</a></p>
      <header class="secao-topo">
        <span class="selo">${String(secao.numero).padStart(2, '0')}</span>
        <h1>Exercícios: ${u.escapar(secao.titulo)}</h1>
        <p class="intro">Acerte pelo menos <strong>${precisa} de ${lista.length}</strong> para concluir o capítulo.
          Nas questões com lacuna, digite só a palavra que falta.${melhor ? ` Sua melhor nota até agora: <strong>${melhor.acertos}/${melhor.total}</strong>.` : ''}</p>
      </header>
      <form class="exercicios-lista" novalidate>
        ${lista.map((q, i) => questaoHtml(q, i, u)).join('')}
        ${resultado}
      </form>`;

    const form = main.querySelector('form');
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (estado.corrigido) return;
      const respostas = lista.map((q, i) => {
        if (q.tipo === 'escolha') {
          const marcada = form.querySelector(`input[name="q${i}"]:checked`);
          return marcada ? Number(marcada.value) : null;
        }
        const texto = form.querySelector(`[name="q${i}"]`).value.trim();
        return texto || null;
      });
      const faltando = respostas.map((r, i) => (r === null ? i : -1)).filter((i) => i >= 0);
      if (faltando.length) {
        form.querySelector('.aviso-ex').textContent =
          faltando.length === 1
            ? `Falta responder a questão ${faltando[0] + 1}.`
            : `Faltam ${faltando.length} questões: ${faltando.map((i) => i + 1).join(', ')}.`;
        form.querySelector(`[name="q${faltando[0]}"]`).focus();
        return;
      }
      estado.respostas = respostas;
      estado.corrigido = true;
      estado.acertos = lista.filter((q, i) => acertou(q, respostas[i])).length;
      guardarNota(secao.id, estado.acertos, lista.length);
      Atividade.registrar(lista.length);
      if (estado.acertos >= precisa) aoConcluir(secao.id);
      renderizar(main, secao, proxima, u, aoConcluir);
      main.querySelector('.resultado-ex').scrollIntoView({ block: 'center' });
    });
    form.addEventListener('click', (evento) => {
      if (evento.target.closest('[data-acao="refazer"]')) {
        estado = novoEstado(secao.id, lista);
        renderizar(main, secao, proxima, u, aoConcluir);
        window.scrollTo(0, 0);
      }
    });
  }

  return {
    renderizar,
    semAcento, // o ditado compara as palavras do mesmo jeito
    notas,
    tem: (id) => !!(GUIA.exercicios && GUIA.exercicios[id] && GUIA.exercicios[id].length),
    zerar() {
      estado = null;
      try {
        localStorage.removeItem(CURSO.chave('notas'));
      } catch (e) {
        /* nada a fazer */
      }
    },
  };
})();
