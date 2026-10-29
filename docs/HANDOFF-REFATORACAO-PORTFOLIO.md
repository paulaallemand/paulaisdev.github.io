# HANDOFF COMPLETO: refatoração do portfólio da Paula Allemand

Data da documentação: 28/10/2026 (noite). Autora do pedido: Paula Allemand (paulaalemand@gmail.com).
Finalidade: permitir que OUTRO chat implemente o plano de refatoração sem perder nada do que foi decidido, estudado, rejeitado e medido nesta conversa. Leia inteiro antes de escrever código.

---

## 0. COMO USAR ESTE DOCUMENTO (prompt de partida para o novo chat)

Cole no novo chat:

> Leia `docs/HANDOFF-REFATORACAO-PORTFOLIO.md`, `CLAUDE.md` e `.claude/skills/portfolio-identity/SKILL.md` na raiz do repositório /Users/paulaallemand/paulaisdev.github.io (branch `homolog`) e os documentos do Project "Portfólio" (`claude/plano-execucao-home.md`, `claude/portfolio-identidade-visual.md`). Depois abra o canvas https://claude.ai/artifact/79Vr5ALhEcrufZT4A4D6Un (design aprovado ou em aprovação). Implemente a refatoração da home seguindo a seção 12 (ordem de execução). Regras: sempre duas versões (completa e acessível), nada de vídeo/foto novo sem aprovação da Paula, sem push sem pedido, sem travessão nos textos.

---

## 1. RESUMO EXECUTIVO

- Site: https://paulaisdev.github.io (Next.js com `output: export`, MDX, PostHog, Playwright, i18n pt-BR/en). Repo local `/Users/paulaallemand/paulaisdev.github.io`, branch `homolog`, nada commitado/pushado nesta sessão (CLAUDE.md tem alterações não commitadas).
- Objetivo: redesenhar o portfólio inspirado em https://cartooneast.in/, reproduzindo os MECANISMOS da referência (não só o visual): telas de 100vh, texto enxuto, personagem em vídeo que responde ao scroll com um clipe diferente por tela, pastas-acordeão, trilha com logos, baralho de cartões arrastáveis, chat, menu fullscreen preto, botão flutuante "Baixar CV", tela final.
- Personagem = a própria Paula, em vídeo real, dentro de uma moldura vertical de câmera (colagem aprovada).
- TODO o site existe em duas versões: COMPLETA (vídeo + movimento) e ACESSÍVEL (sem movimento, geometria estática, still bonito sorrindo, fundo branco).
- Estado atual: canvas v2 com 12 telas desktop (6 completas + 6 acessíveis) publicado, Paula aprovou o "mapa de metrô", gosta de ter vídeos diferentes por tela, e pediu: "reajuste o canva e ao aprovar avançamos para o plano". O canvas foi reajustado (versão 5, um clipe por tela). Falta a aprovação dela dos clipes e do look de cor, versões mobile, e só então o código.

---

## 2. LINHA DO TEMPO DO PEDIDO (o que a Paula disse, em ordem, com o que importa de cada fala)

1. Redesenhar o portfólio inspirado em cartooneast.in; personagem real (a Paula), vídeo reagindo ao scroll.
2. Rejeitou personagem desenhado em código, mascote ilustrado externo, boneco peludo; MVPs de pessoa recortada e objeto 3D descartados. Aprovou a colagem editorial (moldura vertical de câmera, bloco preto deslocado, círculo vermelho, etiquetas de código, REC e cantos).
3. "EU AMEIIIII TA MUITO BOM, CLAUDE VC ARRASOU PODE SEGUIR" (aprovou a colagem/hero e deixou seguir).
4. Pediu: link local do vídeo; edição para melhorar imagem e principalmente iluminação ("parecer mais profissional"); um frame em alta qualidade para a foto do LinkedIn; uma opção de capa do LinkedIn. (Interrompido; ver seção 9.)
5. "não gostei mt da home pq ela não implementa a ideia original dos textos mais enxutos da referencia... quero muito continuar com o chat para os feedbacks... consegue adaptar ele para a atual identidade?"
6. "se for preciso, acesso novamente o link da referencia e estude design, ux, ui, fluxo, mecanismos de design comportamental."
7. "o vídeo deve responder ao scroll... preciso ver a versão da home completa web acessível."
8. Screenshot do hero: "o espaçamento entre o vídeo e o texto ta muito grande; estudar espaçamentos da referência; como está o responsivo da referência; atualizar skills e instruções do projeto; expandir a home; a versão acessível, em vez de frame com careta estranha, que seja pelo menos mais bonitinha, com os elementos geométricos só que sem o motion."
9. "vc não implementou a referencia corretamente... palestras/experiências poderiam ser como a sessão da referência que usa os cards; trajetória poderia usar os logos fazendo o caminho como uma trilha... analise melhor a referência e planeje melhor a execução."
10. Regras novas: "no plano sempre pense na versão sem acessibilidade e com acessibilidade; quando o site for acessado com NVDA ou dispositivo assistivo, já sugira a mudança para o modo acessível; deixe lá em cima junto com a bandeira do inglês (que você retirou e precisamos manter a versão em inglês) um botão indicando a versão web acessível; adicione ao plano e comece com o canva para aprovação; limpe o que não foi aprovado do canva; se for mais token friendly inicie um novo canva."
11. Sobre o board da Trajetória: "por que repetimos o mesmo vídeo em todas as sessões? a gente precisa variar assim como na referência... não gostei muito desse, consegue sugerir por escrito outras ideias?"
12. "você também adicionou a questão de edição profissional da imagem do vídeo e iluminação? / Mapa de metrô gosto! / Vídeos diferentes por tela legal! só lembre que eu tenho que aprovar..."
13. "certo, reajuste o canva e ao aprovar avançamos para o plano."
14. "ei! no plano estão as coisas pro linkedin?" (resposta: só havia uma linha; agora há seção própria, ver seção 9 e o plano).
15. Último pedido: atualizar instruções, contexto, skills e entregar esta documentação.

---

## 3. REGRAS PERMANENTES DE TRABALHO (valem para qualquer chat)

1. SEMPRE duas versões: toda tela, componente, decisão, teste e entrega existe em COMPLETA e ACESSÍVEL. Nada é aprovado só em uma.
2. A Paula APROVA todo vídeo, foto, cena, frame e cor antes de entrar no site. Nunca usar mídia nova sem mostrar.
3. Mostrar no canvas antes de implementar. Código só na branch `homolog`. Sem push sem pedido explícito.
4. Não desenhar personagens em código. Partir de fotos e vídeos reais da Paula.
5. Textos: sem travessão (—), sem adjetivos de hype, sem aberturas genéricas. Texto enxuto como a referência.
6. Não inventar conteúdo. Feedbacks vêm do arquivo real `feedbacks.js`; nada de nomes/depoimentos novos. Consultoria sem descrições inventadas.
7. Mídia leve (WebP/AVIF; `hero.png` de 17 MB precisa ser reduzido).
8. Manter i18n pt-BR/en (inclui seletor de idioma com bandeiras), PostHog, banner LGPD e testes E2E (Playwright).
9. Não mexer em `.next`, `out`, `node_modules`, `.env.local`.
10. Vídeos originais em `/Users/paulaallemand/Downloads/Videos` são SOMENTE LEITURA. Saídas de teste em `Downloads/Videos/_amostras/` (a Paula pode apagar).
11. Não inferir/falar de dados sensíveis dela; não publicar nada fora do que ela pediu.
12. Ao mudar o canvas: manter só o que está aprovado ou em aprovação. O canvas antigo (V6mz…) fica intacto até ela pedir para apagar; perguntar antes de deletar.

---

## 4. IDENTIDADE VISUAL (tokens)

| Token | Valor |
|---|---|
| Fundo | `#f6f6f4` (off-white) |
| Tinta | `#1a1a1a` |
| Texto cinza | `#4a4a4a` (a referência usa `#6b6b6b` para apoio) |
| Acento | `#d4332f` (vermelho). Só em fundos/texto grande. Texto pequeno vermelho: `#c42a27` (contraste) |
| Fonte | Quicksand 400/500/600/700 (Google Fonts) |
| h1 | 80px / 1.02 / 700 |
| h2 | 60px |
| Itens de lista | 28 a 30px, passo ~68px |
| Quadro de vídeo (desktop) | 320x569, raio 26, à esquerda (left 150 na tela 1420x720), texto começa ~660px |
| Colagem | bloco preto deslocado, círculo vermelho 96px, 3 chips de código, REC + cantos brancos 3px |
| Cartões do baralho | 276x372, raio 22, leque de 4 cartões brancos |
| Metrô | linha 6px; estações: círculo branco com borda preta, última vermelha; chips de logo brancos 56px de altura; parcerias 34px em cinza |
| Menu | tela cheia preta, links gigantes em maiúsculas (TRABALHO, TRAJETÓRIA, PALESTRAS, FEEDBACKS, CONTATO) + Fechar |
| Botão flutuante | pílula "Baixar CV" |

A paleta antiga (marsala, Inter, ARQ Finance) está SUBSTITUÍDA.

---

## 5. ANÁLISE DA REFERÊNCIA (cartooneast.in) MEDIDA AO VIVO

- 5 seções de 100vh com `scroll-snap-type: y mandatory`.
- 7 camadas de vídeo: 1 de tela cheia fixo (o personagem; clipe muda por tela e responde ao scroll) + 3 vídeos pequenos nos cartões + outros.
- Texto sempre do lado oposto ao personagem. Desktop: h1 80px/1.0/700, "Oi," 30px, texto alinhado à direita, max-width 56rem, padding direito 96px, nome 8px abaixo do título, h2 60px, itens de lista com passo ~68px.
- Texto enxuto: "Oi, / Eu desenho. / Marcas crescem. Simples." + nome + cargo. Works = só nomes com ícone de pasta (acordeão que abre com arquivos filhos). Journey = trilha pontilhada com logos + "Notable Colabs" em cinza. Cartões = baralho com cartões brancos em leque, arrastável (cursor grab) com vídeos em loop. Fim = "Você chegou ao fim. Ou ao começo.", e-mail grande, redes em círculos pretos, botão flutuante "Download Resume". Menu = tela preta, links gigantes em maiúsculas.
- Breakpoint: Tailwind `lg`. Mobile: texto centralizado na metade superior (50vh), personagem na metade inferior, h1 48px.
- LIMITAÇÃO: o `resize_window` do Chrome não alterou o viewport, então o mobile da referência foi INFERIDO pelas classes Tailwind (não renderizado). Validar no novo chat se possível.

---

## 6. MAPA REFERÊNCIA PARA O SITE DA PAULA (6 telas)

1. HERO: "Oi," / "Tecnologia para todas as pessoas." / "Paula Allemand" / "Engenheira de Software" + botões. Vídeo: hero.
2. TRABALHO (pastas-acordeão): Consultoria [Automação e IA, Fale comigo]; Trilhas [Plataforma de estudo, Aprenda grátis]; Projetos [Trilha, Plataforma Financeira, Baixada Vacinada, Travel Mapper]; Currículo (PDF) como arquivo solto. `aria-expanded`, estado aberto por pasta. Vídeo: work.
3. TRAJETÓRIA (MAPA DE METRÔ, escolhido por ela): linha única em duas fileiras, caminho `M40,100 H600 Q640,100 640,140 V250 Q640,290 600,290 H40`. 6 estações: USP, reprograma (+ Minas, Estação Hack no texto), Itaú, BV, Tera, BTG Pactual (chip de texto, terminal vermelho porque o logo não existe). Cada estação: logo em chip branco, ano, cargo. Linha de parcerias em cinza embaixo (Google, UNESCO, change.org, McKinsey, JS Conf, Habits). Vídeo: path.
4. PALESTRAS/EXPERIÊNCIAS (baralho): 4 cartões em leque + cartão de topo com foto; arrasto (onMouseDown/Up); botões anterior/próximo; legenda `aria-live`; 8 fotos (tera, programaria, estação hack, hackathon, unesco, wf-tech, google.org, DPW); números 4k+ e 400+. Vídeo: talk.
5. FEEDBACKS (chat): janela branca, borda preta, sombra deslocada, pill LIVE vermelha, mensagens entram uma a uma (`.msg` com atraso), indicador de digitação, `role="log"`. Mostra 5 dos 24 depoimentos reais de `public/js/feedbacks.js` (no código, usar todos, nunca inventar). Vídeo: fb.
6. FIM: "Você chegou ao fim. Ou ao começo." + "Fale comigo" + círculos LinkedIn/GitHub. Vídeo: end (PLACEHOLDER, cena de tchau ainda não existe).

Cabeçalho em TODAS as telas: logo, PT | EN com bandeiras (SVG inline), botão "Versão acessível" (aria-pressed, ícone universal-access), Menu. Mais: link "Ir para o conteúdo", menu como diálogo, "Baixar CV" flutuante.

---

## 7. ACESSIBILIDADE (obrigatória, por componente)

- Não existe API confiável para detectar leitor de tela. Estratégia: (a) faixa como PRIMEIRO item da ordem de leitura: "Usa leitor de tela ou prefere uma página mais simples? Ative a versão acessível." com "Ativar" e "Agora não"; (b) ativação automática por `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`; (c) escolha lembrada em `localStorage` (sempre try/catch); (d) link "Ir para o conteúdo".
- Versão acessível: sem scroll-snap, sem vídeo (still), sem animações (`.simple *{animation:none !important}`, `.simple .msg{opacity:1 !important}`), sombras removidas, geometria estática mantida, fundo branco, texto preto.
- Componentes: pasta com `aria-expanded`; baralho com botões/teclado + `aria-live`; metrô como `<ol>` cronológica com linha decorativa `aria-hidden`; chat `role="log"`; menu como diálogo com foco preso e botão Fechar; vídeo mudo, `aria-hidden`, `tabindex=-1`.
- Mínimo WCAG 2.2 AA: contraste 4.5:1, foco visível, alvos de 44px, h1 único, landmarks, alt nas fotos, teclado completo.
- Validação obrigatória antes de dar por pronto: axe, teclado, NVDA, VoiceOver, zoom 200%, 390px, Lighthouse.
- i18n: textos em pt-BR e en; seletor de idioma (com bandeiras) permanece.

---

## 8. VÍDEO E MÍDIA

### 8.1 Fontes (somente leitura em `/Users/paulaallemand/Downloads/Videos`)
- `A001_07261550_C027.mov` 1920x1080, 61 s, rotação 90 (fundo liso claro, blusa preta). Hero (janela 49 a 53 s; evitar a partir de 53,5 s). Também fonte do sorriso (still em t=3,06 s do clipe) e candidato a LinkedIn.
- `IMG_6904` (73 s): escritório, notebook, digitando, coque. Candidato Trabalho. Cuidado: em quadros posteriores aparece séria/mão na boca.
- `IMG_8981` (350 s): lenço vermelho, anotando/digitando; no meio há caneta na boca. Trajetória/Trabalho.
- `IMG_7184` (203 s): parede cinza, batom, segura um tubo de batom. Palestras/Feedbacks.
- `IMG_8238` (76,7 s): blazer vermelho, cadeira, gesticulando. Palestras.
- `IMG_0192` (14,6 s): instável, câmera baixa; provável descarte.
- `77B84FF7….MP4` (4K, 10 s): bastidor de foto; a conferir.

### 8.2 Clipes por tela (versão atual no canvas, EM APROVAÇÃO)
| Tela | Clipe | Cena |
|---|---|---|
| 1 Hero | hero.mp4 | A001, fundo claro, blusa preta, mão no queixo |
| 2 Trabalho | work.mp4 | escritório, notebook, óculos transparentes, coque |
| 3 Trajetória | path.mp4 | anotando no caderno, lenço vermelho |
| 4 Palestras | talk.mp4 | blazer vermelho sentada, gesticulando |
| 5 Feedbacks | fb.mp4 | segura objeto pequeno e fala |
| 6 Fim | end.mp4 | PLACEHOLDER (A001, 44 a 47 s); falta cena real de tchau |

Cada um com still próprio (`still_<nome>.webp`). Lacunas: gravar 4 a 6 s extras (tchau/joinha para o Fim; mão no coração/riso para Feedbacks; apontar para o lado para Trajetória), mesmo fundo e luz.
Arquivos prontos na máquina dela: `/Users/paulaallemand/Downloads/Videos/_amostras/sc/` (hero.mp4, work.mp4, path.mp4, talk.mp4, fb.mp4, end.mp4, still_{hero,work,path,talk,fb,end}.webp, sheet.jpg) e `_amostras/web2/` (logos e fotos), `still_smile.webp`, `scrub.mp4`.

### 8.3 Tratamento de imagem/luz (PROFISSIONAL, a aprovar)
Cadeia ffmpeg testada (look sutil, pele mais quente):
`hqdn3d=2:1.5:3:3,colortemperature=temperature=6200,curves=all='0/0 0.2/0.23 0.5/0.57 0.8/0.84 1/1',eq=contrast=1.06:saturation=1.1:gamma=1.04,unsharp=5:5:0.7:5:5:0.0,scale=540:960,fps=24`
Loop ping-pong: `split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1`. Scroll scrubbing: all-intra (`-g 1`) para busca por quadro (~2,4 MB no teste do hero).
Notas ffmpeg: fontes HEVC; `-ss` antes de `-i`; rotação aplicada automaticamente; usar `xargs -P4` e timeouts; vídeo mudo.
Próximo: aprovar o look, aplicar o MESMO LUT a todos os clipes, ajustar exposição por clipe (luz de teto dura), estabilizar se usar câmera baixa, exportar all-intra para scroll e MP4/WebM leve para autoplay, gerar stills WebP.

### 8.4 Logos e fotos (em `_amostras/web2/`; origem no repo `public/img/...`)
Logos: itaú, bv, tera, reprograma, minas, estação hack, usp, google, unesco, change.org, mckinsey, js-conf, habits. ATENÇÃO: o arquivo `download.png` tratado como "BTG" é na verdade o logo do ITAÚ. O logo do BTG Pactual NÃO existe no repo; mostrar wordmark de texto até a Paula fornecer. PrograMaria é SVG (não foi usado como imagem).
Fotos do baralho: tera, programaria, estação hack, hackathon, unesco, wf-tech, google.org, DPW.

---

## 9. LINKEDIN (foto de perfil e capa) — SEÇÃO PRÓPRIA

Pedido da Paula: (1) um frame em alta qualidade para a foto de perfil, (2) uma opção de capa. Ambos saem do MESMO tratamento de cor/luz do vídeo e só entram depois da aprovação dela.
- Foto de perfil: extrair de A001 (1920x1080, rotação 90, então o quadro útil é vertical) frames em que ela sorri/olha para a câmera (o still do sorriso está em t=3,06 s do clipe hero), recorte quadrado centrado no rosto (mínimo 800x800, ideal 1080x1080), aplicar a cadeia da seção 8.3 em qualidade máxima (sem `scale=540`, sem redução de fps), exportar PNG/JPEG qualidade 95. Seis frames em 1920x1080 já foram extraídos; falta ela escolher.
- Capa: 1584x396 (4:1). Usar a colagem da identidade (bloco preto, círculo vermelho, chips de código) com um recorte do vídeo A001 em paisagem; manter o rosto fora das zonas cobertas pela foto de perfil (canto inferior esquerdo) e do botão em telas pequenas. Oferecer 2 opções.
- Status: PAUSADO (o fluxo foi interrompido em 28/10 durante a escrita de `li_sheet.jpg`). Retomar após aprovação do look.

---

## 10. CANVAS (design) E ASSETS

- Canvas NOVO (v2, limpo): https://claude.ai/artifact/79Vr5ALhEcrufZT4A4D6Un (versão 5). Tipo "Design" (canvas.json v3). Raiz local do build nesta sessão: `/tmp/claude-0/-home-claude/bbea1574-22da-5340-98f7-32405cdace0d/scratchpad/c2/` (efêmera; não depender).
- Estrutura: `Page.dc.html` (componente único 1420x720 com props `screen` 1-6, `simple`, `banner`) + wrappers `Main.dc.html` (tela 1 completa com faixa de leitor de tela), `S2..S6.dc.html` (completas), `S1s..S6s.dc.html` (acessíveis). Posições: completas x 0/1500, y 0/840/1680; acessíveis x 3100/4600.
- Formato Design Component: `<x-dc>`, `<helmet>`, buracos `{{dotted.lookup}}`, classe `DCLogic` com `renderVals()`/`state`/`setState`, `<sc-if>`/`<sc-for>` com atributos hint, `<dc-import name="Page" ...>`; props vêm como strings.
- Canvas ANTIGO (https://claude.ai/artifact/V6mzCHMEHrG3XYMZuJY2wQ, versões até 12): MVPs, personagens rejeitados, protótipos Home/HomeM/HomeFull/HomeMFull/HomeSimples/HomeMSimples (gerados por gen/build2.py). Mantido intacto; perguntar antes de apagar.
- Assets no canvas novo (IDs `/_blob/<id>`; só valem dentro desse artifact):
  - Clipes: hero f2289751db0472d64c2104421136f3a0; work 687d55b85bf10627e9e2b9ee84415a1a; path 325930acc8bb8b8d185a66fc217e6d03; talk 8392ea70c555855c4ee13bf00f72ca36; fb 0658a186d7aa984d7a4bc14a98114399; end 82d890f56d08d086f08c9fe0e4c89c1a.
  - Stills: hero 1e27c6c0d603849adbca56ffe6ad057d; work 19cf18b6042315762bc112990bbe8240; path d3237d4f7931b09357fa9c6865b00ccd; talk 081a9bb75a256123a5b47d3965ef63f7; fb f04f0e59e7395e36940205fc4dfc7899; end de033fad578be3a0efd2954a5d55dba7; sorriso 67382e7bf593c489760140c4c076c184 (usado como still do hero acessível); scrub.mp4 4d3986e7e36e2ccb381bcf4f91d6da44; poster antigo 73b9ca1dd2bd91a0356f9799475cc07a.
  - Para reimplementar no código real, use os arquivos originais em `_amostras/` (não os IDs).
- Comportamento no canvas: completa usa `<video autoplay muted loop playsinline>` por tela (demonstração; no site real o vídeo é scrubbed pelo scroll); acessível usa o still (hero = sorriso; demais = still da cena).

---

## 11. ARQUITETURA PROPOSTA PARA O CÓDIGO (homolog)

- Componentes React por seção: `Header`, `A11yBanner`, `MenuDialog`, `CVButton`, `CharacterFrame`, `Hero`, `WorkFolders`, `MetroMap`, `CardDeck`, `FeedbackChat`, `EndScreen`.
- Hook `useScrollScrub(videoRef)` (vídeo all-intra, `currentTime` por progresso do scroll, rAF + lerp, preload) e troca de clipe por seção (crossfade); desligado na versão acessível e com `prefers-reduced-motion`.
- Contexto `SimpleModeProvider` (estado, localStorage com try/catch, media queries, classe `.simple` no root).
- i18n pt-BR/en reaproveitando a infra existente; `feedbacks.js` como fonte dos depoimentos.
- Scroll-snap só na versão completa e `lg` para cima; mobile com tela dividida (texto no topo 50vh, quadro embaixo), h1 48px.
- Mídia: WebP/AVIF, vídeo MP4/WebM leve, `poster`, `preload="metadata"` fora da tela atual, lazy.
- PostHog: eventos de abrir pasta, trocar versão acessível, trocar idioma, baixar CV, arrastar baralho. LGPD banner preservado.
- Testes Playwright E2E: navegação por teclado, toggle acessível (aria-pressed), idioma, menu (foco preso/Esc), acordeão, baralho (botões), chat, mobile 390px, `prefers-reduced-motion`.
- Páginas legadas HTML (consultoria, trajetoria.html, experience.html): decisão pendente entre migrar para React ou só aplicar CSS novo.

---

## 12. ORDEM DE EXECUÇÃO

1. (Feito) Canvas v2 limpo com 12 telas desktop e um clipe por tela.
2. APROVAÇÃO da Paula: mapa de metrô (ok), look de cor/luz, cada clipe por tela, ressalvas de cena (seção 13).
3. Versões MOBILE (390px) das 12 telas no canvas, aprovação.
4. Pipeline de mídia (aplicar LUT único, all-intra, stills, logos, fotos otimizadas).
5. Código na homolog: componentes, hook de scrub, i18n, PostHog, LGPD, E2E.
6. Auditoria de acessibilidade (axe, teclado, NVDA, VoiceOver, 200%, 390px, Lighthouse).
7. Consultoria e Trilhas na nova identidade + correção do responsivo das trilhas.
8. LinkedIn (foto e capa) em paralelo, com aprovação.

---

## 13. PENDÊNCIAS E DECISÕES ABERTAS

- Aprovar clipes por tela e o look de cor. Ressalvas honestas: nem todo clipe é favorável (IMG_6904 sério/mão na boca em quadros posteriores; IMG_8981 caneta na boca no meio; IMG_7184 segura tubo de batom; IMG_0192 instável). "Fim" não tem cena real; gestos de Trajetória e Feedbacks faltam.
- E-mail público e cidade para a tela final.
- Logo do BTG Pactual.
- Gravações extras (tchau/joinha, riso/mão no coração, apontar).
- Cor dos logos (padrão cinza com cor opcional ao passar o mouse).
- Confirmar ordem do menu e texto da faixa de acessibilidade.
- Migrar ou não páginas HTML legadas.
- Foto e capa do LinkedIn (seção 9).
- Perguntar antes de apagar o canvas antigo; possivelmente apagar `_amostras`.
- O campo de instrução do Project não pode ser editado por ferramenta; texto sugerido na seção 15 para ela colar.

---

## 14. ERROS JÁ COMETIDOS (para não repetir)

- Home "completa" ignorou a ideia de texto enxuto e depois componentes da referência (listas/parágrafos no lugar de pastas, baralho, trilha). Corrigido com análise profunda.
- Texto inventado em feedbacks e descrição de Consultoria: removido.
- Mesmo vídeo repetido em todas as telas: corrigido com um clipe por tela.
- Logo do BTG era o do Itaú: não usar `download.png`.
- Publicação de canvas: usar `root` = pasta pai de `project/` e `files` com caminhos `project/...`; senão o caminho servido não bate.
- Caminho SVG do GitHub saiu corrompido: usar o ícone padrão.
- Espaçamento hero: o vão entre vídeo e texto estava grande; manter quadro 320 + texto em ~660px.
- Mobile da referência foi inferido, não renderizado.
- O tipo Design pede escrever arquivos com Write (sem scripts geradores) e um board por vez.

---

## 15. TEXTO SUGERIDO PARA O CAMPO DE INSTRUÇÕES DO PROJECT (colar manualmente)

> Projeto: redesenho do portfólio da Paula Allemand (Next.js, branch homolog), inspirado em cartooneast.in. Regras: sempre duas versões (completa e acessível, sem movimento); a Paula aprova todo vídeo/foto/cor antes de entrar; mostrar no canvas antes de codar; sem push sem pedido; sem travessão nem texto de hype; não inventar conteúdo (feedbacks vêm do feedbacks.js); não desenhar personagem em código; manter PT|EN com bandeiras e botão Versão acessível no cabeçalho; sugerir a versão acessível a quem usa tecnologia assistiva. Consulte os documentos do projeto: plano-execucao-home, portfolio-identidade-visual e HANDOFF-REFATORACAO-PORTFOLIO.

---

## 16. ONDE ESTÁ CADA COISA

- Project "Portfólio" (claude.ai): `claude/plano-execucao-home.md`, `claude/portfolio-identidade-visual.md`, `claude/handoff-refatoracao-portfolio.md` (este documento).
- Repo: `CLAUDE.md` (seções "Decisões de 28/10/26 (noite)" e "Regra permanente: sempre duas versões"), `.claude/skills/portfolio-identity/SKILL.md`, `docs/HANDOFF-REFATORACAO-PORTFOLIO.md` (cópia deste).
- Canvas v2: https://claude.ai/artifact/79Vr5ALhEcrufZT4A4D6Un. Canvas antigo: https://claude.ai/artifact/V6mzCHMEHrG3XYMZuJY2wQ.
- Mídia local: `/Users/paulaallemand/Downloads/Videos` (originais, leitura) e `_amostras/` (derivados).

---

## 17. ESTADO DE IMPLEMENTAÇÃO (29/10/2026, madrugada)

Esta seção vale sobre as anteriores quando houver conflito. Não commitado, branch `homolog`.

### Feito
- Canvas v2 aprovado pela Paula (clipes por tela e look de cor). Regra dos símbolos geométricos por seção registrada no doc de identidade do Project e aplicada no código.
- Acesso concedido ao repositório e a `Downloads/Videos` (só leitura).
- Mídia all-intra em `public/media/`: `hero|work|path|talk|fb|end-scrub.mp4` (540x960, `-g 1`, `-an`, CRF 23, 2,4 a 3,8 MB cada) e `still-<cena>.webp`. Todos decodificam sem erro.
- `lib/feedbacks.ts`: 24 depoimentos reais copiados de `public/js/feedbacks.js`.
- Nova home em `app/home/`:
  - `copy.ts`: textos PT/EN, parceiros, fotos do baralho.
  - `HomeExperience.tsx`: seis cenas (hero, trabalho, trajetória, palestras, feedbacks, fim), cabeçalho com PT|EN, "Versão acessível" (aria-pressed), menu em diálogo com foco preso e Esc, faixa de sugestão como primeiro item da ordem de leitura, scrub do vídeo pelo progresso da cena, chat com mensagens em sequência.
  - `home.css`: tokens, moldura com símbolos por cena, mobile em coluna (texto no topo, quadro sticky embaixo), versão acessível sem movimento.
- `app/page.tsx` e `app/[locale]/page.tsx` renderizam `HomeExperience`.
- `Header.tsx` e `Footer.tsx` retornam `null` nas rotas da home (`/`, `/pt-BR`, `/en`). As demais páginas não mudaram.
- `npx tsc --noEmit` passa sem erros.
- `next build --webpack` compilou e passou pela checagem de TypeScript. Travou na coleta de dados das páginas em duas tentativas (a segunda não concluiu por causa do processo em segundo plano). Não se sabe ainda se é problema do código ou do ambiente.

### Não feito
- Nenhuma verificação visual: sem captura em desktop nem em 390px.
- Sem teste de teclado, NVDA, VoiceOver, zoom 200%, axe ou Lighthouse.
- Sem Playwright (`npm run test:e2e`). Os testes antigos podem quebrar pela troca da home.
- Versões mobile das 12 telas no canvas (etapa 3 do plano) foram puladas por pedido de implementação direta. Precisam de aprovação da Paula.
- Consultoria, Trilhas, páginas HTML legadas (`consultoria`, `trajetoria.html`, `experience.html`) e LinkedIn (foto e capa).
- Commit: nada foi commitado nem enviado.

### Pendências de conteúdo (não inventar)
- Anos e cargos da trajetória: os cartões mostram só logo e nome.
- Logo do BTG Pactual: uso texto simples.
- E-mail público e cidade para o Fim: não estão na home.
- Cena de tchau para o Fim: usa `end-scrub.mp4`, que é o placeholder (A001, 44 a 47 s).
- Parceiros da trajetória: sem ordem ou link definidos.

### Comandos para rodar localmente (no Mac da Paula, dentro do repositório)
- Branch de trabalho: `feat/home-v2` (criado a partir da `homolog`, com as mudanças não commitadas). Nada commitado.
- Build: `cd ~/paulaisdev.github.io && NEXT_TELEMETRY_DISABLED=1 npx next build --webpack 2>&1 | tail -80`. **Passou em 29/10 (00:13): compilou, TypeScript ok, 37 páginas geradas, incluindo `/pt-BR` e `/en`.** A pasta `out/` é regenerada, mas está no `.gitignore` e não entra em commit.
- Dev server para inspecionar a home: `cd ~/paulaisdev.github.io && npx next dev --webpack -p 3123` (abre em http://localhost:3123). Checar: desktop (moldura, símbolos por seção, vídeo com scroll), versão acessível (botão do topo) e 390px.

### Regra de trabalho nova (29/10)
- Comandos que demoram (build, dev server, testes E2E): o agente não roda. Passa o comando para a Paula e atualiza a documentação enquanto ela roda.
- Trabalho em branch próprio (`feat/home-v2`), não na `homolog` direto.

## 18. REVISÃO DE 29/10 (00:18 em diante)

Feito, com base nos pedidos da Paula durante a revisão visual:
- Hero: "Oi," removido.
- Hero: `public/media/hero-scrub.mp4` cortado para começar em 2s (sai a careta de bico e olhos semicerrados dos primeiros 2s). Ainda sem revisão completa do resto do clipe.
- Trabalho: still e clipe trocados por trecho de IMG_6904. `still-work.webp` é o quadro de 46s (olhar para o lado). `work-scrub.mp4` vai de 42s a 47s (queixo, olhar para baixo, olhar para o lado). Antes, o clipe usado tinha ela olhando para cima em todos os quadros. Mesmo tratamento de cor aprovado, 540x960.
- Trajetória: chips trocados por "git log" e "--oneline". Estações alinhadas em grade de 3 colunas, com largura fixa.
- Palestras: cards com título e descrição (textos que já estão no site), link "Ver mais" quando existe. Versão completa: arrastar ou clicar no cartão, sem botões. Versão acessível: botões Anterior e Próximo.
- Símbolos e etiquetas: entram de partes diferentes da tela conforme o scroll (variável `--p` por cena, só na versão completa).
- Parceiros: coloridos. Cinza só no hover.
- Espaçamentos: revisados (cabeçalho, colunas, títulos, CTAs, chat, redes do Fim).
- Pendentes desta rodada: revisão visual de tudo no navegador. Caretas: revisão feita só pelas folhas de contato. `fb` e `end` têm quadros com olhos semicerrados que não foram removidos.
- `npx tsc --noEmit` passa após essas mudanças.
