# Emissão de Etiquetas 10 × 10 cm — App (PWA)

App instalável que lê o PDF da nota fiscal (DANFE) em uma pasta e emite as etiquetas 10 × 10 cm.
Funciona sem internet depois da primeira abertura (o leitor de PDF já vai junto).

## Arquivos (todos na raiz, sem pastas)
- `index.html` — o sistema (estilo, código e logo embutidos)
- `manifest.webmanifest` — nome, cores e ícones do app
- `sw.js` — service worker (cache para uso offline)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — ícones
- `pdf.min.mjs`, `pdf.worker.min.mjs` — leitor de PDF (pdf.js)
- `.nojekyll` — necessário no GitHub Pages

## Publicar (GitHub Pages)
1. Envie TODOS os arquivos acima para a raiz da branch `main`.
2. Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save.
3. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Instalar como app
- **Computador (Chrome/Edge):** botão **Instalar como app** na página, ou ícone de instalar na barra de endereço.
- **Android (Chrome):** menu ⋮ → "Instalar app" / "Adicionar à tela inicial".
- **iPhone (Safari):** Compartilhar → "Adicionar à Tela de Início".

## Uso
1. **Selecionar pasta das notas (PDF)** (no Chrome/Edge a pasta fica lembrada).
2. Digitar o número da nota → **Buscar e gerar** (lê Cliente, Pedido, P.O e Quantidade).
   **Notas agrupadas:** digite uma faixa (`757877 a 757880`) ou lista (`757877, 757879`): o sistema acha todas as notas, lê a quantidade de cada nota e gera as etiquetas da primeira à última nota de uma só vez; cada nota mantém sua própria numeração (01/10…10/10, depois 01/5…05/5) com seu pedido e P.O.
3. **Imprimir** (papel 10 × 10 cm, margens "Nenhuma", escala 100%).

Para atualizar o app depois de alterar arquivos, mude `V="etiquetas-v4"` em `sw.js` (ex.: `v2`).
