# Emissão de Etiquetas 10 × 10 cm

Arquivo único: `index.html` (estilos, código e logo embutidos).

## Como funciona
1. Clique em **Selecionar pasta das notas (PDF)** e escolha a pasta onde ficam os DANFEs.
   No Chrome/Edge a pasta fica lembrada (será pedida só uma permissão de leitura).
2. Digite o **número da nota fiscal** (sem zeros à esquerda, ex.: `757877`) e clique em **Buscar e gerar**.
3. O sistema localiza o PDF da nota e lê:
   - **Número do pedido:** campo "NOSSO PEDIDO"
   - **P.O:** campo "PEDIDO CLIENTE"
   - **Quantidade de etiquetas:** campo "QUANTIDADE" (volumes)
4. As etiquetas são geradas (01/38, 02/38…). Clique em **Imprimir**.

Requer internet para carregar o leitor de PDF (pdf.js, via jsDelivr). Os PDFs não saem do computador.

## Publicar no GitHub Pages
Envie `index.html` e `.nojekyll` para a raiz da branch `main` e ative em Settings → Pages → Deploy from a branch → `main` / `/ (root)`.

## Imprimir
Papel 10 × 10 cm (ou "Personalizado"), margens "Nenhuma", escala 100%, sem cabeçalhos/rodapés.
