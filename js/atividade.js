/*
 * Meta diária e sequência de dias.
 * Cada resposta (cartão, quiz, exercício, ditado, montar, falar, conversa) conta como uma atividade do dia.
 * Fica salvo só o total de cada dia: { "20454": 12, … }, em que a chave é o número do dia.
 */
window.Atividade = (function () {
  'use strict';

  const METAS = [10, 20, 40, 60];
  const META_PADRAO = 20;
  const DIAS_DA_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

  /* dias desde 1970, no horário do aparelho */
  const hoje = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

  function ler(chave) {
    try {
      return JSON.parse(localStorage.getItem(chave));
    } catch (e) {
      return null;
    }
  }
  function gravar(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (e) {
      /* sem armazenamento: a contagem vale só nesta visita */
    }
  }

  let dias = ler(CURSO.chave('atividade')) || {};
  let meta = METAS.includes(ler('ie-meta')) ? ler('ie-meta') : META_PADRAO;
  const feitasEm = (dia) => dias[dia] || 0;

  /* dias seguidos com estudo; enquanto o dia de hoje não acaba, não estudar ainda não quebra a sequência */
  function sequencia() {
    let dia = hoje();
    if (!feitasEm(dia)) dia--;
    let total = 0;
    while (feitasEm(dia - total)) total++;
    return total;
  }

  const contagem = () => `${feitasEm(hoje())}/${meta}`;

  function registrar(quantas = 1) {
    dias[hoje()] = feitasEm(hoje()) + quantas;
    gravar(CURSO.chave('atividade'), dias);
    const aviso = document.querySelector('[data-meta]');
    if (aviso) aviso.textContent = contagem();
  }

  /* quadro da página inicial */
  function quadroHtml() {
    const feitas = feitasEm(hoje());
    const seguidos = sequencia();
    const pct = Math.min(100, Math.round((feitas / meta) * 100));
    const semana = Array.from({ length: 7 }, (_, i) => hoje() - 6 + i)
      .map((dia) => {
        const n = feitasEm(dia);
        const nome = DIAS_DA_SEMANA[(dia + 4) % 7]; // o dia 0 (1/1/1970) foi uma quinta
        const classe = n >= meta ? 'cheio' : n ? 'parcial' : '';
        return `<li class="${classe}" aria-label="${nome}: ${n} ${n === 1 ? 'atividade' : 'atividades'}"><span>${n >= meta ? '✓' : n || '·'}</span>${nome}</li>`;
      })
      .join('');
    return `<section class="caixa meta">
      <div>
        <h3>🎯 Meta de hoje: ${feitas} de ${meta}</h3>
        <p class="suave">${
          feitas >= meta ? 'Meta cumprida! 🎉' : 'Cada resposta conta: cartões, quiz, exercícios, ditado, falar, conversa…'
        } ${seguidos ? `<strong>🔥 ${seguidos} ${seguidos === 1 ? 'dia' : 'dias seguidos'} de estudo.</strong>` : ''}</p>
      </div>
      <ol class="semana" aria-label="Últimos 7 dias">${semana}</ol>
      <div class="barra" role="progressbar" aria-label="Meta de hoje" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
      <div class="acoes">
        <a class="botao secundario" href="${CURSO.raiz}/montar">🧩 Montar a frase</a>
        <a class="botao secundario" href="${CURSO.raiz}/falar">🎤 Falar</a>
        <a class="botao secundario" href="${CURSO.raiz}/ditado">🎧 Ditado</a>
        <a class="botao secundario" href="${CURSO.raiz}/conversa">🎭 Conversa</a>
      </div>
    </section>`;
  }

  return {
    METAS,
    hoje,
    registrar,
    sequencia,
    contagem,
    quadroHtml,
    meta: () => meta,
    mudarMeta(valor) {
      if (!METAS.includes(valor)) return;
      meta = valor;
      gravar('ie-meta', meta);
    },
    zerar() {
      dias = {};
      gravar(CURSO.chave('atividade'), dias);
    },
  };
})();
