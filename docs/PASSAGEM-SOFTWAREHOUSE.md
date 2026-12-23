# Nautis Floripa — site: documento de passagem para a software house

Atualizado em 08/12/2026.

Este repositório é o **site comercial** do Nautis Floripa. O **app** e o **Backoffice** estão em outro repositório: `evandrovolante/nautis-floripa`, com documento de passagem próprio em `docs/PASSAGEM-SOFTWAREHOUSE.md`. Leiam os dois: o site usa a mesma marca, os mesmos ícones e o mesmo conteúdo do app.

## 1. O que é

Site para apresentar Florianópolis pelo mar e gerar contatos pelo WhatsApp (48) 99688-0042. A pessoa explora a ilha de dois jeitos, **por região** ou **por interesse**, sempre com o mapa ao lado dos resultados. Cada lugar, experiência, roteiro e ponto de embarque tem uma página de detalhes com contato e link para o app.

O fluxo, os textos e o visual estão **aprovados**. Usem este código como especificação funcional e visual.

## 2. O que já está pronto e o que é provisório

| Item | Situação | O que fazer |
|---|---|---|
| Fluxo, telas, textos e visual | Pronto e aprovado | Manter |
| Conteúdo (62 lugares, 13 experiências, 9 roteiros, 6 embarques, 4 regiões, 10 interesses) | Real, importado do app | Passar a ler do mesmo banco do Backoffice |
| Contato | Botões abrem o WhatsApp com mensagem pronta e o nome do item | Manter como alternativa |
| **Reserva e pagamento** | **Não existe no site** | **Implementar (seção 6)** |
| Operadores parceiros | Estrutura pronta, **lista vazia de propósito** | Cadastrar só empresas reais. Aparecem sozinhos na página do item |
| Preços, vagas, avaliações | **Não existem no site, de propósito** | Só mostrar quando vierem de dados reais do Backoffice |
| Favoritos | `localStorage` do navegador, sem conta | Opcional: sincronizar com a conta do app no futuro |
| Endereços das páginas | Com `#` (ex.: `#/lugar/campeche`) | Trocar por caminhos reais para SEO (seção 5) |
| Fotos | 62 fotos do Wikimedia Commons, com créditos | Trocar pelas fotos próprias (seção 8) |
| Domínio, HTTPS, segurança, estatísticas | Não configurados | Com vocês (seção 7) |

## 3. Estrutura técnica

Site estático em HTML, CSS e JavaScript puro, **sem framework e sem etapa de build**.

| Arquivo | Papel |
|---|---|
| `index.html` | Casca única: cabeçalho, rodapé e `<main id="view">`, onde as páginas são montadas |
| `css/site.css` | Todo o visual. Variáveis de cor no `:root`. Pontos de quebra em 1240, 1060, 860 e 700 px |
| `js/config.js` | WhatsApp, link do app, Navega HUB e textos das mensagens prontas |
| `js/data.js` | Conteúdo (`window.NAUTIS_DATA`). Gerado por `tools/importar_do_app.py` a partir de `data/seed.json` do app |
| `js/icons.js` | Ícones SVG do app (objeto `I`) |
| `js/app.js` | Roteador por hash, páginas (`V.home`, `V.explorar`, `V.detail`, `V.list`, `V.busca`, `V.favoritos`, `V.ajuda`, `V.sobre`), mapa, favoritos e interações |
| `assets/fotos/` e `assets/fotos/sm/` | Fotos grandes (1400 px, detalhes) e pequenas (720 px, cartões) |
| `assets/qr-app.svg` | QR code que abre o app web (https://nautis.staging.softpar.inf.br/) para instalar no celular. Se o endereço do app mudar, gerar de novo |
| `assets/map-tall.svg` | Mapa ilustrado da ilha (contorno do OpenStreetMap), o mesmo do app |
| `tools/importar_do_app.py` | Reimporta conteúdo e fotos do repositório do app |
| `tools/verificar.py` | Testes automáticos de navegação (seção 9) |

### Mapa

- Os pinos são posicionados por latitude e longitude, com a mesma projeção do app: `MAP.b = [-48.78, -48.30, -27.22, -27.88]` sobre o SVG de 560 × 868 (função `project`).
- O contorno clicável de cada região está em `regioes[].mapa.area`, nas coordenadas do SVG.
- Ao escolher uma região, o mapa aproxima nela (`viewFor`). Ao escolher um interesse, aproxima nos pontos dele (`viewForPins`).
- Pinos: lugares em azul-marinho, pontos de embarque em turquesa. Passar o mouse num cartão destaca os pinos ligados a ele.

### Rotas

| Endereço | Página |
|---|---|
| `#/` | Início |
| `#/explorar/regiao[/ID]` | Explorar por região |
| `#/explorar/interesse[/ID][?regiao=ID]` | Explorar por interesse, com filtro opcional de região |
| `...?tipo=lugar\|experiencia\|roteiro\|embarque` | Filtro por tipo dentro do Explorar |
| `#/lugar/ID`, `#/experiencia/ID`, `#/roteiro/ID`, `#/embarque/ID` | Detalhes |
| `#/lugares`, `#/experiencias`, `#/roteiros`, `#/embarques` | Listas, com `?regiao=`, `?interesse=` e `?q=` |
| `#/busca?q=`, `#/favoritos`, `#/ajuda`, `#/sobre`, `#/habilitacao` | Demais páginas |

O botão "Voltar" usa o histórico do navegador e nunca tira a pessoa do site; quando não há página anterior, vai para a página-mãe. Ao voltar, a rolagem é restaurada.

## 4. Modelo de dados (`js/data.js`) e ligação com o Backoffice

As coleções usam os mesmos ids do app. Correspondência:

| Site | App (`seed.json`) | Observações |
|---|---|---|
| `regioes` | `regions` | Inclui `mapa` (contorno e posição do rótulo) |
| `interesses` | `categories` | Só as publicadas. Ordem própria do site (`ORDEM_SITE` no importador) |
| `lugares` | `places` | `fotos` = capa + galeria. `balneabilidade` = `banho`/`banhoObs` |
| `experiencias` | `activities` | `interesses` e `regioes` são calculados no importador (o app não guarda) |
| `roteiros` | `routes` | `paradas[].lugar` aponta para `lugares` |
| `embarques` | `embarques` | Foto emprestada do primeiro destino (o app não tem foto própria) |
| `operadores` | `operators` | **Vazio no site.** Os do app são fictícios. Campos `atividades[]` e `cursos` para escolas náuticas |
| `balneabilidadeData` | `banhoData` | Data do relatório do IMA-SC mostrada na página do lugar |

**Habilitação náutica.** A página `#/habilitacao` explica as categorias da CHA e como tirar Arrais-Amador ou Motonauta em Florianópolis, com links oficiais da Marinha (conferidos em dezembro de 2026). Escolas com o campo `habilitacao` preenchido aparecem nela.

**Aulas e escolas náuticas.** O interesse `aulas` ("Aulas com instrutor") reúne as aulas experimentais de kitesurf, vela, stand up e batismo de mergulho. Escola náutica é um tipo de operador (`tipo: 'Escola náutica'`): a escola aparece sozinha em "Escolas parceiras" na página das experiências listadas em `atividades`, igual ao app.

Campos preparados em todos os itens comerciais: `parceiros` (ids de operadores) e `contato` (WhatsApp próprio, que substitui o do Nautis).

**Recomendação:** quando o Backoffice tiver banco (Supabase, conforme o documento do app), o site deve ler da mesma API, só itens com `status = publicado`. Assim o cadastro é feito uma vez e vale para o app e para o site. Até lá, `js/data.js` é o cadastro.

## 5. SEO (prioridade antes de divulgar)

Hoje o Google tende a indexar só a página inicial, porque as páginas usam `#`. Para o site aparecer nas buscas:

1. Trocar o roteador por caminhos reais (`/lugar/campeche`) com `history.pushState`, e no Netlify `/* /index.html 200`. Melhor ainda: gerar HTML estático por página (pré-renderização ou framework com SSG, como Next.js ou Astro).
2. Um `<title>` e uma `<meta name="description">` por página (o título já muda; a descrição não).
3. `sitemap.xml` com todas as páginas, `robots.txt` e `<link rel="canonical">`.
4. `og:image` com endereço completo do domínio final (hoje é relativo e não aparece ao compartilhar no WhatsApp).
5. Dados estruturados (`TouristAttraction`, `TouristTrip`) nas páginas de detalhe.
6. Remover a tag `<meta name="claude:search">` do `index.html`. Ela só servia para a prévia.

## 6. Reserva e pagamento (tarefa de vocês)

**Implementar o método de pagamento no site**, usando o mesmo gateway e as mesmas regras do app (gateway com split para o parceiro, webhook de confirmação e reembolso, voucher e check-in: ver "O que é SIMULADO" no documento do app).

Hoje o site **não oferece reserva nem pagamento**, de propósito: todos os botões comerciais dizem "Consulte disponibilidade" e abrem o WhatsApp com o nome do item. Com o pagamento pronto:

1. Na página de cada experiência e roteiro, mostrar as ofertas reais do operador, com preço, horários e vagas vindos do Backoffice.
2. O botão principal passa a ser "Reservar" e leva ao checkout (data, quantidade de pessoas, dados do comprador e pagamento por Pix ou cartão). O WhatsApp continua como alternativa.
3. Aplicar as mesmas regras do app: bloquear a venda quando o mar estiver ruim (`seaBlocked`) ou sem vagas (`seatsLeft`).
4. Enviar a confirmação e o voucher ao comprador e ao parceiro, e gravar o pedido no mesmo banco do app, para aparecer no Backoffice.
5. Atualizar Política de Privacidade e Termos (LGPD), porque o checkout coleta nome, e-mail, telefone e CPF.
6. Trocar os textos "Consulte disponibilidade" e as respostas sobre reserva da página Ajuda (`FAQ` em `js/app.js`).

## 7. Segurança, domínio e publicação

- **Ordem de lançamento:** o site leva ao app pelo botão "Abrir o app" e pelo QR code. Publiquem o site junto com o app, ou depois dele, e só com o app já sem conteúdo de demonstração: parceiros e preços fictícios e a compra simulada ("Pagamento aprovado"). Se o app ficar num endereço novo, atualizem `appUrl` em `js/config.js` e gerem de novo `assets/qr-app.svg`.
- `netlify.toml` publica a pasta raiz, sem build, e já envia `X-Content-Type-Options` e `Referrer-Policy`.
- Falta definir: domínio e HTTPS, `Content-Security-Policy` (o site só carrega fontes do Google e arquivos próprios), `Strict-Transport-Security` e `Permissions-Policy`.
- O site não coleta dados pessoais. Favoritos ficam no navegador. Com estatísticas ou formulário, incluir aviso de cookies e Política de Privacidade (LGPD), usando os mesmos dados de empresa do app.
- Estatísticas sugeridas: eventos de clique no WhatsApp (por item e por página) e no "Abrir o app". É a métrica principal do site.

## 8. Fotos e conteúdo pendente

- **Fotos repetidas:** 44 lugares têm uma só foto, e 67 dos 90 itens dividem a capa com outro item. Trocar por fotos próprias ou do Wikimedia Commons, com crédito em `creditos`.
- **Sem crédito:** a capa da Praia do Sambaqui (`st-santoantonio`) não tem autor registrado. Confirmar o autor ou trocar a foto.
- **Formatos:** as fotos são JPG otimizados. Vale gerar WebP/AVIF e `srcset`.
- **Balneabilidade:** hoje é a data do último relatório importado. O ideal é a mesma atualização semanal prevista para o app.

## 9. Qualidade e testes

Já verificado:

- Desktop (1440, 1280, 1100 px), tablet (900, 768 px) e celular (390 px), sem rolagem lateral.
- Cerca de 400 páginas percorridas: nenhuma página inexistente, link quebrado, imagem faltando ou erro de script.
- Acessibilidade básica: atalho "Pular para o conteúdo", foco visível, mapa navegável pelo teclado (Tab e Enter), textos alternativos, um `h1` por página, contraste AA nos textos.

Para rodar os testes (Python 3, Playwright e Chrome):

```
python3 -m http.server 8800
python3 tools/verificar.py http://localhost:8800/index.html
```

## 10. Contatos e links

- WhatsApp comercial: (48) 99688-0042 (`js/config.js`)
- App: https://nautis.staging.softpar.inf.br/
- Navega HUB: https://navegahubglobal.com
