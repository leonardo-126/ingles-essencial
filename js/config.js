/* Configurações do site. Edite aqui. */
window.CONFIG = {
  // Endereço do repositório no GitHub, por exemplo: 'https://github.com/seu-usuario/ingles-essencial'.
  // Com ele preenchido, a página "Baixar" mostra o botão para baixar o site inteiro em .zip
  // e o rodapé mostra o link do código.
  repositorio: 'https://github.com/leonardo-126/ingles-essencial',

  // Parte das questões que é preciso acertar para concluir um capítulo (0.7 = 70%, ou 7 de 10).
  notaParaConcluir: 0.7,

  // Curso que abre na primeira visita. Os endereços dele não levam prefixo (#/secao/...);
  // os dos outros levam a sigla (#/es/secao/...).
  cursoPadrao: 'en',

  /*
   * Um item por idioma. A chave é a sigla usada no endereço e no botão do topo.
   *   nome       aparece no topo e na aba do navegador
   *   idioma     nome do idioma, usado nos textos ("Ouvir em espanhol")
   *   vozes      sotaques da pronúncia, do preferido para o menos preferido
   *   icone      imagem do topo e da aba
   *   pdf        (opcional) guia em PDF oferecido na página "Baixar"
   *   chamada, descricao, fraseVoz   textos da página inicial e do teste de voz
   */
  cursos: {
    en: {
      nome: 'Inglês Essencial',
      idioma: 'inglês',
      vozes: ['en-US', 'en-GB'],
      icone: 'icons/favicon.svg',
      pdf: 'assets/guia-ingles.pdf',
      chamada: 'Conectores, regras e vocabulário essencial',
      descricao:
        'Um guia completo, explicado em português, para construir vocabulário e dominar as principais regras da língua inglesa. ' +
        'Ouça a pronúncia de cada exemplo, pratique com flashcards e quiz, e use sem internet.',
      fraseVoz: 'This is how the voice sounds.',
    },
    es: {
      nome: 'Espanhol Essencial',
      idioma: 'espanhol',
      vozes: ['es-MX', 'es-US', 'es-419', 'es-ES'],
      icone: 'icons/favicon-es.svg',
      chamada: 'Espanhol de verdade, sem cair no portunhol',
      descricao:
        'Um guia completo, explicado em português e feito para brasileiros: o que muda, o que engana e o que já é igual. ' +
        'Ouça a pronúncia de cada exemplo, pratique com flashcards e quiz, e use sem internet.',
      fraseVoz: 'Así suena la voz.',
    },
  },
};
