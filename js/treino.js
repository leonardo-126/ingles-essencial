/*
 * Treino de frases, em duas páginas que funcionam do mesmo jeito (rodadas de 10 frases):
 *   #/montar  pôr as palavras em ordem a partir da tradução
 *   #/falar   ler a frase em voz alta e conferir o que o navegador entendeu
 * As duas aceitam um capítulo no fim do endereço e usam as frases do ditado (js/ditado.js).
 */
window.Treino = (function () {
  'use strict';

  const POR_RODADA = 10;
  const MINIMO = 5; // capítulo com menos frases que isso não ganha treino próprio
  const PARA_PASSAR = 0.8; // parte das palavras que precisa ser entendida na página Falar

  const Reconhecimento = window.SpeechRecognition || window.webkitSpeechRecognition;

  const MODOS = {
    montar: {
      titulo: 'Montar a frase',
      intro: `Leia a tradução e toque nas palavras para montar a frase em ${CURSO.idioma}.`,
      corpo: corpoMontar,
    },
    falar: {
      titulo: 'Falar',
      intro: `Ouça a frase, toque em <strong>Falar</strong> e repita em voz alta. Você vê quais palavras foram entendidas.`,
      corpo: corpoFalar,
    },
  };

  const embaralhar = (lista) => {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  /* ------------------------------------------------------------------ frases */
  const semPontuacao = (palavra) => palavra.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
  const separar = (texto) => texto.split(/\s+/).filter(semPontuacao);

  /* palavras que aparecem em minúscula em algum lugar do guia */
  const comuns = new Set(Ditado.frases.flatMap((f) => separar(f.texto).map(semPontuacao)).filter((p) => p === p.toLowerCase()));

  /* fichas na ordem certa; a maiúscula de começo de frase sai, para não entregar a resposta */
  function fichasDe(texto) {
    const partes = separar(texto);
    return partes.map((parte, i) => {
      const palavra = semPontuacao(parte);
      const comeco = i === 0 || /[.!?]["”]?$/.test(partes[i - 1]);
      return comeco && comuns.has(palavra.toLowerCase()) ? palavra.toLowerCase() : palavra;
    });
  }

  const frasesDoModo = {
    montar: Ditado.frases.filter((f) => separar(f.texto).length >= 4),
    falar: Ditado.frases,
  };
  const daSecao = (modo, id) => frasesDoModo[modo].filter((f) => f.secao.id === id);
  const disponivel = (modo) => modo !== 'falar' || !!Reconhecimento;
  const tem = (modo, id) => disponivel(modo) && daSecao(modo, id).length >= MINIMO;

  /* ------------------------------------------------------------------ rodada */
  const rodadas = {}; // uma por modo: trocar de página não perde a rodada

  function novaRodada(id, lista) {
    return { id, frases: embaralhar(lista).slice(0, POR_RODADA), pos: 0, acertos: 0, erros: [], ...fraseNova() };
  }

  /* o que recomeça a cada frase */
  function fraseNova() {
    return { fichas: null, escolhidas: [], certa: null, tentativa: null, aviso: '' };
  }

  /* ------------------------------------------------------------------ montar */
  function corpoMontar(rodada, frase, u) {
    if (!rodada.fichas) {
      const certas = fichasDe(frase.texto);
      do rodada.fichas = embaralhar(certas);
      while (rodada.fichas.join(' ') === certas.join(' ') && new Set(certas).size > 1);
    }
    const { fichas, escolhidas, certa } = rodada;
    const corrigida = certa !== null;
    const classe = corrigida ? (certa ? ' certa' : ' errada') : '';
    return `
      <p class="pergunta">Como se diz: <span class="grande">${u.formatar(frase.traducao)}</span></p>
      <div class="fichas resposta${classe}" role="group" aria-label="Sua frase" lang="${CURSO.id}">
        ${
          escolhidas.map((f, i) => `<button class="ficha" type="button" data-tirar="${i}"${corrigida ? ' disabled' : ''}>${u.escapar(fichas[f])}</button>`).join('') ||
          '<span class="suave" lang="pt-BR">Toque nas palavras abaixo, na ordem certa.</span>'
        }
      </div>
      ${
        corrigida
          ? `<div class="caixa ditado-correcao" role="status">
              <p class="feedback ${certa ? 'ok' : 'nao'}">${certa ? '✓ Certo!' : '✗ A frase do guia é esta:'}</p>
              ${fraseHtml(frase, u)}
              ${certa ? '' : '<p class="suave">Às vezes existe mais de uma ordem possível. Compare com a sua.</p>'}
              ${origemHtml(frase, u)}
            </div>
            ${botaoProxima(rodada)}`
          : `<div class="fichas" role="group" aria-label="Palavras disponíveis" lang="${CURSO.id}">
              ${fichas.map((f, i) => `<button class="ficha" type="button" data-ficha="${i}"${escolhidas.includes(i) ? ' disabled' : ''}>${u.escapar(f)}</button>`).join('')}
            </div>
            <p class="acoes">
              <button class="botao" type="button" data-acao="corrigir"${escolhidas.length < fichas.length ? ' disabled' : ''}>Corrigir</button>
              <button class="botao secundario" type="button" data-acao="limpar"${escolhidas.length ? '' : ' disabled'}>Limpar</button>
            </p>`
      }`;
  }

  /* ------------------------------------------------------------------ falar */
  let reconhecedor = null;
  const ouvindo = () => reconhecedor !== null;

  function parar() {
    const antigo = reconhecedor;
    reconhecedor = null; // os avisos que ainda chegarem dele são ignorados
    if (antigo) antigo.abort();
  }

  /* o navegador costuma escrever "7" quando a pessoa diz "seven" */
  const NUMEROS = {
    en: 'zero one two three four five six seven eight nine ten eleven twelve',
    es: 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce',
  };
  const numeros = (NUMEROS[CURSO.id] || '').split(' ');
  const porExtenso = (texto) => texto.replace(/\d+/g, (n) => numeros[Number(n)] || n);

  /* entre as transcrições possíveis, fica com a que tem mais palavras certas */
  function avaliar(frase, transcricoes) {
    return transcricoes
      .map((transcricao) => {
        const { esperadas } = Ditado.corrigir(frase.texto, porExtenso(transcricao));
        const nota = esperadas.filter((p) => p.ok).length / esperadas.length;
        return { transcricao, esperadas, nota, passou: nota >= PARA_PASSAR };
      })
      .sort((a, b) => b.nota - a.nota)[0];
  }

  const ERROS_DO_MICROFONE = {
    'not-allowed': 'O microfone está bloqueado. Libere o uso dele para este site nas permissões do navegador.',
    'service-not-allowed': 'O reconhecimento de voz está desligado neste navegador ou aparelho.',
    'audio-capture': 'Nenhum microfone foi encontrado.',
    'language-not-supported': `Este navegador não reconhece fala em ${CURSO.idioma}.`,
    network: 'O reconhecimento de voz precisa de internet neste navegador.',
  };
  const NAO_OUVI = 'Não ouvi nada. Toque em Falar e leia a frase em voz alta.';

  /* ouve uma vez e avisa com { tentativa } ou { aviso }; depois de parar(), não avisa mais */
  function escutar(frase, aoTerminar) {
    parar();
    const atual = new Reconhecimento();
    reconhecedor = atual;
    atual.lang = CURSO.vozes[0];
    atual.maxAlternatives = 3;

    const terminar = (resultado) => {
      if (reconhecedor !== atual) return;
      reconhecedor = null;
      aoTerminar(resultado);
    };
    atual.onresult = (evento) => terminar({ tentativa: avaliar(frase, [...evento.results[0]].map((r) => r.transcript)) });
    atual.onerror = (evento) => terminar({ aviso: ERROS_DO_MICROFONE[evento.error] || NAO_OUVI });
    atual.onend = () => terminar({ aviso: NAO_OUVI }); // só chega aqui se não houve resultado nem erro
    try {
      atual.start();
    } catch (e) {
      reconhecedor = null;
      setTimeout(() => aoTerminar({ aviso: 'Não foi possível ligar o microfone. Tente de novo.' }));
    }
  }

  function corpoFalar(rodada, frase, u) {
    const { tentativa, aviso, certa } = rodada;
    const gravando = ouvindo();
    return `
      <div class="caixa falar-frase">${fraseHtml(frase, u)}</div>
      <p class="acoes ditado-ouvir">
        ${
          u.temVoz
            ? `<button class="botao secundario" type="button" data-acao="ouvir">🔊 Ouvir</button>
               <button class="botao secundario" type="button" data-acao="devagar">🐢 Devagar</button>`
            : ''
        }
        <button class="botao${gravando ? ' gravando' : ''}" type="button" data-acao="falar" aria-pressed="${gravando}">${
          gravando ? '⏹ Ouvindo… toque para parar' : tentativa ? '🎤 Falar de novo' : '🎤 Falar'
        }</button>
      </p>
      <div role="status">
        ${aviso ? `<p class="aviso-ex">${u.escapar(aviso)}</p>` : ''}
        ${
          tentativa
            ? `<div class="caixa ditado-correcao">
                <p class="feedback ${tentativa.passou ? 'ok' : 'nao'}">${tentativa.passou ? '✓ Muito bem!' : '✗ Quase! Ouça de novo e repita as palavras marcadas.'}</p>
                <p lang="${CURSO.id}">${tentativa.esperadas.map((p) => (p.ok ? u.escapar(p.texto) : `<mark>${u.escapar(p.texto)}</mark>`)).join(' ')}</p>
                <p><span class="suave">O navegador entendeu:</span> <span lang="${CURSO.id}">${u.escapar(tentativa.transcricao)}</span></p>
                ${origemHtml(frase, u)}
              </div>`
            : ''
        }
      </div>
      ${botaoProxima(rodada, certa === null ? 'Pular' : '')}
      <p class="suave ditado-ajuda">Precisa de microfone. Alguns navegadores, como o Chrome, enviam o áudio pela internet para o serviço de voz deles.
        O reconhecimento também erra: use como treino, não como prova.</p>`;
  }

  /* ------------------------------------------------------------------ pedaços das páginas */
  function fraseHtml(frase, u) {
    return `<p class="frase"><span lang="${CURSO.id}">${u.escapar(frase.texto)}</span>${u.botaoOuvir(frase.texto)}<span class="trad">${u.formatar(frase.traducao)}</span></p>`;
  }

  function origemHtml(frase, u) {
    return `<p class="suave">Do capítulo <a href="${CURSO.raiz}/secao/${frase.secao.id}">${u.escapar(frase.secao.titulo)}</a>.</p>`;
  }

  function botaoProxima(rodada, rotulo) {
    const padrao = rodada.pos + 1 < rodada.frases.length ? 'Próxima →' : 'Ver resultado';
    return `<p class="acoes"><button class="botao${rotulo ? ' secundario' : ''}" type="button" data-acao="proxima">${rotulo || padrao}</button></p>`;
  }

  function resultadoHtml(rodada, u) {
    const total = rodada.frases.length;
    const { erros, acertos } = rodada;
    return `<div class="caixa placar">
      <p class="nota-final">${acertos} / ${total}</p>
      <p>${erros.length ? 'Reveja as frases que escaparam:' : 'Perfeito! 🎉'}</p>
      ${
        erros.length
          ? `<ul class="exemplos" style="text-align:left">${erros
              .map((f) => `<li><span class="en" lang="${CURSO.id}">${u.escapar(f.texto)}</span>${u.botaoOuvir(f.texto)}<span class="trad">${u.formatar(f.traducao)}</span></li>`)
              .join('')}</ul>`
          : ''
      }
      <p class="acoes" style="justify-content:center">
        ${erros.length ? '<button class="botao" type="button" data-acao="erros">Repetir as que errei</button>' : ''}
        <button class="botao${erros.length ? ' secundario' : ''}" type="button" data-acao="nova">Nova rodada</button>
      </p></div>`;
  }

  function renderizar(main, modo, idSecao, u) {
    const { titulo, intro, corpo } = MODOS[modo];
    const topo = `<h1>${titulo}</h1><p class="intro">${intro}</p>`;
    if (!disponivel(modo)) {
      main.innerHTML = `${topo}<p class="caixa">Este navegador não tem reconhecimento de voz. Tente no Chrome, no Edge ou no Safari.</p>`;
      return;
    }
    const id = idSecao && tem(modo, idSecao) ? idSecao : '';
    const lista = id ? daSecao(modo, id) : frasesDoModo[modo];
    if (!rodadas[modo] || rodadas[modo].id !== id) rodadas[modo] = novaRodada(id, lista);
    const rodada = rodadas[modo];
    const frase = rodada.frases[rodada.pos];

    main.innerHTML = `${topo}
      <p><label>Frases de
        <select class="ditado-capitulo">
          <option value="">Todos os capítulos</option>
          ${GUIA.secoes
            .filter((s) => tem(modo, s.id))
            .sort((a, b) => a.numero - b.numero)
            .map((s) => `<option value="${s.id}"${s.id === id ? ' selected' : ''}>${s.numero}. ${u.escapar(s.titulo)}</option>`)
            .join('')}
        </select></label></p>
      <div class="ditado">
        ${
          frase
            ? `<p class="contador">Frase ${rodada.pos + 1} de ${rodada.frases.length} · ${rodada.acertos} acerto(s)</p>${corpo(rodada, frase, u)}`
            : resultadoHtml(rodada, u)
        }
      </div>`;

    const redesenhar = () => renderizar(main, modo, idSecao, u);
    /* redesenhar apaga o botão tocado: o foco vai para o próximo passo, para quem usa o teclado */
    const seguir = (...seletores) => {
      redesenhar();
      for (const seletor of seletores) {
        const alvo = main.querySelector(seletor);
        if (alvo) return alvo.focus({ preventScroll: true });
      }
    };
    const INICIO = ['[data-ficha]:not(:disabled)', '[data-acao="falar"]', '[data-acao="erros"]', '[data-acao="nova"]'];

    main.querySelector('.ditado-capitulo').addEventListener('change', (evento) => {
      location.hash = `${CURSO.raiz}/${modo}${evento.target.value ? '/' + evento.target.value : ''}`;
    });

    main.querySelector('.ditado').addEventListener('click', (evento) => {
      const botao = evento.target.closest('button');
      if (!botao) return;
      const { ficha, tirar, acao } = botao.dataset;
      if (ficha !== undefined) {
        rodada.escolhidas.push(Number(ficha));
        seguir('[data-ficha]:not(:disabled)', '[data-acao="corrigir"]');
      } else if (tirar !== undefined) {
        rodada.escolhidas.splice(Number(tirar), 1);
        seguir('[data-ficha]:not(:disabled)');
      } else if (acao === 'limpar') {
        rodada.escolhidas = [];
        seguir('[data-ficha]:not(:disabled)');
      } else if (acao === 'corrigir') {
        rodada.certa = rodada.escolhidas.map((f) => rodada.fichas[f]).join(' ') === fichasDe(frase.texto).join(' ');
        if (rodada.certa) rodada.acertos++;
        Atividade.registrar();
        u.falar(frase.texto);
        seguir('[data-acao="proxima"]');
      } else if (acao === 'falar') {
        if (ouvindo()) parar();
        else {
          u.falar(); // cala a voz do site, para o microfone não ouvir a própria página
          Object.assign(rodada, { aviso: '', tentativa: null });
          escutar(frase, ({ tentativa = null, aviso = '' }) => {
            if (tentativa) {
              if (rodada.certa === null) Atividade.registrar(); // repetir a mesma frase não conta de novo
              if (tentativa.passou && !rodada.certa) rodada.acertos++;
              rodada.certa = rodada.certa || tentativa.passou;
            }
            Object.assign(rodada, { tentativa, aviso });
            seguir('[data-acao="falar"]');
          });
        }
        seguir('[data-acao="falar"]');
      } else if (acao === 'ouvir' || acao === 'devagar' || botao.dataset.falar) {
        const ouvia = ouvindo();
        parar();
        if (acao === 'ouvir') u.falar(frase.texto);
        else if (acao === 'devagar') u.falarDevagar(frase.texto);
        if (ouvia) seguir('[data-acao="falar"]');
      } else if (acao === 'proxima') {
        parar();
        if (!rodada.certa) rodada.erros.push(frase);
        Object.assign(rodada, fraseNova(), { pos: rodada.pos + 1 });
        u.falar();
        seguir(...INICIO);
      } else if (acao === 'nova' || acao === 'erros') {
        rodadas[modo] = novaRodada(id, acao === 'erros' ? rodada.erros : lista);
        seguir(...INICIO);
      }
    });
  }

  // a página Conversa usa o mesmo microfone
  return { renderizar, tem, temMicrofone: !!Reconhecimento, escutar, ouvindo, parar, titulo: (modo) => MODOS[modo].titulo };
})();
