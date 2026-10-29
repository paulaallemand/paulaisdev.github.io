# Portfolio da Paula (paulaisdev.github.io)

Next.js com output: export, MDX, PostHog, Playwright, i18n pt-BR/en. Branch de trabalho: homolog. Não fazer push sem pedido.

## Projeto em andamento: nova identidade visual
Contexto completo, decisões e pendências estão no projeto "Minha Carreira" (doc claude/portfolio-identidade-visual.md) e no canvas https://claude.ai/artifact/V6mzCHMEHrG3XYMZuJY2wQ.

Resumo:
- Referência: https://cartooneast.in/ (off-white, quase preto, fonte arredondada grande, personagem com motion no scroll). Seguir a paleta da referência, não a atual.
- Home única (Trabalho, Trajetória, Feedbacks, Palestras, contato). Páginas próprias só para Consultoria e Trilhas.
- Proibido desenhar personagem em código (SVG/CSS). Partir de fotos e vídeos reais da Paula (vídeos em ~/Downloads/Videos, só leitura) ou de objeto 3D simples. Sem mascote ilustrado e sem boneco peludo.

## Regras de implementação
- Respeitar prefers-reduced-motion em toda animação.
- Site estático no GitHub Pages: otimizar mídia (WebP/AVIF, vídeo curto em loop, hero.png de 17 MB precisa reduzir).
- Preservar i18n, eventos PostHog, banner LGPD e testes E2E (npm run test:e2e).
- Não editar .next, out, node_modules nem .env.local. Mostrar no canvas antes de implementar.
- Textos: sem travessão, sem adjetivos de hype, sem aberturas genéricas.

## Acessibilidade (obrigatória, não negociável)
- Todo layout novo precisa de um botão visível "Versão simples" (aria-pressed): sem animação nem vídeo (usa poster estático), sem elementos decorativos, fundo branco, texto preto. Respeitar prefers-reduced-motion ligando esse modo por padrão.
- Mínimo WCAG 2.2 AA: contraste 4.5:1 (3:1 para texto grande), foco visível, link "Ir para o conteúdo", landmarks (header, nav, main), um h1 por página, alt descritivo nas fotos, alvos de toque de 44px, navegação completa por teclado, vídeo decorativo com aria-hidden e sem som.
- Validar antes de dar uma tela por pronta: teclado, leitor de tela (VoiceOver), zoom 200% e mobile 390px.

## Decisão de direção atual (28/10/26)
- Escolhida: colagem editorial. A Paula aparece em moldura vertical de câmera (vídeo curto em loop, fundo original, sem recorte), com blocos, círculo vermelho e etiquetas de código ao redor. MVPs 1 e 3 descartados. Canvas: https://claude.ai/artifact/V6mzCHMEHrG3XYMZuJY2wQ.
- Quadros e clipes de vídeo precisam ser validados: sem olho fechado, sem careta, sem virar de costas. Clipe atual: A001_07261550_C027.mov, de 49 s a 53 s, em ida e volta (loop de ~8 s, 540x960).

## Decisões de 28/10/26 (noite), valem sobre qualquer regra anterior

- **Texto enxuto, como a referência.** Uma ideia por tela, títulos grandes, no máximo uma linha de apoio. Trabalho = lista de nomes com ícone de pasta. Trajetória = ano, empresa, cargo (sem parágrafos). Palestras = números + fotos com só o título. Fim da página: "Você chegou ao fim. Ou ao começo."
- **Referência, medidas reais (cartooneast.in, Tailwind):** h1 80px com line-height 1.0 e peso 700; "Oi," 30px; bloco de texto com max-width 56rem e padding direito 96px; nome 8px abaixo do título; h2 de seção 60px; cada seção ocupa a viewport (scroll-snap). Mobile: texto centralizado na metade de cima (50vh), personagem na metade de baixo, h1 48px.
- **Vídeo responde ao scroll.** O vídeo do quadro vertical é scrubbed pelo scroll (currentTime = progresso da página). Para isso o arquivo precisa ser all-intra (ffmpeg -g 1). Versão final: WebM/MP4 540x960, ~2 a 3 MB, poster WebP.
- **Layout desktop:** quadro vertical fixo (sticky) à esquerda, texto alinhado à esquerda logo ao lado (sem vão grande entre vídeo e texto). Mobile: tela dividida, rolagem no topo (60%) e quadro fixo embaixo (40%).
- **Menu:** botão "Menu" abre tela preta com links gigantes em maiúsculas (Trabalho, Trajetória, Feedbacks, Palestras, Contato). Botão flutuante "Baixar CV" no canto inferior direito.
- **Feedbacks:** manter o chat "Aula ao vivo" no estilo novo (janela branca, borda preta 2px, sombra deslocada, avatares preto/vermelho/cinza, LIVE vermelho). Mensagens entram uma a uma quando a seção aparece. Usar as 24 mensagens reais de public/js/feedbacks.js. Nunca inventar depoimento.
- **Versão simples (acessível):** não remove a identidade. Mantém os elementos geométricos (bloco preto, círculo vermelho, chips, ring) estáticos, sem animação, sem vídeo, com um still bonito (frame sorrindo, olhos abertos, t=3.06 s do clipe). Fundo branco, texto preto, chat com todas as mensagens visíveis. Ativa sozinha com prefers-reduced-motion. Botão "Versão simples" visível em toda página.
- **Sem travessões (em dash) em textos escritos.**

## Regra permanente: sempre duas versões (28/10/26, noite)
- Todo plano, tela, componente e teste existe em duas versões: COMPLETA (vídeo, movimento) e ACESSÍVEL (sem movimento). Nada é aprovado só em uma.
- Cabeçalho de toda página: idioma PT | EN com bandeiras (a versão em inglês deve continuar existindo), botão "Versão acessível" sempre visível e Menu.
- Sugerir a versão acessível a quem usa tecnologia assistiva. Não há API confiável para detectar leitor de tela, então: faixa "Usa leitor de tela ou prefere uma página mais simples? Ative a versão acessível." como primeiro elemento na ordem de leitura, ativação automática com prefers-reduced-motion, prefers-contrast e forced-colors, e lembrar a escolha em localStorage com try/catch.
- Canvas de aprovação v2 (limpo): https://claude.ai/artifact/79Vr5ALhEcrufZT4A4D6Un. O canvas antigo guarda só MVPs rejeitados.

## Estado e referências para quem continuar (28/10/26, fim da noite)
- Documentação completa da conversa: docs/HANDOFF-REFATORACAO-PORTFOLIO.md (ler antes de codar). Também no Project "Portfólio" (claude/handoff-refatoracao-portfolio.md).
- Canvas v2 (versão 5): um clipe de vídeo por tela, aprovação da Paula pendente (clipes e look de cor). Depois: mobile 390px das 12 telas, mídia, código na homolog.
- Todo vídeo, foto, cena e cor novos passam pela aprovação da Paula. Sem push sem pedido.
- LinkedIn (foto de perfil em alta qualidade e capa 1584x396) sai do mesmo tratamento de cor, pausado até a aprovação do look.
- Logo do BTG Pactual não existe no repo (download.png é o Itaú). Feedbacks: usar os 24 reais, nunca inventar.

## Comandos longos (regra de 29/10/26)
- Build, dev server e testes E2E demorados não são rodados pelo agente. O agente passa o comando para a Paula rodar no terminal dela e atualiza a documentação enquanto isso.
- Estado da implementação e comandos de verificação: docs/HANDOFF-REFATORACAO-PORTFOLIO.md, seção 17.

## Referências: inspiração, nunca cópia (29/10/26)
- Referências (cartooneast.in e outras) servem para tirar a ideia, não o conteúdo. Não copiar frases, títulos, personagens, logos, abas laterais, composição exata ou recursos visuais de terceiros.
- Cada ideia emprestada recebe um tempero próprio da Paula (conteúdo real, símbolo da sessão, gesto diferente). Antes de implementar, dizer qual ideia veio de qual referência e qual tempero foi aplicado.
- Textos novos não repetem frases de referência. Exemplo já aplicado: o título do Fim virou "Obrigada por ficar até o fim. Até a próxima!".

## Peso visual e espaçamento (29/10/26)
- Escala: h1 até 80px, h2 entre 40 e 52px, card 32px, corpo 18px com entrelinha 1.5, legenda 14px. Peso 700 só em títulos.
- Traço padrão de 1.5px em botões, chips, chat e cards. Sombra deslocada só em objeto (baralho, botão flutuante de CV). Chat sem sombra.
- Um acento forte por tela: o elemento vermelho principal (ação ou símbolo). Os demais elementos ficam em preto e cinza.
- Espaçamento em múltiplos de 8 (8, 16, 24, 32, 48, 64, 96, 128).
- Revisar sempre no navegador: a leitura do peso depende da tela, então a Paula valida antes de dar como pronto.

## Execução (29/10/26)
- Mudanças de CSS entram como bloco final e comentado em app/home/home.css, para não mexer nos blocos antigos.
- Build e dev server: a Paula roda (regra de comandos longos acima).
