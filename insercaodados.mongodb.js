/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DO BANCO DE DADOS */
const database = 'BD3-NoSQL-Produtos';

/* CRIAÇÃO DA CONSTANTE QUE REPRESENTA O NOME DA COLEÇÃO DE ARQUIVOS */
const collection = 'bd3-nosql-atv7';

/* DEFINE O BANCO DE DADOS QUE SERÁ UTILIZADO, CASO NÃO EXISTA SERÁ CRIADO */
use(database);

/* CRIA UMA COLEÇÃO DE DADOS */
db.createCollection(collection);

/* INSERE DADOS NA COLEÇÃO */
db.getCollection(collection).insertMany([
  {
    "cod_produto": 1,
    "nome_produto": "Notebook Gamer Avançado",
    "desc_produto": "Notebook com processador de última geração, placa de vídeo dedicada e 16GB de RAM.",
    "valor": 989.99
  },
  {
    "cod_produto": 2,
    "nome_produto": "Smartphone Premium",
    "desc_produto": "Smartphone com tela OLED de 6.7 polegadas, câmera tripla de 108MP e 256GB de armazenamento.",
    "valor": 850.50
  },
  {
    "cod_produto": 3,
    "nome_produto": "Smart TV 4K 55 polegadas",
    "desc_produto": "Televisor inteligente com resolução 4K, tecnologia HDR e sistema operacional integrado.",
    "valor": 675.00
  },
  {
    "cod_produto": 4,
    "nome_produto": "Cadeira de Escritório Ergonômica",
    "desc_produto": "Cadeira com ajuste de altura, apoio lombar e encosto de cabeça para máximo conforto.",
    "valor": 150.75
  },
  {
    "cod_produto": 5,
    "nome_produto": "Fone de Ouvido Bluetooth com Cancelamento de Ruído",
    "desc_produto": "Fone de ouvido sem fio com tecnologia de cancelamento de ruído ativo e bateria de longa duração.",
    "valor": 220.00
  },
  {
    "cod_produto": 6,
    "nome_produto": "Monitor Ultrawide 34 polegadas",
    "desc_produto": "Monitor com proporção 21:9 para uma experiência imersiva em jogos e produtividade.",
    "valor": 730.40
  },
  {
    "cod_produto": 7,
    "nome_produto": "Teclado Mecânico RGB",
    "desc_produto": "Teclado com switches mecânicos, iluminação RGB personalizável e layout ABNT2.",
    "valor": 125.90
  },
  {
    "cod_produto": 8,
    "nome_produto": "Mouse Gamer sem Fio",
    "desc_produto": "Mouse ergonômico com sensor de alta precisão e tecnologia sem fio de baixa latência.",
    "valor": 110.25
  },
  {
    "cod_produto": 9,
    "nome_produto": "Console de Videogame de Nova Geração",
    "desc_produto": "Console com suporte a jogos em 4K, armazenamento SSD ultrarrápido e controle inovador.",
    "valor": 999.99
  },
  {
    "cod_produto": 10,
    "nome_produto": "Impressora Multifuncional a Laser",
    "desc_produto": "Impressora que imprime, copia e digitaliza com alta velocidade e qualidade a laser.",
    "valor": 450.00
  }
]);