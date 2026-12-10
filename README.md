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

**Dar acesso ao sócio:** no GitHub, abra o repositório → Settings → Collaborators → "Add people" e
digite o usuário dele. Depois de aceitar o convite, ele edita do mesmo jeito.

**Algo deu errado?** No Cloudflare: Workers e Pages → marka → Implantações. Em uma versão antiga,
clique nos três pontinhos → "Reverter para esta implantação" e o site volta na hora.

## Endereços

- https://markalab.com.br (domínio, DNS na Cloudflare; registro na KingHost)
- https://marka-38x.pages.dev (endereço do Cloudflare Pages, sempre funciona)

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `index.html` | Todos os textos e seções do site |
| `style.css`, `style-v2.css`, `style-v3.css`, `style-v4.css` | Visual (cores, tamanhos, animações) |
| `app.js` | Abertura com a bolinha, painel de performance (números por aba), case |
| `app-v2.js` | Janela "Ler mais" dos fundadores, logo caindo em pedaços |
| `app-v3.js` | Criação das logos no card de Branding e rodapé animado |
| `consent.js` | Aviso de cookies; carrega o pixel da Meta e a tag do Google só com o aceite |
| `app-carrossel.js` | Carrossel do portfólio (passa sozinho a cada 4,5 s, setas e bolinhas). Card novo: é só copiar um `<article class="cs">` |
| `assets/` | Fotos, logos e prints (`case-nome-desk.webp` 960x570 e `case-nome-cel.webp` 300x608) |
| `privacidade/`, `termos/`, `legal.css` | Política de Privacidade, Termos de Uso e visual do rodapé |
| `llms.txt` | Resumo do site para buscadores de IA |

**Mudou preço, plano ou pergunta do FAQ?** Troque em 3 lugares: no texto do `index.html`, no bloco
`application/ld+json` (topo do `index.html`) e no `llms.txt`.

## Pendências


O WhatsApp do botão está em `index.html` (procure por `wa.me`).

O e-mail contato@markalab.com.br fica no Zoho Mail (plano grátis, https://mail.zoho.com); o DNS dele está na Cloudflare.


- Razão social, CNPJ e endereço no rodapé (procure por `DADOS DA EMPRESA` no `index.html`) e nas páginas `privacidade/` e `termos/`.
- Pixel da Meta e tag do Google: a Política de Privacidade e o aviso de cookies já estão prontos (`consent.js`). Para ligar, preencha
  `META_PIXEL_ID` e/ou `GOOGLE_TAG_ID` no topo do `consent.js` e publique. O aviso aparece sozinho, as ferramentas só carregam
  depois do "Aceitar", e cada clique em botão de WhatsApp conta como contato. Com os dois vazios, nada aparece.
