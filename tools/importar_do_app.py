#!/usr/bin/env python3
"""Importa o conteúdo do app Nautis Floripa para o site.

Uso:  python3 tools/importar_do_app.py CAMINHO_DO_REPO_DO_APP

Lê data/seed.json e site/index.html do repositório do app
(github.com/evandrovolante/nautis-floripa) e gera:
  - js/data.js      conteúdo do site (regiões, interesses, lugares, experiências,
                    roteiros, pontos de embarque, créditos das fotos)
  - js/icons.js     os mesmos ícones SVG do app
  - assets/fotos/   fotos otimizadas (grande e /sm para cards)
  - assets/marca/   logo e ícones do app

Depois de importado, js/data.js pode ser editado à mão: é o cadastro do site.
Rodar o script de novo SOBRESCREVE js/data.js.
"""
import json, os, re, sys, hashlib
from PIL import Image

APP = sys.argv[1] if len(sys.argv) > 1 else '../nautis-floripa'
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
seed = json.load(open(os.path.join(APP, 'data/seed.json'), encoding='utf-8'))
html = open(os.path.join(APP, 'site/index.html'), encoding='utf-8').read()
SRC = os.path.join(APP, 'site/assets')

pub = lambda xs: [x for x in xs if x.get('status') == 'publicado']

# ---- fotos repetidas (mesmo arquivo com nomes diferentes) viram uma só ----
canon, reps = {}, []
for f in sorted(os.listdir(SRC)):
    if not f.endswith('.jpg'):
        continue
    px = list(Image.open(os.path.join(SRC, f)).convert('L').resize((12, 12)).getdata())
    k = f[:-4]
    for rk, rpx in reps:
        if sum(abs(a - b) for a, b in zip(px, rpx)) / 144 < 8:
            canon[k] = rk
            break
    else:
        reps.append((k, px))
        canon[k] = k
used = set()
def foto(k):
    if not k:
        return None
    k = canon.get(k, k)
    used.add(k)
    return k
def fotos(*ks):
    out = []
    for k in ks:
        k = foto(k)
        if k and k not in out:
            out.append(k)
    return out
lines = lambda s: [l.strip() for l in (s or '').split('\n') if l.strip()]

# ---- regiões + posição no mapa (mesmas formas usadas no app) ----
m = re.search(r'const REGMAP=(\{.*?\}\});', html)
regmap = json.loads(re.sub(r'(\w+):', r'"\1":', m.group(1)).replace("'", '"'))
regioes = []
for r in sorted(pub(seed['regions']), key=lambda r: r['ordem']):
    mp = regmap[r['id']]
    regioes.append({'id': r['id'], 'nome': r['nome'], 'curto': r['curto'], 'resumo': r['resumo'],
                    'descricao': r['descricao'], 'foto': foto(r['img']),
                    'mapa': {'x': mp['x'], 'y': mp['y'], 'area': mp['pts']}})

interesses = []
ORDEM_SITE = ['ilhas', 'passeios', 'mergulho', 'aulas', 'trilhas', 'sol', 'esportes', 'natureza', 'gastronomia', 'lanchas', 'apoio']
for c in sorted(pub(seed['categories']), key=lambda c: (ORDEM_SITE.index(c['id']) if c['id'] in ORDEM_SITE else 99, c['ordem'])):
    interesses.append({'id': c['id'], 'nome': c['nome'], 'curto': c['curto'], 'descricao': c['descricao'],
                       'icone': c['icone'], 'foto': foto(c['img'])})
INT = {i['id'] for i in interesses}

places = pub(seed['places'])
PL = {p['id']: p for p in places}
lugares = []
for p in places:
    lugares.append({
        'id': p['id'], 'nome': p['nome'], 'regiao': p['regiao'],
        'interesses': [c for c in p.get('categorias', []) if c in INT],
        'resumo': p.get('resumo', ''), 'descricao': p.get('descricao', ''),
        'fotos': fotos(p.get('img'), *(p.get('fotos') or [])),
        'lat': p.get('lat'), 'lng': p.get('lng'),
        'acesso': p.get('acesso', ''), 'duracao': p.get('duracao', ''), 'dificuldade': p.get('dificuldade', ''),
        'melhorEpoca': p.get('melhorEpoca', ''), 'cuidados': p.get('cuidados', ''),
        'balneabilidade': {'status': p.get('banho', ''), 'obs': p.get('banhoObs', '')},
        'destaque': bool(p.get('destaque')),
        'parceiros': [], 'contato': None,
    })

EMB = {e['id']: e for e in pub(seed['embarques'])}
# interesse de cada experiência (o app não guarda essa ligação)
ATV_INT = {'escuna': ['passeios', 'ilhas'], 'lancha': ['lanchas', 'passeios'], 'barco-linha': ['passeios'],
           'travessia-campeche': ['passeios', 'ilhas'], 'mergulho': ['mergulho', 'aulas'], 'snorkel': ['mergulho', 'ilhas'],
           'caiaque': ['esportes'], 'sup': ['esportes', 'aulas'], 'kite': ['esportes', 'aulas'], 'golfinhos': ['natureza', 'passeios'],
           'por-do-sol': ['sol', 'passeios'], 'vela': ['esportes', 'aulas', 'passeios'], 'ostras': ['gastronomia', 'passeios']}
atividades = []
for a in sorted(pub(seed['activities']), key=lambda a: a.get('ordem', 99)):
    regs = []
    for pid in a.get('onde', []):
        r = PL.get(pid, {}).get('regiao')
        if r and r not in regs:
            regs.append(r)
    for eid in a.get('embarques', []):
        r = EMB.get(eid, {}).get('regiao')
        if r and r not in regs:
            regs.append(r)
    atividades.append({
        'id': a['id'], 'nome': a['nome'], 'curto': a.get('curto', ''), 'icone': a.get('icone', 'boat'),
        'interesses': [i for i in ATV_INT.get(a['id'], ['passeios']) if i in INT], 'regioes': regs,
        'resumo': a.get('resumo', ''), 'descricao': a.get('descricao', ''),
        'fotos': fotos(a.get('img'), *(a.get('fotos') or [])),
        'duracao': a.get('duracao', ''), 'nivel': a.get('nivel', ''), 'publico': a.get('publico', ''),
        'melhorEpoca': a.get('melhorEpoca', ''),
        'comoFunciona': lines(a.get('passos')), 'oQueLevar': a.get('levar', ''), 'seguranca': a.get('seguranca', ''),
        'lugares': [x for x in a.get('onde', []) if x in PL], 'embarques': [x for x in a.get('embarques', []) if x in EMB],
        'parceiros': [], 'contato': None,
    })

roteiros = []
for r in pub(seed['routes']):
    ints = ['passeios']
    for s in r['paradas']:
        for c in PL.get(s['local'], {}).get('categorias', []):
            if c in INT and c not in ints and len(ints) < 4:
                ints.append(c)
    roteiros.append({
        'id': r['id'], 'nome': r['nome'], 'regiao': r['regiao'], 'interesses': ints,
        'resumo': r.get('resumo', ''), 'duracao': r.get('duracao', ''), 'nivel': r.get('nivel', ''),
        'periodo': r.get('periodo', ''), 'fotos': fotos(r.get('img')),
        'paradas': [{'lugar': s['local'], 'nota': s.get('nota', '')} for s in r['paradas'] if s['local'] in PL],
        'parceiros': [], 'contato': None,
    })

embarques = []
for e in EMB.values():
    embarques.append({
        'id': e['id'], 'nome': e['nome'], 'tipo': e.get('tipo', ''), 'regiao': e['regiao'],
        'interesses': ['passeios', 'lanchas'], 'lat': e.get('lat'), 'lng': e.get('lng'),
        'horario': e.get('horario', ''), 'destinos': [d for d in e.get('destinos', []) if d in PL],
        'observacoes': e.get('obs', ''), 'fotos': [],
        'parceiros': [], 'contato': None,
    })
# foto do ponto de embarque: a do primeiro destino (o app não tem foto própria)
for e in embarques:
    dest = PL.get(e['destinos'][0]) if e['destinos'] else None
    e['fotos'] = fotos('embarque' if e['id'] == 'e-lagoa' else (dest or {}).get('img'))

emergencia = seed['settings']['emergencia']

# ---- créditos das fotos (Wikimedia Commons) ----
cm = re.search(r'const CREDITS=(\{.*?\});', html)
credits_all = json.loads(cm.group(1))
EXTRA = ['hero-manha', 'hero-dia', 'hero-tarde', 'a-campeche', 'reg-campeche', 'a-escuna', 'hero-mergulho',
         'a-pordosol', 'st-anhatomirim', 'cat-roteiros', 'reg-norte', 'reg-sul', 'reg-lagoa']
for k in EXTRA:
    foto(k)

# ---- copia/otimiza fotos ----
os.makedirs(os.path.join(OUT, 'assets/fotos/sm'), exist_ok=True)
for k in sorted(used):
    src = os.path.join(SRC, k + '.jpg')
    im = Image.open(src).convert('RGB')
    for w, q, d in ((1400, 70, 'assets/fotos'), (720, 68, 'assets/fotos/sm')):
        x = im.copy()
        if x.width > w:
            x = x.resize((w, round(x.height * w / x.width)), Image.LANCZOS)
        x.save(os.path.join(OUT, d, k + '.jpg'), 'JPEG', quality=q, optimize=True, progressive=True)
creditos = {k: credits_all[k] for k in sorted(used) if k in credits_all}
sem_credito = sorted(k for k in used if k not in credits_all)

data = {
    'regioes': regioes, 'interesses': interesses, 'lugares': lugares, 'experiencias': atividades,
    'roteiros': roteiros, 'embarques': embarques,
    'operadores': [],
    'balneabilidadeData': seed.get('banhoData', ''),
    'emergencia': emergencia, 'creditos': creditos,
}
head = '''/* Conteúdo do site Nautis Floripa.
 * Importado do app (data/seed.json) por tools/importar_do_app.py e pronto para edição.
 *
 * COMO CADASTRAR
 * - Fotos: coloque o arquivo em assets/fotos/NOME.jpg (e uma versão menor em assets/fotos/sm/NOME.jpg)
 *   e use "NOME" no campo fotos. A primeira foto é a capa.
 * - operadores: cadastre aqui só empresas reais e confirmadas, por exemplo:
 *     {id:'op-exemplo', nome:'Nome da empresa', tipo:'Escunas', cadastur:'', whatsapp:'5548999999999',
 *      instagram:'', site:'', atividades:['escuna'], cursos:'', regioes:['norte']}
 *   e ligue o id no campo "parceiros" do lugar, experiência, roteiro ou ponto de embarque.
 * - escolas náuticas: tipo:'Escola náutica', atividades:['kite','vela'] e cursos:'Aula experimental, curso completo'.
 *   A escola aparece sozinha em "Escolas parceiras" na página das experiências listadas em atividades.
 *   Se a escola forma para habilitação, use habilitacao:['Arrais-Amador','Motonauta']: ela aparece em #/habilitacao.
 * - contato: se um item tiver um WhatsApp próprio (ex.: '5548999999999'), ele substitui o do Nautis.
 * - preco / disponibilidade: deixe em branco até ter dados reais. O site mostra "Consulte disponibilidade".
 */
window.NAUTIS_DATA = '''
with open(os.path.join(OUT, 'js/data.js'), 'w', encoding='utf-8') as f:
    f.write(head + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')

# ---- ícones do app ----
im_ = html.find('const I={')
end = html.find('};', im_) + 2
sv = re.search(r'const sv=.*?;\n', html).group(0)
with open(os.path.join(OUT, 'js/icons.js'), 'w', encoding='utf-8') as f:
    f.write('/* Ícones do app Nautis Floripa (mesmo traço e desenho). Uso: I.nome */\n' + sv + html[im_:end] + '\n')

print('regiões', len(regioes), 'interesses', len(interesses), 'lugares', len(lugares), 'experiências',
      len(atividades), 'roteiros', len(roteiros), 'embarques', len(embarques), 'fotos', len(used))
print('fotos sem crédito:', sem_credito)
