# Emissão de Etiquetas 10 × 10 cm

Sistema web (HTML, CSS e JavaScript puros, sem dependências) para emitir etiquetas de volumes
no mesmo layout do arquivo `etiqueta_p_o.docx`: Exportador, Cliente, número do pedido e P.O,
com a numeração `01/35`, `02/35`… e o logo no canto superior direito.

Cada etiqueta é impressa em uma página de **10 cm × 10 cm**.

## Como usar

1. Abra o `index.html` (ou a página publicada no GitHub Pages).
2. Preencha Exportador, Cliente, Número do pedido (opcional), P.O, total de volumes e a faixa de etiquetas (inicial e final).
3. Clique em **Gerar etiquetas** para ver o resultado e em **Imprimir** para imprimir.

Ao imprimir, escolha papel 10 × 10 cm (ou "Personalizado"), margens **Nenhuma**, escala **100%** e desmarque cabeçalhos e rodapés.

Os campos ficam salvos no navegador para a próxima vez.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos estes arquivos para a branch `main`.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. Salve. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura

```
index.html      página principal
css/style.css   estilos da tela e da impressão (10 × 10 cm)
js/app.js       geração das etiquetas e impressão
img/logo.jpg    logo Wheaton
.nojekyll       desativa o processamento Jekyll do GitHub Pages
```

## Personalizar

- Trocar o logo: substitua `img/logo.jpg` (imagem quadrada).
- Valores iniciais dos campos: edite os atributos `value` em `index.html`.
