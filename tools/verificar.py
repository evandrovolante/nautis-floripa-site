#!/usr/bin/env python3
"""Testes automáticos do site Nautis Floripa.

Uso:
  python3 -m http.server 8800              (na pasta do site, em outro terminal)
  python3 tools/verificar.py http://localhost:8800/index.html

Requer: pip install playwright && playwright install chromium
Verifica: páginas inexistentes, links quebrados, imagens que não carregam, erros de script,
rolagem lateral no celular e os fluxos principais (explorar, mapa, detalhes, voltar,
favoritos, busca, filtros e mensagem do WhatsApp).
"""
import asyncio, sys, urllib.parse
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8800/index.html'
falhas = []
def ok(cond, msg):
    print(('OK   ' if cond else 'FALHA') + ' ' + msg)
    if not cond:
        falhas.append(msg)

async def percorrer(ctx):
    pg = await ctx.new_page(); erros = []; http = set()
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.on('response', lambda r: http.add(r.url) if r.status >= 400 else None)
    vistos, fila, inexistentes = set(), ['#/'], []
    while fila and len(vistos) < 250:
        h = fila.pop(0)
        if h in vistos:
            continue
        vistos.add(h)
        await pg.goto(BASE + h); await pg.wait_for_timeout(80)
        if 'não encontrada' in await pg.title():
            inexistentes.append(h)
        for l in await pg.eval_on_selector_all('a[href]', 'as => as.map(a => a.getAttribute("href"))'):
            if l.startswith('#/') and l not in vistos:
                fila.append(l)
    ok(not inexistentes, f'{len(vistos)} páginas percorridas sem página inexistente {inexistentes[:5]}')
    ok(not http, f'nenhum arquivo com erro {sorted(http)[:5]}')
    ok(not erros, f'nenhum erro de script {erros[:3]}')
    await pg.close()

async def fluxos(ctx):
    pg = await ctx.new_page()
    await pg.goto(BASE + '#/'); await pg.click('text=Explorar por região >> nth=0'); await pg.wait_for_timeout(200)
    ok(pg.url.endswith('#/explorar/regiao'), 'botão Explorar por região')
    await pg.click('.map-box .rz[data-region="norte"] polygon', force=True); await pg.wait_for_timeout(200)
    ok('/explorar/regiao/norte' in pg.url, 'clique na região do mapa')
    await pg.click('.map-box .pin >> nth=0', force=True); await pg.wait_for_timeout(200)
    ok(await pg.is_visible('.map-pop') and await pg.locator('.card.is-active').count() == 1, 'pino abre resumo e destaca cartão')
    await pg.click('.mode-switch a:has-text("Por interesse")'); await pg.wait_for_timeout(200)
    ok('/explorar/interesse?regiao=norte' in pg.url, 'troca de modo mantém a região')
    await pg.goto(BASE + '#/lugar/campeche'); await pg.wait_for_timeout(200)
    wa = urllib.parse.unquote(await pg.get_attribute('.cta-card a.btn.wa', 'href'))
    ok('wa.me/5548996880042' in wa and 'Ilha do Campeche' in wa, 'WhatsApp com o nome do item')
    await pg.click('.related .card a.stretch >> nth=0'); await pg.wait_for_timeout(200)
    await pg.click('button.back'); await pg.wait_for_timeout(200); await pg.click('button.back'); await pg.wait_for_timeout(200)
    ok('#/' in pg.url, 'Voltar não sai do site')
    await pg.goto(BASE + '#/experiencia/escuna'); await pg.click('.detail-head [data-fav]'); await pg.wait_for_timeout(150)
    await pg.goto(BASE + '#/favoritos'); await pg.wait_for_timeout(200)
    ok(await pg.locator('.card').count() >= 1, 'favoritos')
    await pg.goto(BASE + '#/'); await pg.fill('#heroQ', 'campeche'); await pg.press('#heroQ', 'Enter'); await pg.wait_for_timeout(200)
    ok(await pg.locator('.card').count() > 0, 'busca')
    await pg.goto(BASE + '#/lugares?regiao=sul&interesse=trilhas'); await pg.wait_for_timeout(200)
    ok(await pg.locator('.card').count() > 0, 'filtros da lista')
    await pg.goto(BASE + '#/'); await pg.keyboard.press('Tab'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150)
    ok('não encontrada' not in await pg.title(), 'atalho Pular para o conteúdo')
    await pg.close()

async def celular(b):
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    pg = await ctx.new_page()
    for h in ['#/', '#/explorar/regiao/sul', '#/explorar/interesse/ilhas?regiao=sul', '#/lugar/campeche', '#/roteiros', '#/ajuda', '#/busca?q=praia']:
        await pg.goto(BASE + h); await pg.wait_for_timeout(200)
        sw = await pg.evaluate('document.documentElement.scrollWidth')
        ok(sw <= 390, f'celular sem rolagem lateral em {h}')
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1280, 'height': 800})
        await percorrer(ctx); await fluxos(ctx); await celular(b)
        await b.close()
    print(f'\n{len(falhas)} falha(s)')
    sys.exit(1 if falhas else 0)

asyncio.run(main())
