# Nautis Floripa — site

Site comercial do Nautis Floripa: Florianópolis pelo mar, por região ou por interesse, com contato pelo WhatsApp.
App: https://nautis.staging.softpar.inf.br/ · Conteúdo e marca vêm do repositório do app (`evandrovolante/nautis-floripa`).

Site estático (HTML, CSS e JavaScript puro). Não tem etapa de build e abre em qualquer hospedagem.

**Software house:** comece pelo documento de passagem [`docs/PASSAGEM-SOFTWAREHOUSE.md`](docs/PASSAGEM-SOFTWAREHOUSE.md). Testes automáticos: `tools/verificar.py`.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página única: cabeçalho, rodapé e área onde as páginas são montadas |
| `css/site.css` | Visual (cores da marca, Poppins, desktop e celular) |
| `js/config.js` | **WhatsApp, link do app, Navega HUB e textos das mensagens prontas** |
| `js/data.js` | **Cadastro do conteúdo**: regiões, interesses, lugares, experiências, roteiros, pontos de embarque, operadores, créditos das fotos |
| `js/icons.js` | Os mesmos ícones do app |
| `js/app.js` | Páginas, mapa, busca, favoritos e navegação |
| `assets/fotos/` | Fotos grandes (detalhes); `assets/fotos/sm/` versões menores (cartões) |
| `assets/marca/` | Logo e ícones do app |
| `assets/map-tall.svg` | Mapa ilustrado de Florianópolis (OpenStreetMap), o mesmo do app |
| `tools/importar_do_app.py` | Reimporta o conteúdo do app (sobrescreve `js/data.js` e as fotos) |

## Páginas (endereços)

- `#/` início · `#/explorar/regiao/norte` · `#/explorar/interesse/mergulho?regiao=sul`
- `#/lugar/ID` · `#/experiencia/ID` · `#/roteiro/ID` · `#/embarque/ID`
- `#/lugares` · `#/experiencias` · `#/roteiros` · `#/embarques` (com filtros por região e interesse)
- `#/busca?q=...` · `#/favoritos` · `#/ajuda` · `#/sobre`

## Como cadastrar conteúdo real

Tudo fica em `js/data.js`. Cada item tem os campos:

- `fotos`: lista de nomes de arquivos em `assets/fotos/` (sem `.jpg`). A primeira é a capa. Coloque também uma cópia menor (cerca de 720 px) em `assets/fotos/sm/`. Inclua o crédito em `creditos` se a foto não for sua.
- `parceiros`: ids de `operadores`. Só aparecem na página quando existirem operadores cadastrados.
- `contato`: WhatsApp próprio do item (só dígitos, com 55 e DDD). Se vazio, usa o do Nautis.

Operador (preencha só com empresas reais e confirmadas):

```js
{id: 'op-nome', nome: 'Nome da empresa', tipo: 'Escunas', cadastur: '', whatsapp: '5548999999999',
 instagram: '', site: '', experiencias: ['escuna'], regioes: ['norte']}
```

O site não mostra preços, avaliações nem reserva/pagamento. Os botões comerciais abrem o WhatsApp com a mensagem pronta ("Consulte disponibilidade").

## Publicar no Netlify

1. Netlify → *Add new site* → *Import an existing project* → GitHub → escolha este repositório.
2. Build command: vazio. Publish directory: `.` (já definido no `netlify.toml`).
3. A cada `git push` o site é atualizado.

## Testar no computador

```
python3 -m http.server 8000
```
e abra http://localhost:8000
