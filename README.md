# Site da Marka Lab

Site estático (HTML, CSS e JavaScript puros, sem build). Publicado no Cloudflare Pages:
cada alteração salva na branch `main` deste repositório vai ao ar sozinha em cerca de 1 minuto.

## Como editar

**Pelo navegador (mais simples):** abra o arquivo aqui no GitHub, clique no lápis ✏️, altere e clique em
"Commit changes". Em 1 minuto o site atualiza.

**Pelo computador:** clone o repositório, edite e envie (`git push`). Para ver antes de publicar:

```
python -m http.server 5518
```

e abra http://localhost:5518

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `index.html` | Todos os textos e seções do site |
| `style.css`, `style-v2.css`, `style-v3.css` | Visual (cores, tamanhos, animações) |
| `app.js` | Abertura com a bolinha, painel de performance (números por aba), case |
| `app-v2.js` | Janela "Ler mais" dos fundadores, prévia do site da Luciany, logo caindo em pedaços |
| `app-v3.js` | Criação das logos no card de Branding e rodapé animado |
| `assets/` | Fotos, logos e prints |

## Pendências

- Número do WhatsApp no botão "Falar no WhatsApp" (`index.html`, procure por `Falar no WhatsApp`).
- Instagram e e-mail de contato.
