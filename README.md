# Inglês Essencial

Guia gratuito para aprender inglês, explicado em português: conectores, tempos verbais, verbos irregulares,
modais, preposições, phrasal verbs, falsos cognatos, vocabulário por temas, números e datas, pronúncia e muito mais.

- **24 capítulos** com tabelas, regras, dicas e exemplos traduzidos.
- **Pronúncia:** o botão 🔊 lê em voz alta cada palavra e exemplo em inglês (voz do próprio navegador).
- **Exercícios em cada capítulo** (257 no total): múltipla escolha e completar a lacuna, com correção e explicação.
  Acertando 70% das questões, o capítulo fica concluído.
- **Flashcards e quiz** montados a partir do conteúdo, com progresso salvo no aparelho.
- **Busca** em todo o guia, sem acento e sem diferenciar maiúsculas.
- **Funciona offline:** dá para instalar como aplicativo ou baixar o site inteiro e abrir o `index.html`.
- **Tema claro e escuro**, feito para celular e computador.
- O guia também pode ser baixado em PDF (`assets/guia-ingles.pdf`).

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

Cada capítulo é um arquivo em `conteudo/`. Uma tabela é escrita como texto, uma linha por linha da tabela, com os campos separados por ` | `:

```js
tabela('Título da tabela', ['Inglês', 'Português'], `
mother / father | mãe / pai
brother / sister | irmão / irmã
`, { cartoes: { baralho: 'Vocabulário: Família', frente: 0, verso: [1] } }),
```

- Se a linha tiver **um campo a mais** que as colunas, o último é a tradução do exemplo (aparece embaixo, em cinza).
- A opção `cartoes` transforma a tabela em baralho de flashcards e quiz. Sem ela, a tabela só aparece na página.
- Nos textos dá para usar `**negrito**`, `*itálico*` e `~~riscado~~` (para mostrar a forma errada).
- Outros blocos: `dica(...)`, `regra(...)`, `atencao(...)`, `paragrafo(...)`, `lista([...])`, `exemplos(...)`,
  `subtitulo(...)`, `tempo(...)` e `exercicio(...)`. Todos estão explicados em `js/base.js`.

### Exercícios

Os exercícios de cada capítulo ficam em `exercicios/`, num arquivo com o mesmo número do capítulo:

```js
exercicios('conectores', [
  escolha("I like tea, ___ I don't like coffee.", ['but', 'so', 'because'], '**but** indica contraste.'),
  completar('I stayed home ___ I was sick.', 'because', '**because** = porque.'),
  completar('Is there ___ at home?', ['anyone', 'anybody'], 'Em perguntas: anyone / anybody.'),
]);
```

- `escolha(pergunta, opções, explicação)`: a **primeira opção é a certa**. Na tela, a ordem é embaralhada.
- `completar(pergunta, resposta, explicação)`: marque a lacuna com `___`. Para aceitar mais de uma resposta, use uma lista.
  A correção não diferencia maiúsculas e ignora o ponto final.
- A nota mínima para concluir o capítulo fica em `js/config.js` (`notaParaConcluir`).

**Ao criar um capítulo novo:**

1. Crie o arquivo em `conteudo/` (copie um parecido e mude o `id`, o `numero` e o conteúdo) e, se quiser, o de exercícios em `exercicios/`.
2. Inclua o `<script>` deles no `index.html`.
3. Inclua os caminhos na lista `ARQUIVOS` do `sw.js`.

**Sempre que mudar qualquer arquivo**, aumente a `VERSAO` no `sw.js` (`v1` → `v2`…). Assim quem instalou o aplicativo recebe a atualização.

## Estrutura

```
index.html            página única que carrega tudo
css/estilo.css        visual (tema claro e escuro, celular)
js/config.js          nome do site e endereço do repositório
js/base.js            funções que montam o conteúdo (tabela, dica, regra…)
js/app.js             navegação, páginas, busca, voz, progresso e tema
js/praticar.js        flashcards e quiz
js/exercicios.js      página de exercícios de cada capítulo
conteudo/             um arquivo por capítulo
exercicios/           os exercícios de cada capítulo
sw.js                 guarda o site no aparelho para funcionar offline
manifest.webmanifest  dados para instalar como aplicativo
icons/                ícones do aplicativo
assets/               o guia em PDF
```
