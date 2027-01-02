# Inglês e Espanhol Essencial

Guia gratuito para aprender inglês e espanhol, explicado em português: conectores, tempos verbais, verbos irregulares,
preposições, falsos cognatos, vocabulário por temas, números e datas, pronúncia e muito mais.

- **Dois cursos no mesmo site:** os botões **EN** e **ES** no topo trocam o idioma. Cada curso tem o seu progresso.
- **25 capítulos por idioma** com tabelas, regras, dicas, exemplos traduzidos e diálogos para ouvir.
- **Pronúncia:** o botão 🔊 lê em voz alta cada palavra e exemplo no idioma do curso (voz do próprio navegador).
- **Exercícios em cada capítulo** (267 em inglês e 271 em espanhol): múltipla escolha e completar a lacuna, com correção e explicação.
  Acertando 70% das questões, o capítulo fica concluído.
- **Flashcards e quiz** montados a partir do conteúdo, com progresso salvo no aparelho.
- **Ditado:** ouça uma frase do guia (normal ou devagar), escreva e veja a correção palavra por palavra.
- **Montar a frase:** leia a tradução e ponha as palavras na ordem certa.
- **Falar:** leia a frase em voz alta e veja quais palavras foram entendidas. Precisa de microfone e de um navegador com
  reconhecimento de voz (Chrome, Edge ou Safari); em alguns deles, também de internet.
- **Conversa:** faça o papel de um personagem dos diálogos e responda tocando ou falando; o site faz o outro papel.
- **Meta diária:** cada resposta conta para a meta do dia, e a página inicial mostra a semana e os dias seguidos de estudo.
- **Revisão espaçada:** o que você estudou volta na **Revisão de hoje** depois de 1, 3, 7 e 30 dias; o que errar volta no mesmo dia.
- **Cópia do progresso:** na página **Baixar**, dá para salvar o progresso num arquivo e restaurar em outro aparelho.
- **Busca** em todo o guia, sem acento e sem diferenciar maiúsculas (a tecla `/` abre a busca).
- **Funciona offline:** dá para instalar como aplicativo ou baixar o site inteiro e abrir o `index.html`.
- **Tema claro e escuro**, feito para celular e computador.
- O guia de inglês também pode ser baixado em PDF (`assets/guia-ingles.pdf`).

É só HTML, CSS e JavaScript, sem etapa de build e sem dependências.

## Como usar no seu computador

Abra o arquivo `index.html` no navegador. Pronto: funciona até sem internet.

Para testar a instalação como aplicativo e o modo offline, que precisam de um endereço `http://`, rode um servidor simples na pasta do projeto:

```bash
python3 -m http.server 8100
```

e abra http://localhost:8100.

## Como publicar de graça no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `ingles-essencial`) e envie os arquivos:
   ```bash
   git add .
   git commit -m "Primeira versão do site"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/ingles-essencial.git
   git push -u origin main
   ```
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, a branch **main** e a pasta **/ (root)**. Salve.
4. Em um ou dois minutos o site fica no ar em `https://SEU-USUARIO.github.io/ingles-essencial/`.
5. Em `js/config.js`, preencha `repositorio` com o endereço do repositório. Assim a página **Baixar** mostra o botão para baixar o site inteiro em `.zip`.

## Como acrescentar conteúdo

Cada capítulo é um arquivo em `conteudo/` (inglês) ou `conteudo/es/` (espanhol). Uma tabela é escrita como texto, uma linha por linha da tabela, com os campos separados por ` | `:

```js
tabela('Título da tabela', ['Inglês', 'Português'], `
mother / father | mãe / pai
brother / sister | irmão / irmã
`, { cartoes: { baralho: 'Vocabulário: Família', frente: 0, verso: [1] } }),
```

- Se a linha tiver **um campo a mais** que as colunas, o último é a tradução do exemplo (aparece embaixo, em cinza).
- A opção `ouvir: [0, 2]` diz quais colunas estão no idioma do curso e ganham o 🔊 (nos capítulos de inglês ela se chama `ingles`).
- A opção `cartoes` transforma a tabela em baralho de flashcards e quiz. Sem ela, a tabela só aparece na página.
- Nos textos dá para usar `**negrito**`, `*itálico*` e `~~riscado~~` (para mostrar a forma errada).
- Outros blocos: `dica(...)`, `regra(...)`, `atencao(...)`, `paragrafo(...)`, `lista([...])`, `exemplos(...)`,
  `subtitulo(...)`, `tempo(...)`, `dialogo(...)` e `exercicio(...)`. Todos estão explicados em `js/base.js`.

### Exercícios

Os exercícios de cada capítulo ficam em `exercicios/` ou `exercicios/es/`, num arquivo com o mesmo número do capítulo:

```js
exercicios('conectores', [
  escolha("I like tea, ___ I don't like coffee.", ['but', 'so', 'because'], '**but** indica contraste.'),
  completar('I stayed home ___ I was sick.', 'because', '**because** = porque.'),
  completar('Is there ___ at home?', ['anyone', 'anybody'], 'Em perguntas: anyone / anybody.'),
]);
```

- `escolha(pergunta, opções, explicação)`: a **primeira opção é a certa**. Na tela, a ordem é embaralhada.
- `completar(pergunta, resposta, explicação)`: marque a lacuna com `___`. Para aceitar mais de uma resposta, use uma lista.
  A correção não diferencia maiúsculas e ignora o ponto final. Se faltar só um acento, aceita e avisa.
- A nota mínima para concluir o capítulo fica em `js/config.js` (`notaParaConcluir`).

**Ao criar um capítulo novo:**

1. Crie o arquivo em `conteudo/` (copie um parecido e mude o `id`, o `numero` e o conteúdo) e, se quiser, o de exercícios em `exercicios/`.
2. Inclua o `<script>` deles no `index.html`, na parte do idioma certo (depois de `curso('en')` ou `curso('es')`).
3. Inclua os caminhos na lista `ARQUIVOS` do `sw.js`.

### Acrescentar outro idioma

1. Em `js/config.js`, crie um item em `cursos` com a sigla do idioma (por exemplo, `fr`).
2. Crie os arquivos em `conteudo/fr/` e `exercicios/fr/`.
3. No `index.html`, ponha `<script>curso('fr');</script>` e, depois dele, os `<script>` dos arquivos.
4. Inclua tudo na lista `ARQUIVOS` do `sw.js`. O botão do idioma aparece sozinho no topo.

**Sempre que mudar qualquer arquivo**, aumente a `VERSAO` no `sw.js` (`v1` → `v2`…). Assim quem instalou o aplicativo recebe a atualização.

## Estrutura

```
index.html            página única que carrega tudo
css/estilo.css        visual (tema claro e escuro, celular)
js/config.js          idiomas do site e endereço do repositório
js/base.js            funções que montam o conteúdo (tabela, dica, regra…)
js/app.js             navegação, páginas, busca, voz, progresso e tema
js/praticar.js        flashcards, revisão espaçada e quiz
js/exercicios.js      página de exercícios de cada capítulo
js/ditado.js          ditado: ouvir uma frase do guia e escrever
conteudo/             um arquivo por capítulo de inglês (os de espanhol ficam em conteudo/es/)
exercicios/           os exercícios de cada capítulo (os de espanhol ficam em exercicios/es/)
sw.js                 guarda o site no aparelho para funcionar offline
manifest.webmanifest  dados para instalar como aplicativo
icons/                ícones do aplicativo
assets/               o guia em PDF
```
