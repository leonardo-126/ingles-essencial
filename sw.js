/*
 * Service worker: guarda o site no aparelho para funcionar sem internet.
 *
 * IMPORTANTE: sempre que mudar qualquer arquivo do site, aumente o número da VERSAO
 * (v1 → v2 …). Assim quem já instalou recebe a versão nova.
 * Ao criar um arquivo novo em conteudo/ ou exercicios/, inclua também na lista ARQUIVOS.
 */
const VERSAO = 'ingles-essencial-v11';

const ARQUIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/estilo.css',
  'js/config.js',
  'js/base.js',
  'js/atividade.js',
  'js/praticar.js',
  'js/exercicios.js',
  'js/ditado.js',
  'js/treino.js',
  'js/conversa.js',
  'js/app.js',
  'conteudo/01-conectores.js',
  'conteudo/02-verbo-to-be.js',
  'conteudo/03-tempos-verbais.js',
  'conteudo/04-verbos-irregulares.js',
  'conteudo/05-modais.js',
  'conteudo/06-condicionais.js',
  'conteudo/07-artigos-quantificadores.js',
  'conteudo/08-adjetivos.js',
  'conteudo/09-preposicoes.js',
  'conteudo/10-phrasal-verbs.js',
  'conteudo/11-gerundio-infinitivo.js',
  'conteudo/12-perguntas.js',
  'conteudo/13-voz-passiva.js',
  'conteudo/14-pronomes.js',
  'conteudo/15-falsos-cognatos.js',
  'conteudo/16-collocations.js',
  'conteudo/17-vocabulario.js',
  'conteudo/18-verbos-essenciais.js',
  'conteudo/19-expressoes.js',
  'conteudo/20-erros-comuns.js',
  'conteudo/21-numeros-datas-horas.js',
  'conteudo/22-possessivo-contracoes-maiusculas.js',
  'conteudo/23-pronuncia.js',
  'conteudo/24-plano-de-estudo.js',
  'conteudo/25-dialogos.js',
  'exercicios/01-conectores.js',
  'exercicios/02-verbo-to-be.js',
  'exercicios/03-tempos-verbais.js',
  'exercicios/04-verbos-irregulares.js',
  'exercicios/05-modais.js',
  'exercicios/06-condicionais.js',
  'exercicios/07-artigos-quantificadores.js',
  'exercicios/08-adjetivos.js',
  'exercicios/09-preposicoes.js',
  'exercicios/10-phrasal-verbs.js',
  'exercicios/11-gerundio-infinitivo.js',
  'exercicios/12-perguntas.js',
  'exercicios/13-voz-passiva.js',
  'exercicios/14-pronomes.js',
  'exercicios/15-falsos-cognatos.js',
  'exercicios/16-collocations.js',
  'exercicios/17-vocabulario.js',
  'exercicios/18-verbos-essenciais.js',
  'exercicios/19-expressoes.js',
  'exercicios/20-erros-comuns.js',
  'exercicios/21-numeros-datas-horas.js',
  'exercicios/22-possessivo-contracoes-maiusculas.js',
  'exercicios/23-pronuncia.js',
  'exercicios/24-plano-de-estudo.js',
  'exercicios/25-dialogos.js',
  'conteudo/es/01-conectores.js',
  'conteudo/es/02-ser-estar-haber.js',
  'conteudo/es/03-tempos-verbais.js',
  'conteudo/es/04-verbos-irregulares.js',
  'conteudo/es/05-perifrases.js',
  'conteudo/es/06-condicionais.js',
  'conteudo/es/07-artigos-genero-plural.js',
  'conteudo/es/08-adjetivos.js',
  'conteudo/es/09-preposicoes.js',
  'conteudo/es/10-gustar.js',
  'conteudo/es/11-subjuntivo-imperativo.js',
  'conteudo/es/12-perguntas.js',
  'conteudo/es/13-voz-passiva.js',
  'conteudo/es/14-pronomes.js',
  'conteudo/es/15-falsos-cognatos.js',
  'conteudo/es/16-colocacoes.js',
  'conteudo/es/17-vocabulario.js',
  'conteudo/es/18-verbos-essenciais.js',
  'conteudo/es/19-expressoes.js',
  'conteudo/es/20-erros-comuns.js',
  'conteudo/es/21-numeros-datas-horas.js',
  'conteudo/es/22-acentuacao-ortografia.js',
  'conteudo/es/23-pronuncia.js',
  'conteudo/es/24-plano-de-estudo.js',
  'conteudo/es/25-dialogos.js',
  'exercicios/es/01-conectores.js',
  'exercicios/es/02-ser-estar-haber.js',
  'exercicios/es/03-tempos-verbais.js',
  'exercicios/es/04-verbos-irregulares.js',
  'exercicios/es/05-perifrases.js',
  'exercicios/es/06-condicionais.js',
  'exercicios/es/07-artigos-genero-plural.js',
  'exercicios/es/08-adjetivos.js',
  'exercicios/es/09-preposicoes.js',
  'exercicios/es/10-gustar.js',
  'exercicios/es/11-subjuntivo-imperativo.js',
  'exercicios/es/12-perguntas.js',
  'exercicios/es/13-voz-passiva.js',
  'exercicios/es/14-pronomes.js',
  'exercicios/es/15-falsos-cognatos.js',
  'exercicios/es/16-colocacoes.js',
  'exercicios/es/17-vocabulario.js',
  'exercicios/es/18-verbos-essenciais.js',
  'exercicios/es/19-expressoes.js',
  'exercicios/es/20-erros-comuns.js',
  'exercicios/es/21-numeros-datas-horas.js',
  'exercicios/es/22-acentuacao-ortografia.js',
  'exercicios/es/23-pronuncia.js',
  'exercicios/es/24-plano-de-estudo.js',
  'exercicios/es/25-dialogos.js',
  'icons/favicon.svg',
  'icons/favicon-es.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'assets/guia-ingles.pdf',
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(VERSAO).then((cache) => cache.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) => Promise.all(nomes.filter((nome) => nome !== VERSAO).map((nome) => caches.delete(nome))))
      .then(() => self.clients.claim())
  );
});

/* Responde pelo que está salvo (rápido e offline) e atualiza a cópia em segundo plano. */
self.addEventListener('fetch', (evento) => {
  const pedido = evento.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return;

  evento.respondWith(
    caches.open(VERSAO).then(async (cache) => {
      const salvo = await cache.match(pedido, { ignoreSearch: true });
      const daRede = fetch(pedido)
        .then((resposta) => {
          if (resposta.ok) cache.put(pedido, resposta.clone());
          return resposta;
        })
        .catch(() => salvo);
      return salvo || daRede;
    })
  );
});
