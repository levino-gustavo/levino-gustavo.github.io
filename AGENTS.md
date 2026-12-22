# Coffee Time — notas do projeto

Portfólio pessoal de Gustavo Levino: uma cafeteria acolhedora que também funciona como portfólio profissional.
Site estático (React + TanStack Start + Tailwind v4), publicado no GitHub Pages.

## Comandos
- `bun install` instala; `bun run dev` roda local; `bun run build` gera o site estático em `dist/client`; `bun run test` roda os testes.
- O deploy é automático: `.github/workflows/deploy-pages.yml` constrói e publica a cada push na `main`
  (Settings > Pages > Source precisa estar em "GitHub Actions").

## Regras do projeto
- Nada de informação profissional inventada: todo o conteúdo vem do currículo ou dos projetos reais, em `src/data/*.ts`.
  Os componentes só exibem esses dados.
- Cores: só tokens semânticos (`bg-background`, `text-muted-foreground`, `--art-*`...), definidos em `src/styles.css` em oklch.
- Acessibilidade: contraste AA nos dois temas, foco visível, tudo com teclado e leitor de tela; efeitos de mouse não podem ser
  necessários para usar o site; `prefers-reduced-motion` desliga animações. Evite animações sem propósito.
- Estilo: Visual Novel (cenários) + Pixel Art (objetos e detalhes). Tom: acolhedor nos momentos temáticos, objetivo nos conteúdos profissionais.

## Tema Dia/Noite
- `data-theme` ("morning" | "night") na `<html>`; escolha salva em `localStorage` (`coffee-theme`) e aplicada por um script inline em `__root.tsx` antes da pintura.
- A troca usa View Transitions: o novo tema é revelado por um círculo que cresce a partir do interruptor (`useTheme.ts`, `data-vt`).
  Sem suporte do navegador ou com "reduzir animações": fade de cores por `@property` (2200 ms) ou troca imediata.
- Toda cor de tema registrada com `@property` precisa estar também na lista `transition-property` de `:root`, senão pula em vez de suavizar.
- `--day-k` (1 dia, 0 noite) comanda sol, lua, estrelas e luzes. A ilustração da abertura está em `HeroScene.tsx` (provisória, em vetor).

## Música
- Duas faixas autorais em `public/music/` (Dia: "goody news day"; Noite: "u've to exist"), configuradas em `src/data/tracks.ts`. Nunca toca sozinha; volume em `localStorage` (`coffee-volume`).
- O controle de volume vai de 0% a 100%, mas corresponde a 8% a 88% do volume real (`toAudioVolume` em `useAmbientAudio.ts`); para silenciar, pause.
- Um único `MusicProvider` (`MusicContext.tsx`) guarda o áudio da página; `MusicPlayer` e o bilhete "Tocando agora" usam `useMusic()`.
- `useAmbientAudio.ts` usa dois `<audio>` com crossfade entre Dia e Noite; volume e fade são independentes (mexer no volume nunca cancela a troca).
- `MusicPlayer.tsx`: disco que gira enquanto toca e mostra o nome da faixa ao passar o mouse ou focar; volume num botão próprio (sem depender de hover).
- O iOS Safari ignora `HTMLMediaElement.volume` (só vale o volume do aparelho).

## Cursor e contador de visitas
- `CustomCursor.tsx`: ponto + anel só para mouse (`hover: hover` e `pointer: fine`); no toque, com "cores forçadas" ou sem JS o cursor do sistema fica. Cores vêm dos tokens. Ele tem `view-transition-name` próprio para continuar vivo durante a revelação circular do tema. Com `prefers-reduced-motion` não há atraso nem onda.
- `VisitorCounter.tsx` + `useVisitorCount.ts` + `RollingCounter.tsx`: "Visitantes do café", número REAL vindo de um serviço gratuito de contagem (`src/data/site.ts`: endpoint, chave, liga/desliga). Soma 1 visita por navegador a cada 12 h; no localhost e em navegadores automatizados só lê. Se o serviço falhar, o contador não aparece: nunca mostre número inventado.

## Mural da seção Pessoal (quadro de pedidos)
- `PersonalBoard.tsx`: cortiça com moldura de madeira, fotos instantâneas, a comanda "Pedido nº 001", o bilhete "Tocando agora" (comanda o MESMO player do canto, via `MusicContext.tsx`) e o "Pedido especial" (`HoldButton.tsx`: segurar ~1,2 s para revelar; há um caminho sem segurar para teclado e leitor de tela).
- Todo o texto e as fotos vêm de `src/data/personal.ts`. Texto entre [colchetes] é provisório e aparece em itálico; nunca invente fatos pessoais. Para uma foto real: arquivo em `public/mural/`, `imageSrc` e `alt` (obrigatório).
- A foto "Animais" é um baralho (`AnimalDeck`): cada toque solta uma foto de `personalBoard.animals` (caem embaixo da comanda; no celular, logo abaixo); depois da quarta, tocar no baralho ou na última foto recolhe todas. Com "reduzir animações" aparecem e somem sem animação. Fotos em `public/mural/` (4:5; as de Marley e Milly têm só 150 px de largura, substitua por originais maiores quando puder).
- Bilhetes têm borda serrilhada por máscara CSS; o alfinete fica FORA do `<article>` mascarado, senão é cortado.

## Rodapé
- `CoffeeFooter.tsx`: rodapé em forma de cardápio (marca, selo "Aberto: ...", recado, colunas Navegar / Projetos no ar / Contato com pontinhos até a seta). Tudo vem de `profile`, `navItems` e `projects`; só aparece o que existe (sem blog nem newsletter). O recado é um formulário `mailto:` (abre o e-mail do visitante, nada é guardado). Atenção ao `min-w-0` nos filhos de grid, senão estoura a largura no celular.

## Tecla de rolagem
- `ScrollHint.tsx` (dentro da `HeroScene`, no canto do balcão): clicar ou apertar a seta para baixo no topo desce para `#sobre`. A seta só é capturada no topo, sem Ctrl/Alt/Shift/Meta, fora de campos e controles que usam setas (slider, select, textarea...) e depois da introdução. Some ao rolar (`inert`). Com "reduzir animações": rolagem imediata e tecla parada.

## Brinquedos em pixel art
- `PixelToys.tsx`: xícara (gole/encher), grão (moer), planta (regar) e gatinho (acordar). Tocar muda o estado com animação em dois quadros e som curto (`src/lib/sfx.ts`, sintetizado, só depois de clique); com mouse dá para arrastar pela seção (um arraste não conta como clique). Cores só por tokens do tema. Cada um tem `aria-label` com o estado atual. Para criar outro: desenhe as linhas do sprite (uma letra por cor, ver `COLORS`) e use `<Toy>`.
- `ScrambleText.tsx`: rótulo "Coffee Time: Morning/Night" que embaralha e se revela ao carregar, ao trocar de tema e ao passar o mouse.

## Componentes adaptados
- `SpringSwitch`, `MagneticLink`, `Typewriter`, `TornEdge`, `CustomCursor`, `RollingCounter`, `ScrollHint`, `ScrambleText`, os brinquedos de `PixelToys` e o menu responsivo de `CoffeeNav` foram adaptados da biblioteca aberta de
  Vitor Cavalcante Gomes (vitorcg.com.br). Mantenha o crédito no rodapé e no cabeçalho de cada arquivo.
