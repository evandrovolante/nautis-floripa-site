/* Conteúdo do site Nautis Floripa.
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
window.NAUTIS_DATA = {
 "regioes": [
  {
   "id": "lagoa",
   "nome": "Leste da Ilha",
   "curto": "Leste",
   "resumo": "Lagoa da Conceição, praias e vilarejos",
   "descricao": "Coração do leste da ilha: lagoa de águas calmas, dunas, a Barra da Lagoa e passeios de barco pelo canal.",
   "foto": "reg-lagoa",
   "mapa": {
    "x": 404,
    "y": 478,
    "area": "380,396 440,382 470,340 492,346 456,410 430,462 404,520 362,536 348,500 366,440"
   }
  },
  {
   "id": "norte",
   "nome": "Norte da Ilha",
   "curto": "Norte",
   "resumo": "Praias, costões e mar aberto",
   "descricao": "Praias de mar calmo, trapiches movimentados e saída das escunas para as ilhas e para a Reserva do Arvoredo.",
   "foto": "reg-norte",
   "mapa": {
    "x": 392,
    "y": 300,
    "area": "272,312 300,290 335,262 398,250 418,214 440,236 468,282 494,296 470,340 440,382 380,396 330,402 292,382 282,336"
   }
  },
  {
   "id": "sul",
   "nome": "Sul da Ilha",
   "curto": "Sul",
   "resumo": "Tradição, cultura e paisagens únicas",
   "descricao": "Vilas de pescadores, fazendas de ostras e acesso de barco à Ilha do Campeche e a Naufragados.",
   "foto": "reg-sul",
   "mapa": {
    "x": 300,
    "y": 700,
    "area": "254,560 300,560 345,546 404,520 362,602 334,662 352,720 322,762 282,800 246,812 236,772 246,722 252,640"
   }
  },
  {
   "id": "centro",
   "nome": "Baía Norte",
   "curto": "Baía Norte",
   "resumo": "Fortalezas, vilas açorianas e pôr do sol",
   "descricao": "Águas abrigadas entre a ilha e o continente, com fortalezas do século XVIII e Santo Antônio de Lisboa.",
   "foto": "a-pordosol",
   "mapa": {
    "x": 212,
    "y": 372,
    "area": "160,284 212,266 272,312 282,336 292,382 316,430 292,462 252,492 200,470 162,352"
   }
  }
 ],
 "interesses": [
  {
   "id": "ilhas",
   "nome": "Praias e ilhas",
   "curto": "Praias",
   "descricao": "Água cristalina, areia branca e ilhas para visitar de barco.",
   "icone": "palm",
   "foto": "dest-campeche"
  },
  {
   "id": "passeios",
   "nome": "Passeios e roteiros",
   "curto": "Passeios",
   "descricao": "Escunas, barco de linha, golfinhos e roteiros prontos.",
   "icone": "sail",
   "foto": "a-escuna"
  },
  {
   "id": "mergulho",
   "nome": "Mergulho e snorkel",
   "curto": "Mergulho",
   "descricao": "Batismo, snorkel e a Reserva do Arvoredo.",
   "icone": "mask",
   "foto": "hero-mergulho"
  },
  {
   "id": "aulas",
   "nome": "Aulas com instrutor",
   "curto": "Aulas",
   "descricao": "Aula experimental de kitesurf, vela, stand up e batismo de mergulho, com instrutor e equipamento.",
   "icone": "people",
   "foto": "a-sup2"
  },
  {
   "id": "trilhas",
   "nome": "Trilhas e mirantes",
   "curto": "Trilhas",
   "descricao": "Caminhos a pé até praias isoladas e vistas do mar.",
   "icone": "hike",
   "foto": "t-lagoinha2"
  },
  {
   "id": "sol",
   "nome": "Nascer e pôr do sol",
   "curto": "Pôr do sol",
   "descricao": "Onde ver o sol se pôr na baía ou nascer no mar.",
   "icone": "sunset",
   "foto": "a-pordosol"
  },
  {
   "id": "esportes",
   "nome": "Esportes e aventura",
   "curto": "Esportes",
   "descricao": "Stand up, caiaque, kitesurf e vela.",
   "icone": "kite",
   "foto": "a-kite"
  },
  {
   "id": "natureza",
   "nome": "Natureza e história",
   "curto": "Natureza",
   "descricao": "Costões, fortalezas, faróis e biodiversidade.",
   "icone": "leaf",
   "foto": "cat-natureza"
  },
  {
   "id": "gastronomia",
   "nome": "Restaurantes e bares",
   "curto": "Restaurantes",
   "descricao": "Ostras, frutos do mar e restaurantes à beira d’água.",
   "icone": "fork",
   "foto": "g-ribeirao"
  },
  {
   "id": "lanchas",
   "nome": "Lanchas e jet ski",
   "curto": "Lanchas",
   "descricao": "Lancha com marinheiro, ou jet ski e barco por conta própria.",
   "icone": "boat",
   "foto": "l-lancha3"
  },
  {
   "id": "apoio",
   "nome": "Marinas e serviços",
   "curto": "Marinas",
   "descricao": "Vagas, rampas, combustível e manutenção para quem tem barco.",
   "icone": "anchor",
   "foto": "a-vela2"
  }
 ],
 "lugares": [
  {
   "id": "trilha-lagoinha",
   "nome": "Lagoinha do Leste (praia e trilha)",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "trilhas",
    "natureza"
   ],
   "resumo": "A trilha mais famosa da ilha leva a uma praia isolada entre morros.",
   "descricao": "Dois caminhos levam à Lagoinha do Leste: pelo Pântano do Sul, mais longo e dentro da mata, ou pelo Matadeiro, mais curto e íngreme pelo costão, com vista do mar aberto. A praia não tem estrutura e fica dentro de um parque municipal.",
   "fotos": [
    "t-lagoinha2",
    "t-lagoinha",
    "splash"
   ],
   "lat": -27.7735,
   "lng": -48.4855,
   "acesso": "Início no Pântano do Sul ou no Matadeiro. Em dias de mar calmo dá para voltar de barco",
   "duracao": "1h30 a 2h por trecho",
   "dificuldade": "Moderado",
   "melhorEpoca": "Primavera e outono; evite o calor do meio-dia",
   "cuidados": "Leve água e lanterna. Evite com chuva: as pedras ficam escorregadias.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "costa-lagoa",
   "nome": "Costa da Lagoa",
   "regiao": "lagoa",
   "interesses": [
    "trilhas",
    "gastronomia",
    "passeios"
   ],
   "resumo": "Vila sem carro: chegue de barco ou pela trilha e almoce à beira d’água.",
   "descricao": "Comunidade de pescadores na margem oeste da Lagoa da Conceição, acessível só pela água ou a pé. A trilha passa pela mata, por pontes de madeira e perto de uma cachoeira. Os restaurantes servem peixe e camarão quase dentro da lagoa.",
   "fotos": [
    "t-costa",
    "t-costa2",
    "a-linha2"
   ],
   "lat": -27.566,
   "lng": -48.481,
   "acesso": "Barco de linha no centrinho da Lagoa ou trilha a partir do Rio Vermelho",
   "duracao": "Meio dia",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "Confira o horário do último barco de volta.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "galheta",
   "nome": "Trilha da Galheta",
   "regiao": "lagoa",
   "interesses": [
    "trilhas",
    "ilhas"
   ],
   "resumo": "Caminho curto pelo costão da Praia Mole até uma praia preservada.",
   "descricao": "Uma das trilhas mais fáceis da ilha: cerca de 20 minutos pelo costão no canto da Praia Mole. A Galheta é uma praia sem construções, com pedras e água clara.",
   "fotos": [
    "hero-manha",
    "t-galheta2"
   ],
   "lat": -27.594,
   "lng": -48.43,
   "acesso": "Pelo canto norte da Praia Mole, na SC-406",
   "duracao": "20 a 30 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Verão",
   "cuidados": "Sem estrutura nem salva-vidas. Parte da praia é de naturismo.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "gravata",
   "nome": "Trilha e Mirante do Gravatá",
   "regiao": "lagoa",
   "interesses": [
    "trilhas",
    "natureza",
    "sol"
   ],
   "resumo": "Trilha curta entre a Joaquina e a Praia Mole, com piscinas naturais no fim.",
   "descricao": "Sobe o morro entre a Joaquina e a Praia Mole e termina numa pequena enseada de pedras com piscinas naturais. Do alto, a vista pega o mar aberto e as dunas.",
   "fotos": [
    "t-gravata"
   ],
   "lat": -27.612,
   "lng": -48.437,
   "acesso": "Início na SC-406, entre a Joaquina e a Praia Mole",
   "duracao": "30 a 40 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo, com tempo seco",
   "cuidados": "Trecho íngreme no começo; vá de tênis.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mercado-publico",
   "nome": "Mercado Público",
   "regiao": "centro",
   "interesses": [
    "gastronomia",
    "natureza"
   ],
   "resumo": "Prédio histórico no Centro com bares, peixarias e frutos do mar.",
   "descricao": "Construído no fim do século XIX, o Mercado Público reúne peixarias, bares e restaurantes em volta do vão central. É um ponto de encontro para comer frutos do mar e provar o pastel de camarão.",
   "fotos": [
    "g-mercado",
    "g-mercado2"
   ],
   "lat": -27.5972,
   "lng": -48.5535,
   "acesso": "Centro, perto do terminal de ônibus",
   "duracao": "1 a 2 h",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo; sábado de manhã é o mais animado",
   "cuidados": "Horários variam de box para box; confira antes de ir.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "campeche",
   "nome": "Ilha do Campeche",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "mergulho",
    "aulas"
   ],
   "resumo": "Águas cristalinas, areia branca e rica biodiversidade marinha.",
   "descricao": "Uma das ilhas mais famosas de Florianópolis, com águas cristalinas, areia branca, inscrições rupestres e trilhas guiadas.",
   "fotos": [
    "dest-campeche",
    "reg-campeche",
    "hero-mergulho",
    "hero-ilhas"
   ],
   "lat": -27.697,
   "lng": -48.464,
   "acesso": "Barco credenciado ou táxi náutico",
   "duracao": "Meio dia",
   "dificuldade": "Fácil",
   "melhorEpoca": "Out a Mar, pela manhã",
   "cuidados": "Área de preservação. Respeite as regras e o limite diário.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA. Costuma ter água muito limpa."
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "lagoa-conceicao",
   "nome": "Lagoa da Conceição",
   "regiao": "lagoa",
   "interesses": [
    "passeios",
    "ilhas",
    "sol",
    "esportes",
    "lanchas",
    "aulas"
   ],
   "resumo": "Passeios tranquilos pelas águas calmas da lagoa, com belas paisagens.",
   "descricao": "A lagoa mais famosa da ilha, cercada de morros, dunas e restaurantes. Barcos fazem a travessia até a Costa da Lagoa.",
   "fotos": [
    "dest-lagoa",
    "reg-lagoa",
    "th-barra",
    "a-linha2"
   ],
   "lat": -27.585,
   "lng": -48.455,
   "acesso": "Carro, ônibus ou barco pela Costa da Lagoa",
   "duracao": "2 a 4 horas",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "Movimento maior aos fins de semana.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "6 de 9 pontos próprios. Evite a Rua Orlando Carioni, a Servidão das Cicas e o posto da Rua Laurindo Januário da Silveira."
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "barra-lagoa",
   "nome": "Barra da Lagoa",
   "regiao": "lagoa",
   "interesses": [
    "ilhas",
    "gastronomia",
    "sol",
    "esportes"
   ],
   "resumo": "Mar cristalino, piscinas naturais e vilarejo de pescadores.",
   "descricao": "Vila de pescadores no canal que liga a lagoa ao mar, com piscinas naturais e a Prainha da Barra.",
   "fotos": [
    "th-barra",
    "reg-lagoa"
   ],
   "lat": -27.575,
   "lng": -48.425,
   "acesso": "Carro ou ônibus; barcos pelo canal",
   "duracao": "Meio dia",
   "dificuldade": "Fácil",
   "melhorEpoca": "Verão",
   "cuidados": "Correnteza forte no canal.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "marina-conceicao",
   "nome": "Marina da Conceição",
   "regiao": "lagoa",
   "interesses": [
    "apoio"
   ],
   "resumo": "Ponto estratégico na lagoa, com apoio completo para navegantes.",
   "descricao": "Marina completa na Lagoa da Conceição, com estrutura para embarcações, serviços e acesso aos roteiros da região.",
   "fotos": [
    "a-linha2",
    "a-vela2"
   ],
   "lat": -27.6,
   "lng": -48.472,
   "acesso": "Carro, táxi ou barco · Via SC-406",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "Horário: todos os dias, 7h às 19h.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "arvoredo",
   "nome": "Arvoredo",
   "regiao": "norte",
   "interesses": [
    "mergulho",
    "aulas"
   ],
   "resumo": "Um dos melhores pontos de mergulho do Brasil, com rica vida marinha.",
   "descricao": "Reserva biológica marinha ao norte da ilha, com águas claras e grande biodiversidade.",
   "fotos": [
    "th-arvoredo",
    "hero-mergulho"
   ],
   "lat": -27.29,
   "lng": -48.365,
   "acesso": "Somente com operadoras de mergulho credenciadas",
   "duracao": "Dia inteiro",
   "dificuldade": "Avançado",
   "melhorEpoca": "Verão e outono, com mar calmo",
   "cuidados": "Mergulho só nas áreas autorizadas; desembarque proibido.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "canasvieiras",
   "nome": "Canasvieiras",
   "regiao": "norte",
   "interesses": [
    "passeios",
    "apoio"
   ],
   "resumo": "Principal ponto de saída das escunas no Norte da Ilha.",
   "descricao": "Praia de mar calmo e trapiche de onde partem as escunas para as ilhas e fortalezas.",
   "fotos": [
    "reg-norte",
    "a-linha2"
   ],
   "lat": -27.428,
   "lng": -48.459,
   "acesso": "Pela SC-401",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "Movimento intenso na temporada.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "7 de 8 pontos próprios. O trecho em frente à Rua das Flores está impróprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "jurere",
   "nome": "Jurerê",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "natureza",
    "esportes",
    "lanchas",
    "aulas"
   ],
   "resumo": "Praia de águas calmas e o forte de São José da Ponta Grossa.",
   "descricao": "Praia de mar calmo, com a Fortaleza de São José da Ponta Grossa no canto.",
   "fotos": [
    "hero-ilhas",
    "cat-praias"
   ],
   "lat": -27.437,
   "lng": -48.497,
   "acesso": "Carro pela SC-401",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Verão",
   "cuidados": "Respeite a sinalização de banho.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "3 de 4 pontos próprios. O trecho em frente à Rua Luiz Rampa está impróprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ilha-frances",
   "nome": "Ilha do Francês",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "passeios"
   ],
   "resumo": "Pequena ilha em frente a Canasvieiras, parada das escunas.",
   "descricao": "Ilha pequena e próxima da praia, parada comum dos passeios de escuna pelo norte.",
   "fotos": [
    "cat-ilhas"
   ],
   "lat": -27.418,
   "lng": -48.468,
   "acesso": "Escunas saindo de Canasvieiras",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Verão",
   "cuidados": "Atenção às pedras no desembarque.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "santo-antonio",
   "nome": "Santo Antônio de Lisboa",
   "regiao": "centro",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "sol",
    "aulas"
   ],
   "resumo": "Vilarejo açoriano com casario histórico e pôr do sol sobre a baía.",
   "descricao": "Charmoso vilarejo açoriano, com casarios históricos, ótimos restaurantes e um visual incrível da Baía Norte.",
   "fotos": [
    "santo-antonio",
    "rot-gastro",
    "a-pordosol",
    "st-baianorte"
   ],
   "lat": -27.507,
   "lng": -48.52,
   "acesso": "Carro, táxi ou barco",
   "duracao": "2 a 3 horas",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; fim de tarde",
   "cuidados": "Movimento maior nos fins de semana.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ratones",
   "nome": "Fortaleza de Ratones",
   "regiao": "centro",
   "interesses": [
    "natureza",
    "passeios"
   ],
   "resumo": "Fortaleza do século XVIII na Ilha de Ratones Grande.",
   "descricao": "Fortaleza construída para defender a Baía Norte, restaurada e aberta à visitação.",
   "fotos": [
    "rot-volta",
    "st-anhatomirim"
   ],
   "lat": -27.474,
   "lng": -48.562,
   "acesso": "Escunas de Canasvieiras e Santo Antônio",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Primavera e verão",
   "cuidados": "Respeite os horários de visita.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "anhatomirim",
   "nome": "Ilha de Anhatomirim",
   "regiao": "centro",
   "interesses": [
    "natureza",
    "passeios"
   ],
   "resumo": "Exploração, história e praia, em área de golfinhos.",
   "descricao": "A maior fortaleza da baía, numa ilha na entrada do canal. No caminho é comum avistar golfinhos.",
   "fotos": [
    "st-anhatomirim",
    "rot-volta"
   ],
   "lat": -27.427,
   "lng": -48.565,
   "acesso": "Escunas de Canasvieiras",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Primavera e verão",
   "cuidados": "Não alimente os golfinhos.",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": true,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "beira-mar",
   "nome": "Marina Beira-Mar Norte",
   "regiao": "centro",
   "interesses": [
    "apoio"
   ],
   "resumo": "No coração de Florianópolis, com infraestrutura e serviços.",
   "descricao": "Marina urbana na Beira-Mar Norte, perto do Centro.",
   "fotos": [
    "th-marina-beiramar",
    "a-vela2"
   ],
   "lat": -27.585,
   "lng": -48.548,
   "acesso": "Av. Beira-Mar Norte",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "",
   "balneabilidade": {
    "status": "",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "pantano",
   "nome": "Pântano do Sul",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "gastronomia",
    "ilhas"
   ],
   "resumo": "Vila de pescadores e saída para a Lagoinha do Leste.",
   "descricao": "Vila de pescadores com barcos até a Lagoinha do Leste em dias de mar calmo.",
   "fotos": [
    "reg-sul",
    "cat-praias"
   ],
   "lat": -27.782,
   "lng": -48.508,
   "acesso": "Barcos no canto da praia",
   "duracao": "",
   "dificuldade": "Moderado",
   "melhorEpoca": "Verão, com mar calmo",
   "cuidados": "Mar aberto; confirme as condições.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "naufragados",
   "nome": "Naufragados (praia, trilha e farol)",
   "regiao": "sul",
   "interesses": [
    "natureza",
    "trilhas",
    "ilhas",
    "sol"
   ],
   "resumo": "Praia isolada no extremo sul, com farol e ruínas.",
   "descricao": "Praia sem estrutura no extremo sul, com o farol e ruínas de uma fortaleza.",
   "fotos": [
    "cat-natureza",
    "cat-praias"
   ],
   "lat": -27.834,
   "lng": -48.562,
   "acesso": "Barcos da Caieira da Barra do Sul, ou trilha",
   "duracao": "",
   "dificuldade": "Moderado",
   "melhorEpoca": "Verão",
   "cuidados": "Sem estrutura; leve água e protetor.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ribeirao",
   "nome": "Ribeirão da Ilha",
   "regiao": "sul",
   "interesses": [
    "gastronomia",
    "passeios",
    "natureza"
   ],
   "resumo": "Freguesia açoriana famosa pelas ostras cultivadas na baía.",
   "descricao": "Freguesia antiga com igreja colonial, casario e restaurantes de ostras.",
   "fotos": [
    "cat-passeios",
    "g-ribeirao",
    "g-ostra",
    "rot-gastro"
   ],
   "lat": -27.713,
   "lng": -48.566,
   "acesso": "Rodovia Baldicero Filomeno",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "O ano todo",
   "cuidados": "Fazendas de ostras sinalizadas; navegue devagar.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "daniela",
   "nome": "Praia da Daniela",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Mar calmo e raso na ponta noroeste da ilha, ótima para crianças.",
   "descricao": "Praia de águas tranquilas e rasas virada para a Baía Norte, com pôr do sol sobre o continente. Boa para famílias e para stand up.",
   "fotos": [
    "hero-ilhas"
   ],
   "lat": -27.452,
   "lng": -48.537,
   "acesso": "Pela SC-401 e Rua Hermenegildo Corrêa, depois de Jurerê",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Pouca sombra natural. Leve protetor e água.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "praia-forte",
   "nome": "Praia do Forte",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "natureza"
   ],
   "resumo": "Praia pequena ao pé da Fortaleza de São José da Ponta Grossa.",
   "descricao": "Faixa de areia tranquila no canto de Jurerê, com a fortaleza do século XVIII no morro. Dá para emendar banho de mar e visita histórica.",
   "fotos": [
    "hero-ilhas"
   ],
   "lat": -27.433,
   "lng": -48.522,
   "acesso": "Pelo fim de Jurerê, seguindo as placas da Fortaleza",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Estacionamento pequeno na alta temporada.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "jurere-internacional",
   "nome": "Jurerê Internacional",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "esportes"
   ],
   "resumo": "Areia larga, mar calmo e beach clubs.",
   "descricao": "Uma das praias mais procuradas do norte, com mar calmo, areia clara e estrutura de bares e beach clubs.",
   "fotos": [
    "hero-ilhas"
   ],
   "lat": -27.436,
   "lng": -48.497,
   "acesso": "Pela SC-402, entrada de Jurerê Internacional",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Muito movimento no verão; chegue cedo.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "canajure",
   "nome": "Praia de Canajurê",
   "regiao": "norte",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Trecho tranquilo entre Jurerê e Canasvieiras.",
   "descricao": "Praia pequena e mais calma, entre dois balneários movimentados. Mar sem ondas.",
   "fotos": [
    "cat-praias"
   ],
   "lat": -27.431,
   "lng": -48.476,
   "acesso": "Pela Rua Waldemar Medeiros, em Canasvieiras",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Pouca estrutura.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "cachoeira-bom-jesus",
   "nome": "Cachoeira do Bom Jesus",
   "regiao": "norte",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Praia de mar calmo e clima de bairro, ao lado de Canasvieiras.",
   "descricao": "Faixa de areia extensa e mar sem ondas, mais tranquila que a vizinha Canasvieiras.",
   "fotos": [
    "cat-praias"
   ],
   "lat": -27.423,
   "lng": -48.432,
   "acesso": "Pela SC-401 e Rua Deputado Otacílio Costa",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ponta-das-canas",
   "nome": "Ponta das Canas",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Mar calmo e um dos pores do sol mais bonitos do norte.",
   "descricao": "Praia de águas tranquilas e barcos de pesca, com vista para o pôr do sol na ponta.",
   "fotos": [
    "reg-norte"
   ],
   "lat": -27.397,
   "lng": -48.428,
   "acesso": "Pela SC-401 até a Rua Deputado Fernando Viegas",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Evite o banho perto da lagoa (foz), que está imprópria.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "Mar próprio. A lagoa ao lado da praia está imprópria."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "lagoinha-norte",
   "nome": "Lagoinha do Norte",
   "regiao": "norte",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Pequena enseada de água transparente cercada de morros.",
   "descricao": "Praia pequena e abrigada, com água clara e boa para snorkel nos cantos.",
   "fotos": [
    "reg-norte"
   ],
   "lat": -27.388,
   "lng": -48.424,
   "acesso": "Pela Estrada Jornalista Jaime de Arruda Ramos",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Estacionamento difícil no verão.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "praia-brava",
   "nome": "Praia Brava",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "esportes"
   ],
   "resumo": "Mar aberto, ondas e mata atlântica ao redor.",
   "descricao": "Praia de mar aberto, preferida por surfistas, com morros verdes nos dois lados.",
   "fotos": [
    "hero-manha"
   ],
   "lat": -27.398,
   "lng": -48.413,
   "acesso": "Pela Avenida Tom Traugott Wildi",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Ondas fortes e correntes. Fique perto do posto de guarda-vidas. A foz do rio está imprópria.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "Mar próprio. A foz do rio, no canto sul, está imprópria."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ingleses",
   "nome": "Praia dos Ingleses",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Praia longa e animada, com dunas e nascer do sol no mar.",
   "descricao": "Uma das maiores praias da ilha, com muita estrutura, dunas no canto sul e o sol nascendo sobre o mar.",
   "fotos": [
    "a-kite"
   ],
   "lat": -27.436,
   "lng": -48.39,
   "acesso": "Pela SC-403",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Não entre no mar perto da foz do Rio Capivari, que está imprópria.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "7 de 8 pontos próprios. A foz do Rio Capivari está imprópria."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "santinho",
   "nome": "Praia do Santinho",
   "regiao": "norte",
   "interesses": [
    "ilhas",
    "natureza",
    "sol"
   ],
   "resumo": "Mar aberto, dunas e inscrições rupestres no costão.",
   "descricao": "Praia de ondas com dunas e um costão que guarda inscrições rupestres de milhares de anos. Ótima para ver o sol nascer.",
   "fotos": [
    "hero-manha"
   ],
   "lat": -27.462,
   "lng": -48.377,
   "acesso": "Pela SC-406, Rua Raul Pereira Caldas",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Mar com ondas e correntes; use a área do guarda-vidas.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mocambique",
   "nome": "Praia do Moçambique",
   "regiao": "lagoa",
   "interesses": [
    "ilhas",
    "natureza",
    "sol"
   ],
   "resumo": "A maior praia da ilha, selvagem, dentro do Parque do Rio Vermelho.",
   "descricao": "Doze quilômetros de areia sem construções, com mata de restinga atrás. Mar aberto e um nascer do sol sem nada no caminho.",
   "fotos": [
    "th-barra"
   ],
   "lat": -27.51,
   "lng": -48.408,
   "acesso": "Pela SC-406, acesso principal no Rio Vermelho",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Sem estrutura em quase toda a extensão. Mar forte.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "prainha-barra",
   "nome": "Prainha da Barra",
   "regiao": "lagoa",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Pequena praia do outro lado do canal, com piscinas naturais perto.",
   "descricao": "Atravesse a ponte pênsil do canal e caminhe até essa prainha abrigada, ponto de partida para as piscinas naturais.",
   "fotos": [
    "th-barra"
   ],
   "lat": -27.58,
   "lng": -48.418,
   "acesso": "A pé pela ponte do canal da Barra da Lagoa",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Pedras escorregadias no caminho.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Pontos da Barra da Lagoa próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "praia-mole",
   "nome": "Praia Mole",
   "regiao": "lagoa",
   "interesses": [
    "ilhas",
    "esportes",
    "sol"
   ],
   "resumo": "Areia grossa, mar de ondas e parapente no morro.",
   "descricao": "Praia jovem e bonita, cercada de morros, com surf no mar e parapente decolando do alto. Bom lugar para ver o sol nascer.",
   "fotos": [
    "t-galheta2"
   ],
   "lat": -27.603,
   "lng": -48.433,
   "acesso": "Pela SC-406, entre a Lagoa e a Barra",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Ondas fortes; respeite as bandeiras.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "joaquina",
   "nome": "Praia da Joaquina",
   "regiao": "lagoa",
   "interesses": [
    "ilhas",
    "esportes",
    "sol"
   ],
   "resumo": "Dunas gigantes, surf e sandboard.",
   "descricao": "Famosa pelo surf e pelas dunas onde se pratica sandboard. O sol nasce sobre o mar.",
   "fotos": [
    "reg-lagoa"
   ],
   "lat": -27.629,
   "lng": -48.449,
   "acesso": "Pela Av. Prefeito Acácio Garibaldi São Thiago",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Correntes fortes no mar. Areia muito quente no verão.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "praia-campeche",
   "nome": "Praia do Campeche",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "esportes",
    "sol"
   ],
   "resumo": "Areia branca, mar aberto e a Ilha do Campeche no horizonte.",
   "descricao": "Praia longa e de águas verdes, com vista para a Ilha do Campeche. Nascer do sol bonito e muito espaço na areia.",
   "fotos": [
    "reg-campeche"
   ],
   "lat": -27.676,
   "lng": -48.484,
   "acesso": "Pela Av. Pequeno Príncipe ou Av. Campeche",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Ondas e correntes; fique perto dos postos.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 5 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "morro-pedras",
   "nome": "Morro das Pedras",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Praia de pedras e mar forte, com mirante na estrada.",
   "descricao": "Trecho de praia com costão de pedras e vista ampla do mar, ao lado da Lagoa do Peri.",
   "fotos": [
    "reg-campeche"
   ],
   "lat": -27.716,
   "lng": -48.505,
   "acesso": "Pela SC-406",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Mar perigoso para banho; aprecie da areia.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio, mas o mar é forte."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "armacao",
   "nome": "Praia da Armação",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "natureza"
   ],
   "resumo": "Vila de pescadores, igrejinha e saída de barcos para o Campeche.",
   "descricao": "Praia com a igreja de Sant’Ana, barcos de pesca e embarque para a Ilha do Campeche.",
   "fotos": [
    "reg-sul"
   ],
   "lat": -27.749,
   "lng": -48.505,
   "acesso": "Pela SC-406, Av. Antônio Borges dos Santos",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Evite o banho na foz do Rio Sangradouro, imprópria.",
   "balneabilidade": {
    "status": "parcial",
    "obs": "2 de 3 pontos próprios. A foz do Rio Sangradouro está imprópria."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "matadeiro",
   "nome": "Praia do Matadeiro",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "trilhas"
   ],
   "resumo": "Praia sem carro, a 15 minutos de caminhada da Armação.",
   "descricao": "Atravessa-se o rio e uma trilha curta para chegar a essa praia preservada, com ondas e morros verdes.",
   "fotos": [
    "reg-sul"
   ],
   "lat": -27.756,
   "lng": -48.498,
   "acesso": "A pé, pela trilha no canto sul da Armação",
   "duracao": "15 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Sem estrutura. Atenção às ondas.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "acores",
   "nome": "Praia dos Açores",
   "regiao": "sul",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Praia tranquila e pouco movimentada no extremo sul.",
   "descricao": "Areia clara, mar com ondas leves e pouca gente, entre o Pântano do Sul e a Solidão.",
   "fotos": [
    "reg-sul"
   ],
   "lat": -27.787,
   "lng": -48.523,
   "acesso": "Pela Rua Abelardo Otacílio Gomes, no Pântano do Sul",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Pouca estrutura.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "solidao",
   "nome": "Praia da Solidão",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "natureza"
   ],
   "resumo": "Praia selvagem com rio e cachoeira por perto.",
   "descricao": "Praia pequena e calma, com um rio que deságua no mar e trilha para uma cachoeira.",
   "fotos": [
    "reg-sul"
   ],
   "lat": -27.796,
   "lng": -48.534,
   "acesso": "Pela Rua Inério Joaquim da Silva",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Sem salva-vidas fora da temporada.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "saquinho",
   "nome": "Praia do Saquinho",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "trilhas"
   ],
   "resumo": "Pequena praia isolada, alcançada por trilha a partir da Solidão.",
   "descricao": "Enseada escondida, com água clara e pedras, depois de uma trilha pelo costão.",
   "fotos": [
    "t-lagoinha"
   ],
   "lat": -27.803,
   "lng": -48.536,
   "acesso": "Trilha a partir do canto sul da Praia da Solidão",
   "duracao": "40 min",
   "dificuldade": "Moderado",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Sem estrutura. Trecho com subida.",
   "balneabilidade": {
    "status": "sem",
    "obs": "Não é monitorada pelo IMA."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "lagoa-peri",
   "nome": "Lagoa do Peri",
   "regiao": "sul",
   "interesses": [
    "ilhas",
    "natureza",
    "trilhas"
   ],
   "resumo": "Maior lagoa de água doce do litoral catarinense, dentro de um parque.",
   "descricao": "Banho de água doce e calma, com trilhas na mata do Parque Municipal da Lagoa do Peri.",
   "fotos": [
    "dest-lagoa"
   ],
   "lat": -27.728,
   "lng": -48.52,
   "acesso": "Pela SC-406, entrada do Parque",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Não há salva-vidas em toda a margem.",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio (água doce)."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "caiacangacu",
   "nome": "Praia de Caiacangaçu",
   "regiao": "sul",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Praia calma da Baía Sul, no caminho do Ribeirão.",
   "descricao": "Mar sem ondas e clima de vila açoriana, com vista para o continente.",
   "fotos": [
    "cat-passeios"
   ],
   "lat": -27.735,
   "lng": -48.562,
   "acesso": "Pela Rodovia Baldicero Filomeno",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "tapera",
   "nome": "Praia da Tapera",
   "regiao": "sul",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Praia de bairro na Baía Sul.",
   "descricao": "Faixa de areia de mar calmo, usada pelos moradores.",
   "fotos": [
    "cat-passeios"
   ],
   "lat": -27.69,
   "lng": -48.567,
   "acesso": "Pela Rua da Praia, na Tapera",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Imprópria para banho no último relatório.",
   "balneabilidade": {
    "status": "impropria",
    "obs": "Ponto medido impróprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "base-aerea",
   "nome": "Praia da Base Aérea",
   "regiao": "sul",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Praia calma da Baía Sul, ao lado do trapiche.",
   "descricao": "Pequena praia de mar calmo perto do aeroporto.",
   "fotos": [
    "cat-passeios"
   ],
   "lat": -27.672,
   "lng": -48.556,
   "acesso": "Pela Avenida Santos Dumont",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "jose-mendes",
   "nome": "Praia do José Mendes",
   "regiao": "sul",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Pequena praia urbana na Baía Sul, perto do Centro.",
   "descricao": "Faixa de areia entre o Centro e o Saco dos Limões.",
   "fotos": [
    "st-baianorte"
   ],
   "lat": -27.608,
   "lng": -48.548,
   "acesso": "Pela Rua José Maria da Luz",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Imprópria para banho no último relatório.",
   "balneabilidade": {
    "status": "impropria",
    "obs": "Ponto medido impróprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "sambaqui",
   "nome": "Praia do Sambaqui",
   "regiao": "centro",
   "interesses": [
    "ilhas",
    "sol",
    "gastronomia"
   ],
   "resumo": "Vila açoriana com ostras e, no fim da estrada, a Ponta do Sambaqui, um dos melhores pores do sol da ilha.",
   "descricao": "Ao lado de Santo Antônio, com restaurantes de frutos do mar e o sol se pondo atrás do continente.",
   "fotos": [
    "st-santoantonio"
   ],
   "lat": -27.489,
   "lng": -48.531,
   "acesso": "Pela Rodovia Rafael da Rocha Pires",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "cacupe",
   "nome": "Praia do Cacupé",
   "regiao": "centro",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Mar calmo, trapiches e pôr do sol na Baía Norte.",
   "descricao": "Praia tranquila com casas de veraneio e trapiches, ótima para ver o sol cair atrás do continente.",
   "fotos": [
    "a-pordosol"
   ],
   "lat": -27.538,
   "lng": -48.521,
   "acesso": "Pela Estrada Haroldo Soares Glavan",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Os 2 pontos medidos estão próprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "beira-mar-praia",
   "nome": "Beira-Mar Norte",
   "regiao": "centro",
   "interesses": [
    "sol"
   ],
   "resumo": "Calçadão à beira da baía, com vista para as pontes.",
   "descricao": "Ótimo para caminhar, correr e ver o pôr do sol com as pontes ao fundo. O mar não é indicado para banho.",
   "fotos": [
    "th-marina-beiramar"
   ],
   "lat": -27.585,
   "lng": -48.545,
   "acesso": "Av. Jornalista Rubens de Arruda Ramos",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Imprópria para banho em todos os pontos medidos.",
   "balneabilidade": {
    "status": "impropria",
    "obs": "Todos os pontos medidos estão impróprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "coqueiros",
   "nome": "Praias de Coqueiros",
   "regiao": "centro",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Saudade, Meio e Palmeiras: prainhas no continente com vista para a ilha.",
   "descricao": "Sequência de pequenas praias no bairro de Coqueiros, com calçadão e pôr do sol.",
   "fotos": [
    "a-pordosol2"
   ],
   "lat": -27.602,
   "lng": -48.58,
   "acesso": "Pela Rua Desembargador Pedro Silva, no continente",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Saudade, Meio e Palmeiras estão próprias."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "itaguacu",
   "nome": "Praia de Itaguaçu",
   "regiao": "centro",
   "interesses": [
    "ilhas",
    "sol"
   ],
   "resumo": "Pedras famosas na água e lenda das bruxas.",
   "descricao": "Praia do continente conhecida pelas grandes pedras na água e pelo pôr do sol.",
   "fotos": [
    "a-pordosol2"
   ],
   "lat": -27.595,
   "lng": -48.589,
   "acesso": "Pela Rua Desembargador Pedro Silva, no continente",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "propria",
    "obs": "Ponto medido próprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "bom-abrigo",
   "nome": "Praia do Bom Abrigo",
   "regiao": "centro",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Prainha no continente, ao lado de Itaguaçu.",
   "descricao": "Pequena praia urbana no continente.",
   "fotos": [
    "st-baianorte"
   ],
   "lat": -27.591,
   "lng": -48.593,
   "acesso": "Pela Rua Theófilo Almeida",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Imprópria para banho no último relatório.",
   "balneabilidade": {
    "status": "impropria",
    "obs": "Ponto medido impróprio."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "estreito-praias",
   "nome": "Praias do Estreito",
   "regiao": "centro",
   "interesses": [
    "ilhas"
   ],
   "resumo": "Balneário, Jardim Atlântico e Matadouro, no continente.",
   "descricao": "Praias urbanas do continente, de frente para a Baía Norte.",
   "fotos": [
    "st-baianorte"
   ],
   "lat": -27.578,
   "lng": -48.585,
   "acesso": "Pela Beira-Mar Continental",
   "duracao": "",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Impróprias para banho no último relatório.",
   "balneabilidade": {
    "status": "impropria",
    "obs": "Os 3 pontos medidos estão impróprios."
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "trilha-piscinas",
   "nome": "Trilha das Piscinas Naturais",
   "regiao": "lagoa",
   "interesses": [
    "trilhas",
    "ilhas"
   ],
   "resumo": "Caminho curto pelo costão da Barra até piscinas de água clara.",
   "descricao": "Saindo da Prainha da Barra, o caminho segue pelas pedras até piscinas naturais boas para banho em dia de mar calmo.",
   "fotos": [
    "a-snorkel2"
   ],
   "lat": -27.583,
   "lng": -48.414,
   "acesso": "Ponte pênsil do canal da Barra da Lagoa",
   "duracao": "20 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Não entre nas piscinas com mar agitado.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "trilha-lampiao",
   "nome": "Trilha do Morro do Lampião",
   "regiao": "sul",
   "interesses": [
    "trilhas"
   ],
   "resumo": "Subida com vista para a Praia e a Ilha do Campeche.",
   "descricao": "Trilha no Campeche com mirante no alto: praia, lagoa e a ilha lá embaixo.",
   "fotos": [
    "t-lagoinha2"
   ],
   "lat": -27.7,
   "lng": -48.497,
   "acesso": "Início no fim da Rua do Gramal, no Campeche",
   "duracao": "50 min",
   "dificuldade": "Moderado",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Subida forte. Vá com calçado fechado.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "trilha-saquinho",
   "nome": "Trilha do Saquinho",
   "regiao": "sul",
   "interesses": [
    "trilhas"
   ],
   "resumo": "Da Solidão até a Praia do Saquinho pelo costão.",
   "descricao": "Trilha curta e bonita no extremo sul, com vista para o mar aberto.",
   "fotos": [
    "t-lagoinha"
   ],
   "lat": -27.799,
   "lng": -48.537,
   "acesso": "Canto sul da Praia da Solidão",
   "duracao": "40 min",
   "dificuldade": "Moderado",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Trechos com pedras soltas.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "trilha-aranhas",
   "nome": "Trilha do Morro das Aranhas",
   "regiao": "norte",
   "interesses": [
    "trilhas"
   ],
   "resumo": "Mirante entre o Santinho e o Moçambique.",
   "descricao": "Do alto do morro se vê o Santinho, o Moçambique e o Costão. Trilha curta e íngreme.",
   "fotos": [
    "hero-manha"
   ],
   "lat": -27.47,
   "lng": -48.381,
   "acesso": "Pelo canto sul da Praia do Santinho",
   "duracao": "40 min",
   "dificuldade": "Moderado",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Íngreme. Evite em dia de chuva.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "trilha-santinho",
   "nome": "Trilha das Inscrições Rupestres",
   "regiao": "norte",
   "interesses": [
    "trilhas",
    "natureza"
   ],
   "resumo": "Caminho curto pelo costão até gravuras de milhares de anos.",
   "descricao": "No costão norte do Santinho estão inscrições rupestres feitas por povos antigos.",
   "fotos": [
    "hero-manha"
   ],
   "lat": -27.457,
   "lng": -48.375,
   "acesso": "Canto norte da Praia do Santinho",
   "duracao": "15 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Não toque nas gravuras.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mirante-lagoa",
   "nome": "Mirante da Lagoa da Conceição",
   "regiao": "lagoa",
   "interesses": [
    "trilhas",
    "sol"
   ],
   "resumo": "A vista mais famosa da ilha: lagoa, dunas e mar.",
   "descricao": "Parada na estrada do Morro da Lagoa com vista para toda a Lagoa da Conceição, as dunas e o mar. Lindo no fim de tarde.",
   "fotos": [
    "dest-lagoa"
   ],
   "lat": -27.594,
   "lng": -48.474,
   "acesso": "Rodovia SC-404, no alto do Morro da Lagoa",
   "duracao": "15 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Estacionamento pequeno.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mirante-morro-cruz",
   "nome": "Mirante do Morro da Cruz",
   "regiao": "centro",
   "interesses": [
    "trilhas",
    "sol"
   ],
   "resumo": "Vista de 360° do Centro, das pontes e das baías.",
   "descricao": "O ponto mais alto do Centro, com as duas baías, as pontes e o continente. Ótimo ao entardecer.",
   "fotos": [
    "hero-home"
   ],
   "lat": -27.594,
   "lng": -48.537,
   "acesso": "Pelo Morro da Cruz, Rua Antônio Carlos Ferreira",
   "duracao": "30 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Vá de carro ou aplicativo.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mirante-morro-pedras",
   "nome": "Mirante do Morro das Pedras",
   "regiao": "sul",
   "interesses": [
    "trilhas",
    "sol"
   ],
   "resumo": "Parada na estrada com vista do mar aberto e da Ilha do Campeche.",
   "descricao": "Mirante à beira da SC-406 com o mar batendo nas pedras e o sol nascendo no horizonte.",
   "fotos": [
    "reg-campeche"
   ],
   "lat": -27.718,
   "lng": -48.504,
   "acesso": "Rodovia SC-406, no Morro das Pedras",
   "duracao": "15 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "Cuidado ao parar na rodovia.",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  },
  {
   "id": "parque-luz",
   "nome": "Parque da Luz",
   "regiao": "centro",
   "interesses": [
    "trilhas",
    "sol"
   ],
   "resumo": "Parque com a Ponte Hercílio Luz e o pôr do sol na baía.",
   "descricao": "Área verde no Centro, ao lado da cabeceira da Ponte Hercílio Luz. Um dos pores do sol mais bonitos da cidade.",
   "fotos": [
    "th-marina-beiramar"
   ],
   "lat": -27.592,
   "lng": -48.561,
   "acesso": "Rua Felipe Schmidt, no Centro",
   "duracao": "30 min",
   "dificuldade": "Fácil",
   "melhorEpoca": "Ano todo; banho no verão",
   "cuidados": "",
   "balneabilidade": {
    "status": "sem",
    "obs": ""
   },
   "destaque": false,
   "parceiros": [],
   "contato": null
  }
 ],
 "experiencias": [
  {
   "id": "escuna",
   "nome": "Passeio de escuna",
   "curto": "Escuna",
   "icone": "sail",
   "interesses": [
    "passeios",
    "ilhas"
   ],
   "regioes": [
    "norte",
    "centro"
   ],
   "resumo": "Barco grande e estável, com paradas para banho nas ilhas e fortalezas do norte.",
   "descricao": "O passeio mais procurado da ilha. As escunas, muitas com visual de navio pirata, saem do trapiche de Canasvieiras e navegam pela Baía Norte com paradas para banho e visita às fortalezas. É tranquilo, bom para famílias e para quem nunca andou de barco.",
   "fotos": [
    "a-escuna",
    "a-escuna2"
   ],
   "duracao": "4 a 6 h",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "Dezembro a março; menos saídas no inverno",
   "comoFunciona": [
    "Embarque no trapiche de Canasvieiras, pela manhã",
    "Cerca de 40 minutos de navegação até a primeira ilha",
    "Paradas para banho, fotos e visita à fortaleza",
    "Volta no meio da tarde, com música e bar a bordo"
   ],
   "oQueLevar": "Protetor solar, chapéu, roupa de banho e dinheiro para a entrada da fortaleza",
   "seguranca": "Use o colete quando a tripulação pedir e confira se a embarcação é registrada na Marinha.",
   "lugares": [
    "canasvieiras",
    "ilha-frances",
    "anhatomirim",
    "ratones"
   ],
   "embarques": [
    "e-canas"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "lancha",
   "nome": "Passeio de lancha privativo",
   "curto": "Lancha",
   "icone": "boat",
   "interesses": [
    "lanchas",
    "passeios"
   ],
   "regioes": [
    "norte",
    "centro"
   ],
   "resumo": "Alugue uma lancha com marinheiro e monte o roteiro com seu grupo.",
   "descricao": "Para grupos e famílias que querem o barco só para si. A lancha sai com marinheiro habilitado, e o roteiro é combinado na hora conforme o mar do dia: ilhas do norte, Baía Norte, Campeche ou praias que só se alcançam pela água.",
   "fotos": [
    "l-lancha2",
    "l-lancha3",
    "l-lancha"
   ],
   "duracao": "4 ou 8 h",
   "nivel": "Fácil",
   "publico": "Grupos de até 12 pessoas",
   "melhorEpoca": "O ano todo, com mar calmo",
   "comoFunciona": [
    "Escolha o tamanho da lancha, a data e o período",
    "Encontre o marinheiro no ponto de embarque",
    "Combinem o roteiro conforme o vento e as ondas",
    "Paradas para banho e almoço onde o grupo quiser"
   ],
   "oQueLevar": "Protetor, toalha, roupa de banho e o que o grupo quiser comer",
   "seguranca": "Coletes para todos a bordo. O marinheiro pode mudar ou suspender o roteiro se o mar piorar.",
   "lugares": [
    "canasvieiras",
    "santo-antonio",
    "ilha-frances",
    "jurere"
   ],
   "embarques": [
    "e-canas",
    "e-santo"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "barco-linha",
   "nome": "Barco de linha na Lagoa",
   "curto": "Barco de linha",
   "icone": "boat",
   "interesses": [
    "passeios"
   ],
   "regioes": [
    "lagoa"
   ],
   "resumo": "O barco dos moradores cruza a Lagoa da Conceição até a Costa da Lagoa.",
   "descricao": "Os barcos de linha são o transporte da Costa da Lagoa, comunidade sem acesso de carro. A travessia é curta, barata e passa por morros, casas de pescadores e restaurantes à beira d’água. Dá para ir de barco e voltar pela trilha.",
   "fotos": [
    "a-linha",
    "a-linha2"
   ],
   "duracao": "Meio dia",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "O ano todo",
   "comoFunciona": [
    "Embarque no trapiche do centrinho da Lagoa",
    "Travessia de 30 a 50 minutos, com paradas pela Costa",
    "Desça no ponto final para almoçar ou ver a cachoeira",
    "Volte de barco ou pela trilha da Costa da Lagoa, cerca de 2 h a pé"
   ],
   "oQueLevar": "Dinheiro trocado ou cartão para a passagem; tênis se for voltar pela trilha",
   "seguranca": "Confira o horário do último barco de volta, que muda na baixa temporada.",
   "lugares": [
    "lagoa-conceicao"
   ],
   "embarques": [
    "e-lagoa"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "travessia-campeche",
   "nome": "Travessia para a Ilha do Campeche",
   "curto": "Campeche",
   "icone": "palm",
   "interesses": [
    "passeios",
    "ilhas"
   ],
   "regioes": [
    "sul"
   ],
   "resumo": "Barco curto até a ilha de água transparente, com trilhas monitoradas.",
   "descricao": "Barqueiros credenciados levam até a Ilha do Campeche saindo da Armação e do Pântano do Sul. A ilha é protegida e tem limite de visitantes por dia: areia branca, água clara e inscrições rupestres nas trilhas.",
   "fotos": [
    "a-campeche",
    "a-campeche2"
   ],
   "duracao": "Meio dia ou dia inteiro",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "Outubro a março, com mar calmo",
   "comoFunciona": [
    "Chegue cedo: o limite diário de visitantes esgota na temporada",
    "Travessia de 15 a 40 minutos, conforme o ponto de saída",
    "Dia de praia e snorkel; trilhas só com monitor",
    "Último barco de volta no fim da tarde"
   ],
   "oQueLevar": "Água, lanche, protetor e um saco para o seu lixo, que não há coleta na ilha",
   "seguranca": "Com mar agitado as saídas são suspensas. Confira as condições antes de ir.",
   "lugares": [
    "campeche",
    "pantano"
   ],
   "embarques": [
    "e-armacao",
    "e-pantano"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mergulho",
   "nome": "Mergulho com cilindro",
   "curto": "Mergulho",
   "icone": "mask",
   "interesses": [
    "mergulho",
    "aulas"
   ],
   "regioes": [
    "norte",
    "sul"
   ],
   "resumo": "Batismo para iniciantes ou saídas para credenciados na Reserva do Arvoredo.",
   "descricao": "Operadoras de mergulho fazem o batismo, a primeira experiência com cilindro, com um instrutor ao lado o tempo todo, e saídas para mergulhadores credenciados. A Reserva do Arvoredo tem tartarugas, raias e cardumes, e só pode ser visitada nas áreas permitidas.",
   "fotos": [
    "a-mergulho",
    "a-mergulho2"
   ],
   "duracao": "Meio dia a dia inteiro",
   "nivel": "Moderado",
   "publico": "A partir de 10 anos",
   "melhorEpoca": "Verão e outono, quando a água está mais clara",
   "comoFunciona": [
    "Explicação de segurança e ajuste do equipamento na operadora",
    "Saída de barco até o ponto de mergulho",
    "Batismo: cerca de 30 minutos debaixo d’água, de mãos dadas com o instrutor",
    "Intervalo no barco e volta"
   ],
   "oQueLevar": "Roupa de banho, toalha e remédio para enjoo, se precisar",
   "seguranca": "Mergulhe só com operadora credenciada e não viaje de avião nas 24 h seguintes.",
   "lugares": [
    "arvoredo",
    "campeche"
   ],
   "embarques": [
    "e-canas"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "snorkel",
   "nome": "Snorkel",
   "curto": "Snorkel",
   "icone": "mask",
   "interesses": [
    "mergulho",
    "ilhas"
   ],
   "regioes": [
    "sul",
    "lagoa",
    "norte"
   ],
   "resumo": "Máscara e respirador para ver peixes em águas rasas e claras.",
   "descricao": "O jeito mais simples de ver a vida marinha: máscara, respirador e, se quiser, nadadeiras. Na Ilha do Campeche e nas piscinas naturais da Barra da Lagoa a água fica rasa e clara nos dias de mar calmo. Os passeios de escuna também param para snorkel perto das ilhas.",
   "fotos": [
    "a-snorkel",
    "a-snorkel2"
   ],
   "duracao": "1 a 2 h",
   "nivel": "Fácil",
   "publico": "Quem sabe nadar",
   "melhorEpoca": "Verão, com mar calmo",
   "comoFunciona": [
    "Alugue ou leve máscara e respirador",
    "Entre por uma área rasa e protegida",
    "Flutue com o rosto na água, perto das pedras, onde ficam os peixes",
    "Saia antes de cansar e nunca vá sozinho"
   ],
   "oQueLevar": "Máscara, respirador, camiseta de lycra e protetor",
   "seguranca": "Não pise nem toque em corais e ouriços. Fique longe da área dos barcos.",
   "lugares": [
    "campeche",
    "barra-lagoa",
    "ilha-frances"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "caiaque",
   "nome": "Caiaque",
   "curto": "Caiaque",
   "icone": "paddle",
   "interesses": [
    "esportes"
   ],
   "regioes": [
    "lagoa",
    "sul",
    "centro"
   ],
   "resumo": "Remada tranquila por águas calmas, perto da natureza.",
   "descricao": "A Lagoa da Conceição e as baías têm águas protegidas, boas para remar sem pressa. Há aluguel por hora e passeios guiados que param em prainhas que só se alcançam pela água.",
   "fotos": [
    "a-caiaque"
   ],
   "duracao": "1 a 3 h",
   "nivel": "Fácil",
   "publico": "A partir de 8 anos, com um adulto",
   "melhorEpoca": "O ano todo, de manhã, quando venta menos",
   "comoFunciona": [
    "Alugue o caiaque e o colete na beira da água",
    "Receba as dicas básicas de remada",
    "Reme junto à margem, deixando o vento a favor para a volta",
    "Parada para banho numa prainha"
   ],
   "oQueLevar": "Chapéu, água e saco estanque para o celular",
   "seguranca": "Use sempre o colete e evite o meio da lagoa em dia de vento sul.",
   "lugares": [
    "lagoa-conceicao",
    "ribeirao",
    "santo-antonio"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "sup",
   "nome": "Stand up paddle",
   "curto": "Stand up",
   "icone": "paddle",
   "interesses": [
    "esportes",
    "aulas"
   ],
   "regioes": [
    "lagoa",
    "norte",
    "centro"
   ],
   "resumo": "Em pé na prancha, remando em água lisa com vista para os morros.",
   "descricao": "O stand up paddle é fácil de aprender em água parada. Escolinhas na Lagoa da Conceição, em Jurerê e em Santo Antônio de Lisboa alugam pranchas e dão uma aula rápida. Cedo e no fim da tarde a água costuma estar lisa.",
   "fotos": [
    "a-sup",
    "a-sup2"
   ],
   "duracao": "1 a 2 h",
   "nivel": "Fácil",
   "publico": "A partir de 10 anos",
   "melhorEpoca": "O ano todo, em manhãs sem vento",
   "comoFunciona": [
    "Aula rápida na areia: postura e remada",
    "Comece de joelhos e fique em pé quando se equilibrar",
    "Passeio perto da margem",
    "Volte antes de o vento aumentar"
   ],
   "oQueLevar": "Roupa de banho, lycra e protetor",
   "seguranca": "Prenda a cordinha no tornozelo e use colete se não nadar bem.",
   "lugares": [
    "lagoa-conceicao",
    "jurere",
    "santo-antonio"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "kite",
   "nome": "Kitesurf e windsurf",
   "curto": "Kitesurf",
   "icone": "kite",
   "interesses": [
    "esportes",
    "aulas"
   ],
   "regioes": [
    "lagoa"
   ],
   "resumo": "Com vento quase todo dia, a Lagoa é uma das escolas de kite mais conhecidas do Sul.",
   "descricao": "Na primavera e no verão o vento nordeste sopra quase todo dia, e a Lagoa da Conceição recebe escolas de kitesurf e windsurf. A água é rasa em boa parte, o que ajuda quem está começando. As aulas são com instrutor e equipamento incluído.",
   "fotos": [
    "a-kite",
    "a-kite2"
   ],
   "duracao": "Aulas de 2 h",
   "nivel": "Moderado",
   "publico": "A partir de 12 anos",
   "melhorEpoca": "Setembro a março, com vento nordeste",
   "comoFunciona": [
    "Aula em terra: montar e controlar a pipa",
    "Na água, ser puxado pela pipa sem a prancha",
    "Primeiras tentativas em pé na prancha",
    "Um curso completo leva de 8 a 12 horas"
   ],
   "oQueLevar": "Lycra, protetor e bastante água",
   "seguranca": "Não pratique sozinho nem perto de banhistas. Respeite a área das escolas.",
   "lugares": [
    "lagoa-conceicao"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "golfinhos",
   "nome": "Observação de golfinhos",
   "curto": "Golfinhos",
   "icone": "fish",
   "interesses": [
    "natureza",
    "passeios"
   ],
   "regioes": [
    "centro",
    "norte"
   ],
   "resumo": "Grupos de botos-cinza vivem na Baía Norte, perto de Anhatomirim.",
   "descricao": "A Baía dos Golfinhos, na Área de Proteção Ambiental de Anhatomirim, tem uma população de botos-cinza que vive ali o ano todo. Os passeios de escuna até a ilha costumam desacelerar para observar os grupos. É um encontro na natureza, não um show: a avistagem não é garantida.",
   "fotos": [
    "a-golfinhos",
    "a-golfinhos2"
   ],
   "duracao": "Junto com o passeio de escuna",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "O ano todo, com mar calmo",
   "comoFunciona": [
    "Saída de escuna de Canasvieiras",
    "O barco reduz a velocidade quando avista o grupo",
    "Observação em silêncio, a distância",
    "O passeio segue até a fortaleza"
   ],
   "oQueLevar": "Binóculo e câmera com zoom",
   "seguranca": "Barcos não devem perseguir nem cercar os animais. Não jogue comida na água.",
   "lugares": [
    "anhatomirim",
    "santo-antonio"
   ],
   "embarques": [
    "e-canas"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "por-do-sol",
   "nome": "Pôr do sol no mar",
   "curto": "Pôr do sol",
   "icone": "sunset",
   "interesses": [
    "sol",
    "passeios"
   ],
   "regioes": [
    "centro"
   ],
   "resumo": "O sol se põe atrás do continente, visto da água na Baía Norte.",
   "descricao": "A Baía Norte é o lado da ilha virado para o oeste. Barcos saem de Santo Antônio de Lisboa no fim da tarde para ver o sol descer atrás da serra, com a silhueta das ilhas e dos veleiros ancorados. Quem prefere ficar em terra assiste da orla.",
   "fotos": [
    "a-pordosol",
    "a-pordosol2"
   ],
   "duracao": "2 a 3 h",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "O ano todo; outono e inverno têm céu mais limpo",
   "comoFunciona": [
    "Embarque no trapiche cerca de 1 h antes do pôr do sol",
    "Navegação calma até perto da Ilha de Ratones",
    "Pôr do sol a bordo",
    "Volta com as luzes da vila já acesas"
   ],
   "oQueLevar": "Um casaco leve: esfria na água depois que o sol some",
   "seguranca": "A volta é no escuro: confira se o barco tem luzes de navegação.",
   "lugares": [
    "santo-antonio",
    "ratones"
   ],
   "embarques": [
    "e-santo"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "vela",
   "nome": "Vela e veleiros",
   "curto": "Vela",
   "icone": "sail",
   "interesses": [
    "esportes",
    "aulas",
    "passeios"
   ],
   "regioes": [
    "centro",
    "lagoa"
   ],
   "resumo": "Aulas e passeios de veleiro nas águas abrigadas das baías.",
   "descricao": "As baías entre a ilha e o continente têm vento regular e pouca onda, boas para velejar. Clubes e escolas oferecem aulas em barcos pequenos e passeios em veleiros maiores, com o comandante no leme.",
   "fotos": [
    "a-vela",
    "a-vela2"
   ],
   "duracao": "2 a 4 h",
   "nivel": "Fácil",
   "publico": "A partir de 7 anos nas escolinhas",
   "melhorEpoca": "O ano todo",
   "comoFunciona": [
    "Chegada ao clube ou à marina e apresentação do barco",
    "Noções de segurança e de como o barco anda com o vento",
    "Velejada com o instrutor ou o comandante",
    "Volta à marina"
   ],
   "oQueLevar": "Calçado que possa molhar, protetor e corta-vento",
   "seguranca": "Use o colete a bordo e siga as orientações de quem comanda o barco.",
   "lugares": [
    "santo-antonio",
    "lagoa-conceicao"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "ostras",
   "nome": "Fazendas de ostras",
   "curto": "Ostras",
   "icone": "fork",
   "interesses": [
    "gastronomia",
    "passeios"
   ],
   "regioes": [
    "sul",
    "centro"
   ],
   "resumo": "Visite de barco as fazendas de ostras no mar e prove na volta.",
   "descricao": "Santa Catarina produz a maior parte das ostras do Brasil, e Florianópolis é o centro dessa produção. No Ribeirão da Ilha e em Santo Antônio de Lisboa, as ostras crescem em lanternas presas a boias. Alguns produtores levam visitantes de barco até as fazendas e explicam o cultivo.",
   "fotos": [
    "a-ostras",
    "a-ostras2"
   ],
   "duracao": "1 a 2 h",
   "nivel": "Fácil",
   "publico": "Todas as idades",
   "melhorEpoca": "O ano todo",
   "comoFunciona": [
    "Encontro no rancho do produtor",
    "Barco curto até as linhas de cultivo",
    "Explicação de como a ostra cresce",
    "Degustação na volta, em terra"
   ],
   "oQueLevar": "Chapéu e protetor",
   "seguranca": "Os barcos navegam devagar entre as fazendas, que são sinalizadas.",
   "lugares": [
    "ribeirao",
    "santo-antonio"
   ],
   "embarques": [],
   "parceiros": [],
   "contato": null
  }
 ],
 "roteiros": [
  {
   "id": "costa-lagoa-rt",
   "nome": "Barco, almoço e trilha na Costa da Lagoa",
   "regiao": "lagoa",
   "interesses": [
    "passeios",
    "ilhas",
    "sol",
    "esportes"
   ],
   "resumo": "Vá de barco de linha, almoce à beira d’água e volte pela trilha.",
   "duracao": "5 h",
   "nivel": "Fácil",
   "periodo": "dia",
   "fotos": [
    "t-costa"
   ],
   "paradas": [
    {
     "lugar": "lagoa-conceicao",
     "nota": "Barco de linha no trapiche do centrinho"
    },
    {
     "lugar": "costa-lagoa",
     "nota": "Almoço de frutos do mar e banho na cachoeira"
    },
    {
     "lugar": "costa-lagoa",
     "nota": "Volta pela trilha, cerca de 2 h, ou de barco"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "sabores-sul",
   "nome": "Trilha e peixe no Sul da Ilha",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "ilhas",
    "trilhas",
    "natureza"
   ],
   "resumo": "Caminhada até a Lagoinha do Leste e almoço na vila de pescadores.",
   "duracao": "6 h",
   "nivel": "Moderado",
   "periodo": "dia",
   "fotos": [
    "t-lagoinha2"
   ],
   "paradas": [
    {
     "lugar": "trilha-lagoinha",
     "nota": "Trilha pelo costão, de manhã cedo"
    },
    {
     "lugar": "pantano",
     "nota": "Almoço de peixe na vila de pescadores"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "mercado-sto",
   "nome": "Mercado Público e pôr do sol",
   "regiao": "centro",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "sol"
   ],
   "resumo": "Petiscos no Centro e fim de tarde com ostras em Santo Antônio.",
   "duracao": "5 h",
   "nivel": "Fácil",
   "periodo": "meio",
   "fotos": [
    "g-mercado"
   ],
   "paradas": [
    {
     "lugar": "mercado-publico",
     "nota": "Pastel de camarão no vão central"
    },
    {
     "lugar": "santo-antonio",
     "nota": "Ostras e pôr do sol na orla"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "volta-ilhas",
   "nome": "Volta pelas ilhas",
   "regiao": "centro",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "sol"
   ],
   "resumo": "Ilhas, praias e paisagens incríveis em um só roteiro.",
   "duracao": "6 h",
   "nivel": "Fácil",
   "periodo": "dia",
   "fotos": [
    "rot-volta"
   ],
   "paradas": [
    {
     "lugar": "santo-antonio",
     "nota": "Saída e vista da ponte Hercílio Luz"
    },
    {
     "lugar": "anhatomirim",
     "nota": "Exploração, história e praia"
    },
    {
     "lugar": "ratones",
     "nota": "Visita à fortaleza"
    },
    {
     "lugar": "santo-antonio",
     "nota": "Tempo livre para passeio e gastronomia"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "gastro",
   "nome": "Rota das ostras",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "sol"
   ],
   "resumo": "Ostras direto das fazendas em Santo Antônio de Lisboa e no Ribeirão da Ilha.",
   "duracao": "6 h",
   "nivel": "Fácil",
   "periodo": "dia",
   "fotos": [
    "g-ribeirao"
   ],
   "paradas": [
    {
     "lugar": "santo-antonio",
     "nota": "Frutos do mar na orla"
    },
    {
     "lugar": "ribeirao",
     "nota": "Ostras direto da fazenda"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "por-do-sol",
   "nome": "Pôr do sol em Santo Antônio",
   "regiao": "centro",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "sol"
   ],
   "resumo": "Um final de tarde inesquecível no mar.",
   "duracao": "3 h",
   "nivel": "Fácil",
   "periodo": "meio",
   "fotos": [
    "a-pordosol"
   ],
   "paradas": [
    {
     "lugar": "santo-antonio",
     "nota": "Embarque no trapiche"
    },
    {
     "lugar": "ratones",
     "nota": "Pôr do sol atrás da ilha"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "campeche",
   "nome": "Roteiro Ilha do Campeche",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "gastronomia",
    "ilhas",
    "mergulho"
   ],
   "resumo": "Um roteiro clássico por cenários de águas cristalinas.",
   "duracao": "4 h",
   "nivel": "Fácil",
   "periodo": "meio",
   "fotos": [
    "reg-campeche"
   ],
   "paradas": [
    {
     "lugar": "pantano",
     "nota": "Embarque"
    },
    {
     "lugar": "campeche",
     "nota": "Trilha das inscrições com monitor"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "costa-norte",
   "nome": "Roteiro Costa Norte",
   "regiao": "norte",
   "interesses": [
    "passeios",
    "apoio",
    "ilhas",
    "natureza"
   ],
   "resumo": "Praias do norte, com paradas em Canasvieiras, ilhas e Jurerê.",
   "duracao": "5 h",
   "nivel": "Fácil",
   "periodo": "dia",
   "fotos": [
    "a-pordosol2"
   ],
   "paradas": [
    {
     "lugar": "canasvieiras",
     "nota": "Saída das escunas"
    },
    {
     "lugar": "ilha-frances",
     "nota": "Parada para banho"
    },
    {
     "lugar": "jurere",
     "nota": "Vista da fortaleza"
    }
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "naufragados-rt",
   "nome": "Farol de Naufragados",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "gastronomia",
    "natureza",
    "trilhas"
   ],
   "resumo": "Travessia curta até a praia isolada do extremo sul.",
   "duracao": "4 h",
   "nivel": "Moderado",
   "periodo": "meio",
   "fotos": [
    "cat-natureza"
   ],
   "paradas": [
    {
     "lugar": "ribeirao",
     "nota": "Saída da Caieira"
    },
    {
     "lugar": "naufragados",
     "nota": "Farol e ruínas da fortaleza"
    }
   ],
   "parceiros": [],
   "contato": null
  }
 ],
 "embarques": [
  {
   "id": "e-canas",
   "nome": "Trapiche de Canasvieiras",
   "tipo": "Trapiche",
   "regiao": "norte",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.4245,
   "lng": -48.4635,
   "horario": "Saídas das 9h às 15h na temporada",
   "destinos": [
    "ilha-frances",
    "anhatomirim",
    "ratones"
   ],
   "observacoes": "Escunas e lanchas. Combine o passeio direto com a operadora no trapiche.",
   "fotos": [
    "cat-ilhas"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "e-santo",
   "nome": "Trapiche de Santo Antônio de Lisboa",
   "tipo": "Trapiche",
   "regiao": "centro",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.5075,
   "lng": -48.5215,
   "horario": "Saídas no fim da tarde",
   "destinos": [
    "ratones",
    "santo-antonio"
   ],
   "observacoes": "Pouca profundidade na maré baixa.",
   "fotos": [
    "rot-volta"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "e-pantano",
   "nome": "Canto do Pântano do Sul",
   "tipo": "Praia",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.7805,
   "lng": -48.5065,
   "horario": "Saídas de manhã, com mar calmo",
   "destinos": [
    "campeche",
    "pantano"
   ],
   "observacoes": "Embarque pela areia. Confira o mar antes.",
   "fotos": [
    "dest-campeche"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "e-armacao",
   "nome": "Praia da Armação",
   "tipo": "Praia",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.749,
   "lng": -48.501,
   "horario": "8h às 11h na temporada",
   "destinos": [
    "campeche"
   ],
   "observacoes": "Barqueiros credenciados para o Campeche.",
   "fotos": [
    "dest-campeche"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "e-lagoa",
   "nome": "Trapiche da Lagoa da Conceição",
   "tipo": "Trapiche",
   "regiao": "lagoa",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.6025,
   "lng": -48.4705,
   "horario": "Barcos de linha a cada hora, 7h às 19h",
   "destinos": [
    "lagoa-conceicao",
    "barra-lagoa"
   ],
   "observacoes": "Barco de linha até a Costa da Lagoa.",
   "fotos": [
    "embarque"
   ],
   "parceiros": [],
   "contato": null
  },
  {
   "id": "e-caieira",
   "nome": "Caieira da Barra do Sul",
   "tipo": "Trapiche",
   "regiao": "sul",
   "interesses": [
    "passeios",
    "lanchas"
   ],
   "lat": -27.8195,
   "lng": -48.5645,
   "horario": "Saídas sob consulta",
   "destinos": [
    "naufragados",
    "ribeirao"
   ],
   "observacoes": "",
   "fotos": [
    "cat-natureza"
   ],
   "parceiros": [],
   "contato": null
  }
 ],
 "operadores": [],
 "balneabilidadeData": "13/11/2026",
 "emergencia": [
  {
   "n": "185",
   "t": "Salvamento Marítimo",
   "s": "Marinha do Brasil",
   "main": true
  },
  {
   "n": "193",
   "t": "Corpo de Bombeiros",
   "s": "Afogamento e resgate na praia"
  },
  {
   "n": "192",
   "t": "SAMU",
   "s": "Atendimento médico"
  },
  {
   "n": "190",
   "t": "Polícia Militar",
   "s": "Segurança pública"
  }
 ],
 "creditos": {
  "a-caiaque": "WhenuaItiOutdoors · CC BY-SA 4.0 · Wikimedia Commons",
  "a-campeche": "Luluhgomes · CC BY-SA 4.0 · Wikimedia Commons",
  "a-campeche2": "Luluhgomes · CC BY-SA 4.0 · Wikimedia Commons",
  "a-escuna": "ULIANO EDI · CC BY-SA 4.0 · Wikimedia Commons",
  "a-escuna2": "Rodrigo.Argenton · CC BY-SA 3.0 · Wikimedia Commons",
  "a-golfinhos": "Ícaro Gimenez · CC BY-SA 3.0 · Wikimedia Commons",
  "a-golfinhos2": "Ferik80 · CC BY 4.0 · Wikimedia Commons",
  "a-kite": "Masajualves · CC BY-SA 4.0 · Wikimedia Commons",
  "a-kite2": "Janjusto · CC BY-SA 4.0 · Wikimedia Commons",
  "a-linha": "Mauro Soares · CC BY-SA 3.0 · Wikimedia Commons",
  "a-linha2": "Catarina Saito · CC BY-SA 4.0 · Wikimedia Commons",
  "a-mergulho": "Ryland.cairns · CC0 · Wikimedia Commons",
  "a-mergulho2": "Matthew T Rader · CC BY-SA 4.0 · Wikimedia Commons",
  "a-ostras": "Andreia Reis from São Paulo, Brasil · CC BY 2.0 · Wikimedia Commons",
  "a-ostras2": "Andreia Reis from São Paulo, Brasil · CC BY 2.0 · Wikimedia Commons",
  "a-pordosol": "Joao Paulo Cavalcanti Rolim · CC BY-SA 4.0 · Wikimedia Commons",
  "a-pordosol2": "Joao Paulo Cavalcanti Rolim · CC BY-SA 4.0 · Wikimedia Commons",
  "a-snorkel": "Jakub Hałun · CC BY 4.0 · Wikimedia Commons",
  "a-snorkel2": "Cleison Cipriani · CC BY-SA 3.0 · Wikimedia Commons",
  "a-sup": "Bill Ebbesen · CC BY 3.0 · Wikimedia Commons",
  "a-sup2": "Mariordo (Mario Roberto Durán Ortiz) · CC BY-SA 4.0 · Wikimedia Commons",
  "a-vela": "Madeiramar · CC BY-SA 4.0 · Wikimedia Commons",
  "a-vela2": "Rejane Teixeira · CC BY-SA 3.0 · Wikimedia Commons",
  "cat-ilhas": "Leandro Kibisz · CC BY-SA 4.0 · Wikimedia Commons",
  "cat-natureza": "Papa Pic · CC0 · Wikimedia Commons",
  "cat-passeios": "Rodrigo.Argenton · CC BY-SA 3.0 · Wikimedia Commons",
  "cat-praias": "Leandro Kibisz · CC BY-SA 4.0 · Wikimedia Commons",
  "cat-roteiros": "Catarina Saito · CC BY-SA 4.0 · Wikimedia Commons",
  "dest-campeche": "Luluhgomes · CC BY-SA 4.0 · Wikimedia Commons",
  "dest-lagoa": "Ezarate · CC BY-SA 4.0 · Wikimedia Commons",
  "embarque": "Alex Fabiano João · CC BY-SA 4.0 · Wikimedia Commons",
  "g-mercado": "Prefeitura de Florianópolis · CC BY 2.0 · Wikimedia Commons",
  "g-mercado2": "Luluhgomes · CC BY-SA 4.0 · Wikimedia Commons",
  "g-ostra": "Rodrigo.Argenton · CC BY-SA 3.0 · Wikimedia Commons",
  "g-ribeirao": "Andreia Reis from São Paulo, Brasil · CC BY 2.0 · Wikimedia Commons",
  "hero-home": "Luís Fernando Oliveira · CC BY 2.0 · Wikimedia Commons",
  "hero-ilhas": "Rafael Ghidini · CC BY-SA 4.0 · Wikimedia Commons",
  "hero-manha": "Papa Pic · CC0 · Wikimedia Commons",
  "hero-mergulho": "Marcelo Bandeira · CC BY-SA 4.0 · Wikimedia Commons",
  "l-lancha": "Wilfredor · CC0 · Wikimedia Commons",
  "l-lancha2": "IDS.photos from Tiverton, UK · CC BY-SA 2.0 · Wikimedia Commons",
  "l-lancha3": "Dawid Zawiła davealmine · CC0 · Wikimedia Commons",
  "reg-campeche": "Lionel Baur · CC BY-SA 3.0 · Wikimedia Commons",
  "reg-lagoa": "Rodrigo.Argenton · CC BY-SA 3.0 · Wikimedia Commons",
  "reg-norte": "Amanda Likes · CC BY-SA 4.0 · Wikimedia Commons",
  "reg-sul": "Cataleirxs · CC BY-SA 3.0 · Wikimedia Commons",
  "rot-gastro": "Ajmcbarreto · CC BY-SA 4.0 · Wikimedia Commons",
  "rot-volta": "Matheus Hobold Sovernigo · CC BY-SA 4.0 · Wikimedia Commons",
  "santo-antonio": "Ajmcbarreto · CC BY-SA 4.0 · Wikimedia Commons",
  "splash": "Luluhgomes · CC BY-SA 4.0 · Wikimedia Commons",
  "st-anhatomirim": "Andre Ferreira Rodrigues · CC BY-SA 4.0 · Wikimedia Commons",
  "st-baianorte": "Ajmcbarreto · CC BY-SA 4.0 · Wikimedia Commons",
  "t-costa": "Catarina Saito · CC BY-SA 4.0 · Wikimedia Commons",
  "t-costa2": "Catarina Saito · CC BY-SA 4.0 · Wikimedia Commons",
  "t-galheta2": "Papa Pic from Eldorado, Argentina · CC0 · Wikimedia Commons",
  "t-gravata": "Raphaela Duarte · CC BY-SA 4.0 · Wikimedia Commons",
  "t-lagoinha": "Robersantos · CC BY-SA 4.0 · Wikimedia Commons",
  "t-lagoinha2": "Zzrafz · CC BY-SA 4.0 · Wikimedia Commons",
  "th-arvoredo": "Marcelo Bandeira · CC BY-SA 4.0 · Wikimedia Commons",
  "th-barra": "Mx. Granger · CC0 · Wikimedia Commons",
  "th-marina-beiramar": "Chamuscajr · CC BY-SA 4.0 · Wikimedia Commons"
 }
};
