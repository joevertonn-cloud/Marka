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
| `assets/` | Fotos, logos e prints (`case-nome-desk.webp` 960x570 e `case-nome-cel.webp` 300x608) |
| `privacidade/`, `termos/`, `legal.css` | Política de Privacidade, Termos de Uso e visual do rodapé |
| `llms.txt` | Resumo do site para buscadores de IA |

**Mudou preço, plano ou pergunta do FAQ?** Troque em 3 lugares: no texto do `index.html`, no bloco
`application/ld+json` (topo do `index.html`) e no `llms.txt`.

## Pendências

- João Félix: o card aponta para a prévia (procure por `joaofelix-previa` no `index.html`). Quando o domínio dele
  estiver no ar, trocar o link, o nome na barra do print e a linha dele no `llms.txt`.

O WhatsApp do botão está em `index.html` (procure por `wa.me`).

O e-mail contato@markalab.com.br fica no Zoho Mail (plano grátis, https://mail.zoho.com); o DNS dele está na Cloudflare.


- Instagram.
- Razão social, CNPJ e endereço no rodapé (procure por `DADOS DA EMPRESA` no `index.html`) e nas páginas `privacidade/` e `termos/`.
- Antes de instalar pixel da Meta, tag do Google Ads ou Analytics: atualizar a Política de Privacidade (ela diz que o site não usa) e incluir aviso de cookies.
