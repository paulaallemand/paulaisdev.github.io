---
name: portfolio-identity
description: Identidade visual e editorial do portfólio da Paula Allemand. Usar ao criar ou alterar qualquer tela, componente, animação ou texto do site. Nova identidade (out/26) baseada em cartooneast.in, com a Paula real em motion no lugar de personagem desenhado.
---

# Identidade do portfólio, versão out/26

Contexto completo e histórico de decisões: projeto "Minha Carreira", doc claude/portfolio-identidade-visual.md. Canvas de design: https://claude.ai/artifact/V6mzCHMEHrG3XYMZuJY2wQ.

## Direção
- Referência: https://cartooneast.in/ (fundo off-white, texto quase preto, tipografia arredondada enorme, pessoa com motion reagindo ao scroll, lista de trabalhos com ícones de pasta, cartões empilhados, rodapé com chamada).
- A identidade anterior (marsala, Inter, referência ARQ Finance, "sem animações de entrada") está substituída. Não reaproveitar essas regras.

## Paleta (seguir a referência)
- Fundo off-white #f6f6f4, texto quase preto #1a1a1a, cinza #6b6b6b, bordas #e4e4e0.
- Um único acento, ainda a definir. Candidato: vermelho (aparece em blazer, lenço e cabos nos vídeos da Paula). Testar com contraste AA antes de fixar.

## Tipografia
- Fonte arredondada tipo Quicksand (400 a 700). Títulos grandes (clamp até ~96px), peso 700, entrelinha ~1.02.
- Em português, textos de apoio 18 a 24px, peso 500.

## Personagem e motion
- Quem aparece é a Paula, a partir dos vídeos em ~/Downloads/Videos (só leitura) e das fotos em public/img. Proibido desenhar pessoa, mascote ou boneco em código (SVG/CSS). Sem mascote ilustrado e sem boneco peludo.
- Melhores fontes de vídeo para recorte: A001_07261550_C027.mov (parede lisa, 1080p, 61 s) e IMG_8238.MOV (blazer vermelho, parede branca, gestos amplos). O 4K da passarela de tijolos serve para foto de destaque, não para recorte fácil.
- Direções em jogo: (1) Paula recortada com motion, (3) objeto 3D do universo dela (cursor, chaves de código) que segue o mouse, (4) colagem editorial com a foto recortada e elementos de tecnologia.
- Respeitar prefers-reduced-motion. Vídeo em loop curto e leve, com poster estático.

## Estrutura
- Home única: Hero, Trabalho (lista de atalhos), Trajetória (absorve Experience e Trajetória), Feedbacks, Palestras, contato no rodapé.
- Páginas próprias: /consultoria e /training (login, trilhas, glossário, progresso).

## Tom de voz (mantido)
Propósito, educação, impacto social, tecnologia para todos. Textos sem travessão, sem adjetivos de hype, sem aberturas genéricas.

## Componentes que continuam
Carousel de palestras, chat de feedbacks, faixa de logos (cinza com hover). O card "Agora" e as demais peças entram no novo estilo.

## Implementação
- Next.js (output: export) no GitHub Pages: otimizar mídia (WebP/AVIF, hero.png tem 17 MB), manter i18n pt-BR/en, PostHog, banner LGPD e testes E2E.
- Mostrar no canvas antes de implementar. Trabalhar na branch homolog, sem push sem pedido.

## Decisão de direção (28/10/26)
- Colagem editorial com moldura vertical de câmera: vídeo curto em loop da Paula (fundo original), moldura com cantos e indicador REC, bloco preto deslocado, círculo vermelho, etiquetas de código. MVPs de pessoa recortada e de objeto 3D foram descartados.
- Validar sempre os quadros do vídeo (olhos abertos, expressão natural, sem virar de lado).

## Acessibilidade (obrigatória)
- Botão visível "Versão simples" em toda página com motion: desliga vídeo e animações, remove decoração, fundo branco e texto preto. Ativo por padrão com prefers-reduced-motion.
- WCAG 2.2 AA: contraste, foco visível, skip link, landmarks, h1 único, alt nas fotos, alvos de 44px, teclado completo, vídeo mudo e aria-hidden.
- Acento vermelho: #d4332f só em elementos grandes ou com texto branco; texto pequeno em vermelho usa #c42a27 sobre off-white.
- Mobile: layout em coluna única (390px), moldura vertical centralizada, botões de largura total.


## Decisões de 28/10/26 (noite)

- Home enxuta: uma ideia por tela, texto mínimo (ver CLAUDE.md, seção "Decisões de 28/10/26 (noite)").
- Layout desktop: quadro vertical sticky à esquerda (360x640), texto à esquerda logo ao lado, container do texto com max-width ~700px. Sem alinhar o texto à direita (gerava vão grande).
- Mobile: tela dividida, texto no topo e quadro fixo embaixo, como a referência.
- Vídeo scrubbed pelo scroll, arquivo all-intra, nunca autoplay em loop na home final.
- Menu fullscreen preto com links gigantes; botão "Baixar CV" flutuante.
- Chat de feedbacks mantido, redesenhado na identidade nova. Depoimentos sempre reais.
- Versão simples mantém geometria estática e usa o still sorrindo (nunca frame com careta ou olhos fechados).
- Aprovação sempre no canvas antes de tocar no código: boards "Home expandida" (completa) e "Versão simples expandida".


## Regra permanente: duas versões e tecnologia assistiva (28/10/26, noite)
- Planejar e aprovar cada tela em versão completa e em versão acessível.
- Cabeçalho: PT | EN com bandeiras, botão "Versão acessível", Menu. Manter o site em inglês.
- Faixa de sugestão da versão acessível no topo da ordem de leitura, mais ativação automática por preferências do sistema.
- Canvas v2 de aprovação: https://claude.ai/artifact/79Vr5ALhEcrufZT4A4D6Un (6 telas completas e 6 acessíveis).

## Estado e handoff (28/10/26, fim da noite)
- Leia docs/HANDOFF-REFATORACAO-PORTFOLIO.md: linha do tempo, tokens, medidas da referência, mapa das 6 telas, acessibilidade, mídia (clipes por tela, cadeia ffmpeg de cor/luz), LinkedIn, arquitetura, ordem de execução, pendências e erros a evitar.
- Um clipe por tela (hero, work, path, talk, fb, end), cada um com still próprio para a versão acessível; "Fim" usa placeholder até gravar cena de tchau.
- Trajetória é MAPA DE METRÔ (escolha da Paula). Palestras é baralho de cartões arrastáveis. Trabalho é pastas-acordeão.
- Aprovação da Paula é obrigatória para toda mídia nova.

## Referências e peso visual (29/10/26)
- Referências servem para inspiração, nunca cópia: não reproduzir frases, personagens, logos, abas laterais ou composição de terceiros. Cada empréstimo ganha um tempero próprio da Paula e a origem é dita antes de implementar.
- Escala: h1 até 80px, h2 40 a 52px, corpo 18px, legenda 14px. Peso 700 só em títulos.
- Traço de 1.5px em botões, chips, chat e cards. Sombra só em objeto. Chat sem sombra.
- Um acento vermelho forte por tela. Espaçamento em múltiplos de 8.
- Detalhes em CLAUDE.md, seção "Peso visual e espaçamento".
